// Generates the favicon set, web app manifest and Open Graph image into public/.
// Run with: node scripts/generate-icons.mjs (outputs are committed, not built per deploy).
import { writeFile } from "node:fs/promises";
import sharp from "sharp";

const FOREST = "#2F4A3A";
const CREAM = "#F4EFE6";
const CLAY = "#B5562B";
const OUT = new URL("../public/", import.meta.url);

/** The Steepfell mark (arch + ridge) on a forest square; `pad` is the safe-zone inset in viewBox units. */
const markSvg = (size, { pad = 4, radius = 8 } = {}) => {
  const scale = (32 - pad * 2) / 24;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="${radius}" fill="${FOREST}"/>
  <g transform="translate(${pad} ${pad - 0.5}) scale(${scale})" fill="none" stroke="${CREAM}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M3 26.5V12a9 9 0 0 1 18 0v14.5"/>
    <path d="M6.5 22.5l4-5.5 2.75 3.25 1.75-2 2.5 4.25"/>
    <path d="M3 26.5h18"/>
  </g>
</svg>`;
};

const png = (svg, file) => sharp(Buffer.from(svg)).png().toFile(new URL(file, OUT).pathname);

await png(markSvg(32), "favicon-32.png");
await png(markSvg(180, { radius: 0 }), "apple-touch-icon.png");
await png(markSvg(192), "icon-192.png");
await png(markSvg(512), "icon-512.png");
// Maskable icons need the artwork inside the central 80% safe zone.
await png(markSvg(512, { pad: 8, radius: 0 }), "icon-maskable-512.png");

const manifest = {
  name: "Steepfell",
  short_name: "Steepfell",
  description: "Grit-free coffee gear for the trail, the café and home.",
  start_url: "/",
  display: "standalone",
  background_color: CREAM,
  theme_color: CREAM,
  icons: [
    { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
    { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
  ],
};
await writeFile(new URL("site.webmanifest", OUT), `${JSON.stringify(manifest, null, 2)}\n`);

// Open Graph / Twitter card: hero photo on the right, brand panel on the left.
const W = 1200;
const H = 630;
const photo = await sharp(new URL("../src/assets/hero.jpeg", import.meta.url).pathname)
  .resize({ width: 520, height: H, fit: "cover", position: "centre" })
  .toBuffer();
const panel = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" fill="${CREAM}"/>
  <g transform="translate(72 96) scale(2.4)" fill="none" stroke="${FOREST}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
    <path d="M3 26.5V12a9 9 0 0 1 18 0v14.5"/><path d="M6.5 22.5l4-5.5 2.75 3.25 1.75-2 2.5 4.25"/><path d="M3 26.5h18"/>
  </g>
  <text x="72" y="300" font-family="Georgia, 'Times New Roman', serif" font-size="64" fill="#1F2A22">Brew <tspan font-style="italic">anywhere.</tspan></text>
  <text x="72" y="378" font-family="Georgia, 'Times New Roman', serif" font-size="64" fill="#1F2A22">Be anywhere.</text>
  <text x="74" y="452" font-family="Helvetica, Arial, sans-serif" font-size="20" letter-spacing="3" fill="${CLAY}">STEEPFELL · GRIT-FREE COFFEE GEAR</text>
</svg>`;
await sharp(Buffer.from(panel))
  .composite([{ input: photo, left: W - 520, top: 0 }])
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(new URL("og.jpg", OUT).pathname);

console.log("generated: favicon-32.png, apple-touch-icon.png, icon-192/512, icon-maskable-512.png, site.webmanifest, og.jpg");
