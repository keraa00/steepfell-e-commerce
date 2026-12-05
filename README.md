<div align="center">

<img src="public/favicon.svg" width="64" height="64" alt="Steepfell logo" />

# Steepfell

**Grit-free coffee gear for the trail, the café and home.**<br />
A fast, fully interactive storefront built with React 19, TypeScript and Tailwind CSS v4.

[**Live demo**](https://steepfell-e-commerce.vercel.app) · [Shop](https://steepfell-e-commerce.vercel.app/shop) · [Brew Lab](https://steepfell-e-commerce.vercel.app/brew-lab) · [Guides](https://steepfell-e-commerce.vercel.app/guides)

</div>

![Steepfell storefront preview](public/og.jpg)

> [!NOTE]
> Steepfell is a fictional brand, and this is a demo store. No orders are fulfilled and no payment details are ever requested. Your cart, wishlist and preferences are kept only in your browser.

## Highlights

**Storefront**
- Shop with category, price, finish and stock filters, sorting and search, all kept in the URL, so results can be shared and the back button works.
- Product pages with a swipeable gallery, hover zoom, finish swatches, size options and a sticky add-to-cart bar on mobile.
- A slide-in cart with quantity controls, undo, a free-shipping progress bar and a suggested add-on.
- A validated demo checkout that ends with an order confirmation, plus a wishlist.

**Brew Lab**
- A ratio calculator for French press, pour over and cold brew, with cups, strength and metric or imperial units.
- A guided brew timer with a progress ring, step-by-step instructions and an optional chime.
- A five-question "Find your brewer" quiz whose result follows you around the site.

**Content & search**
- Step-by-step brew guides with progress tracking and a built-in timer.
- An editorial "Our story" page with a pinned, scroll-driven image.
- Site-wide fuzzy search (<kbd>⌘</kbd> <kbd>K</kbd>) across products, guides and pages.

**Experience**
- Page transitions, scroll reveals, a fly-to-cart animation and smooth scrolling. All of it is reduced or switched off when the visitor prefers reduced motion.
- Accessible by design:
  - every control works from the keyboard
  - dialogs trap focus and close with <kbd>Esc</kbd>
  - tabs, radios, carousels and comboboxes use the correct ARIA patterns
  - touch targets are at least 44 px and text meets WCAG AA contrast
- Responsive from 375 px phones to 1440 px desktops.

## Performance

Lighthouse (mobile, simulated slow 4G), run on a production build served over HTTP/2.

| Page | Performance | Accessibility | Best practices | SEO | LCP |
|---|:-:|:-:|:-:|:-:|:-:|
| Home | 99 | 100 | 100 | 100 | 1.7 s |
| Shop | 98 | 100 | 100 | 100 | 2.3 s |
| Product | 98 | 100 | 100 | 100 | 2.3 s |
| Brew Lab | 98 | 100 | 100 | 100 | 2.1 s |
| Guides | 98 | 100 | 100 | 100 | 2.3 s |
| Our story | 97 | 100 | 100 | 100 | 2.4 s |

Compared with the original single-page site, the home page went from a Performance score of 84 to 99. Its download size fell from 9.7 MB to about 435 KB.

## Tech stack

| Area | Tools |
|---|---|
| Framework | [React 19](https://react.dev), [TypeScript](https://www.typescriptlang.org) (strict), [Vite 6](https://vite.dev) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) with design tokens in `@theme` |
| Routing | [React Router 7](https://reactrouter.com) (data router, lazy-loaded routes) |
| State | [Zustand](https://zustand.docs.pmnd.rs) with `persist` (cart, wishlist, quiz, preferences) |
| Motion | [Motion](https://motion.dev) (`LazyMotion`), [Lenis](https://lenis.darkroom.engineering) smooth scrolling |
| Images | [vite-imagetools](https://github.com/JonasKruckenberg/imagetools) + [sharp](https://sharp.pixelplumbing.com): AVIF, WebP and JPG with responsive `srcset` |
| Typography | [Fraunces](https://fonts.google.com/specimen/Fraunces) and [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk), self-hosted via [Fontsource](https://fontsource.org) |
| UI extras | [Sonner](https://sonner.emilkowal.ski) toasts, [Phosphor](https://phosphoricons.com) icons via `react-icons` |
| Tooling | ESLint (typescript-eslint), React Hooks rules |

## Getting started

Requires **Node.js 20+** and npm.

```bash
git clone https://github.com/keraa00/steepfell-e-commerce.git
cd steepfell-e-commerce
npm install
npm run dev
```

The dev server runs at http://localhost:5173.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Type-check, build the client, then prerender the public pages to static HTML |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Lint the project with ESLint |
| `npm run typecheck` | Run the TypeScript compiler (`tsc -b`) |
| `node scripts/generate-icons.mjs` | Regenerate the favicon set, web app manifest and social preview image in `public/` |
| `node scripts/crop-assets.mjs` | Regenerate derived image assets in `src/assets/` |

## How it works

### Prerendered pages
Every public page is rendered to static HTML at build time:
- the home page
- the shop
- each product
- the Brew Lab
- each guide
- the "Our story" and Help pages

Pages appear instantly, before any JavaScript loads. The app script starts after the first paint, and React then takes over the page in place. A small guard (`src/lib/first-load.ts`) keeps content that's already on screen from flickering during that handover. The cart, checkout and wishlist depend on the visitor's own data, so they render on the client.

The relevant files are `src/entry-prerender.tsx`, `scripts/prerender.mjs` and `src/main.tsx`.

### State
App state lives in small Zustand stores (`src/store/`). The cart, wishlist, quiz result and calculator settings persist to `localStorage` under `steepfell-*` keys. Panel state (cart drawer, search, menu) is kept in memory only.

### Images
Images are imported with a `?responsive` query, e.g. `import photo from "./photo.png?responsive"`. Each import produces AVIF, WebP and JPG at several widths, and the `<Picture>` component renders them with intrinsic dimensions. Images are lazy-loaded unless marked `priority`. The pipeline is configured in `vite.config.ts`.

### Design system
Colors, type scale, radii, easing and shadows are Tailwind v4 theme tokens in `src/styles/index.css`. The default palette is removed, so only brand colors are available.

## Project structure

```
src/
├── components/
│   ├── layout/     Header, footer, announcement bar, page transitions
│   ├── overlay/    Modal primitive, cart drawer, search, lightbox
│   ├── product/    Product card, gallery, add to cart, fly-to-cart
│   ├── shop/       Filters, price range, results grid
│   ├── brew/       Ratio calculator, brew timer, quiz
│   ├── cart/       Cart line, free-shipping progress
│   └── ui/         Buttons, tabs, rail, swatches, fields and other primitives
├── pages/          One module per route (Home/ has one file per section)
├── data/           Products, guides, quiz, navigation, image registry
├── lib/            Brew math, catalog filters, checkout validation, search, hooks
├── store/          Zustand stores
├── routes.tsx      Route table shared by the app and the prerender
└── main.tsx        Client entry
scripts/            Build-time prerender and asset generation
```

## Deployment

The site is deployed on **[Vercel](https://vercel.com)** with the Vite preset:

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Output directory | `dist` |

`vercel.json` enables `cleanUrls`, so `/shop` serves the prerendered `shop.html`. It also rewrites every other path to `index.html`, so client-side routes like `/cart` work on refresh. For Netlify, `public/_redirects` provides the same fallback.

## Roadmap

- Replace the placeholder product and lifestyle photography with original shots, including a photo for every finish.
- Connect a real backend for payments, inventory and the newsletter.
- Use absolute URLs for social previews, and add canonical links and a `sitemap.xml`.
- Add an automated end-to-end test suite (Playwright).

## Credits

Designed and built by Kerim ([@keraa00](https://github.com/keraa00)).

Fraunces and Space Grotesk are licensed under the SIL Open Font License. Icons are from [Phosphor](https://phosphoricons.com).
