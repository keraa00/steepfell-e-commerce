import { defineConfig, type HtmlTagDescriptor, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { imagetools, type DefaultDirectives } from "vite-imagetools";
import { HERO_SIZES } from "./src/data/critical";

/** Candidate srcset widths; each image only gets the ones below its own native width. */
const WIDTH_STEPS = [240, 360, 480, 560, 640, 720, 800, 960, 1080, 1280, 1600];

/**
 * `import pic from "./photo.png?responsive"` (or `?aspect=4:5&responsive`) expands to
 * AVIF + WebP + a JPG fallback (PNG with `?alpha&responsive`) at every useful width,
 * returned as a `Picture` object.
 * `responsive` must be the last query param so the TypeScript module declaration matches.
 */
const responsiveDirectives: DefaultDirectives = async (url, metadata) => {
  if (!url.searchParams.has("responsive")) return new URLSearchParams();

  const meta = await metadata();
  const nativeW = meta.width ?? 1600;
  const nativeH = meta.height ?? 1600;

  let maxW = nativeW;
  const aspect = url.searchParams.get("aspect");
  if (aspect) {
    const [a, b] = aspect.split(":").map(Number);
    if (a && b) maxW = Math.min(nativeW, Math.floor((nativeH * a) / b));
  }

  const widths = [...WIDTH_STEPS.filter((w) => w < maxW * 0.9), maxW];
  // Most source PNGs are opaque photos saved as RGBA, so `hasAlpha` can't be trusted:
  // only images that opt in with `alpha` (logos) keep a PNG fallback.
  const fallback = url.searchParams.has("alpha") ? "png" : "jpg";

  return new URLSearchParams({
    format: `avif;webp;${fallback}`,
    w: widths.join(";"),
    quality: "62",
    as: "picture",
  });
};

/** Font files that are preloaded from index.html (hashed names are looked up in the bundle). */
const PRELOAD_FONTS = [/fraunces-latin-wght-normal-[\w-]+\.woff2$/, /space-grotesk-latin-400-normal-[\w-]+\.woff2$/];

/** The hero's AVIF srcset as it appears in the bundled Picture object. */
const HERO_AVIF = /["']?avif["']?\s*:\s*["'`]([^"'`]*\/hero-[^"'`]+\.avif[^"'`]*)["'`]/;

/**
 * Injects preloads for the critical path:
 * - the two main font files (every route);
 * - on "/" only, the hero AVIF, via a tiny inline script so other routes skip it.
 *   It also records the Home chunk list for the deferred loader in scripts/prerender.mjs.
 */
function preloadCritical(): Plugin {
  return {
    name: "steepfell:preload-critical",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      handler(_html, ctx) {
        const bundle = ctx.bundle ?? {};
        const files = Object.keys(bundle);
        const tags: HtmlTagDescriptor[] = [];

        for (const pattern of PRELOAD_FONTS) {
          const file = files.find((name) => pattern.test(name));
          if (!file) continue;
          tags.push({
            tag: "link",
            attrs: { rel: "preload", href: `/${file}`, as: "font", type: "font/woff2", crossorigin: "" },
            injectTo: "head",
          });
        }

        let heroSrcset: string | undefined;
        const homeChunks: string[] = [];
        const chunks = Object.values(bundle).filter((output) => output.type === "chunk");
        const entries = new Set(chunks.filter((chunk) => chunk.isEntry).map((chunk) => chunk.fileName));
        for (const chunk of chunks) {
          heroSrcset ??= HERO_AVIF.exec(chunk.code)?.[1];
          if (chunk.facadeModuleId?.endsWith("/src/pages/Home/index.tsx")) {
            const deps = chunk.imports.filter((name) => !entries.has(name));
            homeChunks.push(...[chunk.fileName, ...deps].map((name) => `/${name}`));
          }
        }

        if (!heroSrcset || homeChunks.length === 0) {
          console.warn("[preload-critical] hero image or Home chunk not found; skipping home preloads");
          return tags;
        }

        // The Home chunk list is exposed for the deferred app loader (scripts/prerender.mjs).
        const script = `window.__SF_HOME_CHUNKS__=${JSON.stringify(homeChunks)};if(location.pathname==="/"){var l=document.createElement("link");l.rel="preload";l.as="image";l.type="image/avif";l.setAttribute("imagesrcset",${JSON.stringify(heroSrcset)});l.setAttribute("imagesizes",${JSON.stringify(HERO_SIZES)});l.setAttribute("fetchpriority","high");document.head.appendChild(l)}`;
        tags.push({ tag: "script", children: script, injectTo: "head" });
        return tags;
      },
    },
  };
}

/**
 * Inlines the (single, global) stylesheet into index.html so first paint doesn't
 * wait on a render-blocking request. Font and image URLs inside stay absolute.
 */
function inlineCss(): Plugin {
  return {
    name: "steepfell:inline-css",
    apply: "build",
    transformIndexHtml: {
      order: "post",
      handler(html, ctx) {
        // Move the styles to the end of <head> so preload hints above them are seen first.
        let styles = "";
        const stripped = html.replace(/<link rel="stylesheet"[^>]*href="\/([^"]+\.css)"[^>]*>/g, (tag, fileName: string) => {
          const asset = ctx.bundle?.[fileName];
          if (!asset || asset.type !== "asset") return tag;
          styles += String(asset.source);
          return "";
        });
        return styles ? stripped.replace("</head>", `<style>${styles}</style>\n  </head>`) : stripped;
      },
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    imagetools({ defaultDirectives: responsiveDirectives }),
    preloadCritical(),
    inlineCss(),
  ],
});
