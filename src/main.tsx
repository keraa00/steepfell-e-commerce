import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router/dom";
import "@fontsource-variable/fraunces/wght.css";
import "@fontsource-variable/fraunces/wght-italic.css";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "./styles/index.css";
import AppProviders from "./components/layout/AppProviders";
import TakeoverDone from "./components/layout/TakeoverDone";
import { setStaticTakeover } from "./lib/first-load";
import { router } from "./router";

// index.html carries static SEO tags for crawlers without JS; routes render their own.
document.querySelectorAll("[data-static-seo]").forEach((el) => el.remove());

const container = document.getElementById("root")!;

// The build prerenders public pages into #root (see scripts/prerender.mjs).
const prerendered = container.getAttribute("data-prerendered") === location.pathname;

function mount() {
  // Keep the static page on screen until the route is ready, then let React take over.
  if (!prerendered) container.replaceChildren();
  container.removeAttribute("data-prerendered");
  // Content already visible as static HTML shouldn't blink out and fade back in.
  // Home keeps its scroll reveals because only its first screen is prerendered.
  setStaticTakeover(prerendered && location.pathname !== "/");
  createRoot(container).render(
    <StrictMode>
      <TakeoverDone>
        <AppProviders>
          <RouterProvider router={router} />
        </AppProviders>
      </TakeoverDone>
    </StrictMode>,
  );
}


// Let the prerendered page paint first (it's already complete), then take over.
const afterFirstPaint = (fn: () => void) => requestAnimationFrame(() => requestAnimationFrame(fn));

function start() {
  if (prerendered) afterFirstPaint(mount);
  else mount();
}

// Wait for the first route's lazy chunk so the prerendered page never flashes blank.
if (router.state.initialized) {
  start();
} else {
  const unsubscribe = router.subscribe((state) => {
    if (!state.initialized) return;
    unsubscribe();
    start();
  });
}
