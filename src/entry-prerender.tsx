/**
 * Build-time prerender (see scripts/prerender.mjs). Each public route is rendered
 * to static HTML that paints before any JS runs; the client then mounts with
 * createRoot on top of it.
 */
// react-dom/static is CommonJS; a default import works from Node ESM at build time.
import ReactDOMStatic from "react-dom/static.node";
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from "react-router";
import AppProviders from "./components/layout/AppProviders";
import { guides } from "./data/guides";
import { products } from "./data/products";
import { setStaticTakeover } from "./lib/first-load";
import { routes } from "./routes";

/** Public, non-personal pages worth shipping as static HTML. */
export const prerenderPaths: string[] = [
  "/",
  "/shop",
  "/brew-lab",
  "/guides",
  "/our-story",
  "/help",
  ...products.map((p) => `/product/${p.slug}`),
  ...guides.map((g) => `/guides/${g.slug}`),
];

export async function render(url: string): Promise<string> {
  setStaticTakeover(true);
  const handler = createStaticHandler(routes);
  const context = await handler.query(new Request(new URL(url, "http://localhost")));
  if (context instanceof Response) throw new Error(`Prerender of ${url} returned a redirect/response`);
  const router = createStaticRouter(handler.dataRoutes, context);
  // Static prerendering (unlike renderToString) waits for Suspense data, e.g. the shop's product list.
  const { prelude } = await ReactDOMStatic.prerenderToNodeStream(
    <AppProviders>
      <StaticRouterProvider router={router} context={context} hydrate={false} />
    </AppProviders>,
  );
  // A Node Readable (typed loosely here since the app tsconfig has no Node types).
  const decoder = new TextDecoder();
  let html = "";
  for await (const chunk of prelude as unknown as AsyncIterable<Uint8Array>) html += decoder.decode(chunk, { stream: true });
  return html + decoder.decode();
}
