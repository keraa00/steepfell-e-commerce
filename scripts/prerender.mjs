// Build-time prerender. After `vite build`, renders each public route to static HTML:
//   /            -> dist/index.html (first screen only; also the SPA fallback)
//   /shop, ...   -> dist/shop.html, dist/product/<slug>.html, ...
// The markup paints before any JS runs. On a prerendered page the app entry loads
// after the first paint and main.tsx mounts React over it with createRoot. On any
// other path (fallback to index.html) an inline script drops the home markup first.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const SSR_ENTRY = new URL("../dist-prerender/entry-prerender.js", import.meta.url);
const DIST = new URL("../dist/", import.meta.url);

const { render, prerenderPaths } = await import(SSR_ENTRY.href);
const template = await readFile(new URL("index.html", DIST), "utf8");

if (!template.includes('<div id="root"></div>')) throw new Error("dist/index.html has no empty #root to fill");
const entryTag = template.match(/<script type="module" crossorigin src="([^"]+)"><\/script>/);
if (!entryTag) throw new Error("dist/index.html: app entry script not found");

/** Index just past the element that opens at `start`, counting nested tags of the same name. */
function closingIndex(source, start, tag) {
  const pattern = new RegExp(`<${tag}\\b|</${tag}>`, "g");
  pattern.lastIndex = start;
  let depth = 0;
  for (let match; (match = pattern.exec(source)); ) {
    depth += match[0].startsWith("</") ? -1 : 1;
    if (depth === 0) return match.index + match[0].length;
  }
  throw new Error(`Unclosed <${tag}> in prerendered markup`);
}

/** Home only needs its first screen (header + hero); React renders the rest on mount. */
function trimToFirstScreen(markup) {
  const heroStart = markup.indexOf('<section aria-labelledby="hero-title"');
  const mainEnd = markup.indexOf("</main>");
  if (heroStart === -1 || mainEnd === -1) throw new Error("Prerendered home is missing the hero or <main>");
  const heroEnd = closingIndex(markup, heroStart, "section");
  const wrapperEnd = markup.lastIndexOf("</div>", mainEnd); // the page-transition wrapper
  let out = markup.slice(0, heroEnd) + markup.slice(wrapperEnd);
  const footerStart = out.indexOf("<footer");
  if (footerStart !== -1) out = out.slice(0, footerStart) + out.slice(closingIndex(out, footerStart, "footer"));
  return out;
}

const escapeAttr = (value) => value.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

/** Route-specific <title>/description/OG tags for the static head (React re-renders its own). */
function headTags(markup) {
  const title = markup.match(/<title>([\s\S]*?)<\/title>/)?.[1];
  const description = markup.match(/<meta name="description" content="([^"]*)"/)?.[1];
  if (!title || !description) return null;
  return [
    `<title data-static-seo>${title}</title>`,
    `<meta data-static-seo name="description" content="${description}" />`,
    `<meta data-static-seo property="og:type" content="website" />`,
    `<meta data-static-seo property="og:site_name" content="Steepfell" />`,
    `<meta data-static-seo property="og:title" content="${escapeAttr(title.replace(/&amp;/g, "&"))}" />`,
    `<meta data-static-seo property="og:description" content="${description}" />`,
    `<meta data-static-seo name="twitter:card" content="summary_large_image" />`,
  ].join("\n    ");
}

for (const path of prerenderPaths) {
  let markup = await render(path);
  const head = headTags(markup);

  // Hoistable tags render inline; the head gets its own copies below.
  markup = markup
    .replace(/<title>[\s\S]*?<\/title>/g, "")
    .replace(/<meta\b[^>]*>/g, "")
    .replace(/<link\b[^>]*>/g, "");
  if (path === "/") markup = trimToFirstScreen(markup);

  const clearIfOtherPath = `<script>(function(){var r=document.getElementById("root");if(r.getAttribute("data-prerendered")!==location.pathname)r.replaceChildren()})()</script>`;
  // On the prerendered path the page is already complete, so the JS starts only
  // after the first paint. On any other path it starts right away.
  const loader = `<script>(function(){var d=document,p=location.pathname,own=d.getElementById("root").getAttribute("data-prerendered")===p;function go(){(p==="/"?window.__SF_HOME_CHUNKS__||[]:[]).forEach(function(u){var m=d.createElement("link");m.rel="modulepreload";m.href=u;d.head.appendChild(m)});var s=d.createElement("script");s.type="module";s.src=${JSON.stringify(entryTag[1])};d.head.appendChild(s)}if(own){requestAnimationFrame(function(){setTimeout(go,0)})}else{go()}})()</script>`;

  // Preload this page's LCP image (the first high-priority picture) from the top of <head>.
  // Home already gets one from the inline script in vite.config.ts.
  let lcpPreload = "";
  if (path !== "/") {
    const img = markup.search(/<img\b[^>]*fetchPriority="high"/i);
    const pictureStart = img === -1 ? -1 : markup.lastIndexOf("<picture", img);
    const avif = pictureStart === -1 ? null : markup.slice(pictureStart, img).match(/<source type="image\/avif" srcSet="([^"]+)" sizes="([^"]+)"/);
    if (avif) lcpPreload = `<link rel="preload" as="image" type="image/avif" imagesrcset="${avif[1]}" imagesizes="${avif[2]}" fetchpriority="high" />`;
  }

  let html = template
    .replace(entryTag[0], "")
    .replace('<div id="root"></div>', `<div id="root" data-prerendered="${path}">${markup}</div>${clearIfOtherPath}${loader}`);
  if (head) html = html.replace(/<title data-static-seo>[\s\S]*?<meta data-static-seo name="twitter:card"[^>]*\/>/, head);
  if (lcpPreload) html = html.replace(/(<meta name="viewport"[^>]*>)/, `$1\n    ${lcpPreload}`);

  const file = path === "/" ? new URL("index.html", DIST) : new URL(`${path.slice(1)}.html`, DIST);
  await mkdir(dirname(file.pathname), { recursive: true });
  await writeFile(file, html);
  console.log(`prerender: ${path.padEnd(32)} ${(markup.length / 1024).toFixed(1).padStart(6)} KiB`);
}

await rm(new URL("../dist-prerender/", import.meta.url), { recursive: true, force: true });
