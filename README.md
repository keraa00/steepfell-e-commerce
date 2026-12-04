# Steepfell storefront

A frontend-only demo store for **Steepfell**, a fictional maker of grit-free coffee gear. It has an "Alpine Editorial" design: Fraunces + Space Grotesk, cream/forest/clay tokens and arched image masks. There's no backend: products, guides and the quiz are local data, and the cart, wishlist, quiz result and calculator settings live in `localStorage`.

## Stack

Vite 6 · React 19 · TypeScript (strict) · Tailwind CSS v4 (`@theme` tokens in `src/styles/index.css`) · React Router 7 (data router, lazy routes) · Zustand (persisted stores) · Motion (`LazyMotion` + `m`) · Lenis (off under reduced motion) · Sonner (lazy) · vite-imagetools (AVIF/WebP/JPG + srcset) · self-hosted fonts via Fontsource.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Dev server |
| `npm run build` | Type check → client build → SSR build of `src/entry-prerender.tsx` → `scripts/prerender.mjs` writes static HTML for public routes |
| `npm run preview` | Serve `dist/` |
| `npm run lint` / `npm run typecheck` | ESLint (typescript-eslint) / `tsc -b` |
| `node scripts/generate-icons.mjs` | Regenerates the favicon set, `site.webmanifest` and `og.jpg` in `public/` |
| `node scripts/crop-assets.mjs` | Regenerates `src/assets/gallery5-cropped.png` from the original |

## How pages load

- Public routes (`/`, `/shop`, `/product/*`, `/brew-lab`, `/guides`, `/guides/*`, `/our-story`, `/help`) are **prerendered at build time** into `dist/*.html`. The static page paints immediately. The app JS starts after the first paint, then `src/main.tsx` mounts React over the page with `createRoot` once the route chunk is ready. Home ships only its first screen; the rest renders on mount.
- Other paths (`/cart`, `/checkout`, `/wishlist`, unknown URLs) fall back to `index.html` via `public/_redirects`, and an inline script clears the home markup before paint.
- `src/lib/first-load.ts` marks the takeover render, so scroll reveals and the fake 300 ms data fetch don't make already-visible content blink.

## Project layout

```
src/
  routes.tsx, router.ts, main.tsx, entry-prerender.tsx
  components/  layout · overlay (Overlay primitive, cart drawer, search, lightbox) · ui · product · cart · shop · brew
  pages/       one module per route (Home/ has one file per section)
  data/        products, guides, quiz, press, ugc, nav, images (responsive imports), api (fake fetch)
  lib/         brew math, catalog filters (URL-synced), checkout validation, fuzzy search, hooks
  store/       cart, wishlist, quiz, prefs (persisted) · ui (panels, fly-to-cart)
```

Image imports use `?responsive` (or `?aspect=4:5&responsive`; add `alpha&` for transparent PNGs). See `vite.config.ts`.

## Deploy (Netlify)

Build command `npm run build`, publish directory `dist`. `public/_redirects` sends unknown paths to `index.html`. Netlify serves `shop.html` for `/shop` automatically.

## TODO before going live

**Brand and content**
- [ ] Run a proper trademark/domain check on "Steepfell". So far it has only been checked with exact-match web searches.
- [ ] Replace the placeholder contact details (`src/data/nav.ts`). The phone uses the reserved fictional 555-01xx range.
- [ ] Add real social accounts. Only an Instagram hashtag link exists.
- [ ] Prices marked `// placeholder price` in `src/data/products.ts` (Commuter, Lookout, Cold Brew Kit, Meadow Filters) need confirming.
- [ ] Ratings, review counts, specs, the 30-day guarantee and shipping rates are demo copy.
- [ ] Press quotes come from fictional outlets (`src/data/press.ts`).

**Photography**
- [ ] Several product photos show the original "ESPRO" branding on the product itself (Meadow carafe, Ultralight, Commuter).
- [ ] Most finishes have no photo. The swatch tints the backdrop and the gallery notes which finish is shown. Add images to each finish's `images[]` to fix.
- [ ] `gallery5-cropped.png` is only 234×312. Use a higher-resolution café photo.
- [ ] The hero source is 1570×690, so the arch crop is 552px wide and soft on retina screens.

**Deployment and SEO**
- [ ] Once there's a domain, make `og:image`/`twitter:image` absolute, then add canonical URLs and a `sitemap.xml`.
- [ ] Confirm on Netlify that `/shop` serves `shop.html` without a trailing-slash redirect.

**Cleanup**
- [ ] Unused assets kept on purpose, pending a decision: the press logo PNGs, `espro-logo.svg` (in `public/` and `src/assets/`), `react.svg`, `public/vite.svg` and the original `gallery5.png`.

**Possible next steps**
- [ ] Cart, checkout and wishlist are `noindex` and client-rendered (Lighthouse SEO about 63–66 there, by design).
- [ ] The main bundle is about 140 KB gzipped (mostly react-dom, react-router and motion). Lazy-loading the cart drawer panel would trim a few KB.
- [ ] The headless-browser QA scripts used during the build live outside the repo. Adding Playwright tests would need a new dev dependency.
