import type { ComponentType } from "react";
import type { RouteObject } from "react-router";
import RootLayout from "./components/layout/RootLayout";
import RouteError from "./pages/RouteError";
import RouteFallback from "./pages/RouteFallback";
import type { RouteHandle } from "./types";

/** Lazy-load a page module whose default export is the route component. */
const page = (load: () => Promise<{ default: ComponentType }>): RouteObject["lazy"] => {
  return async () => ({ Component: (await load()).default });
};

const homeHandle: RouteHandle = { transparentHeader: true };

/** Route table shared by the browser router and the build-time prerender. */
export const routes: RouteObject[] = [
  {
    path: "/",
    Component: RootLayout,
    ErrorBoundary: RouteError,
    HydrateFallback: RouteFallback,
    children: [
      { index: true, handle: homeHandle, lazy: page(() => import("./pages/Home")) },
      { path: "shop", lazy: page(() => import("./pages/Shop")) },
      { path: "product/:slug", lazy: page(() => import("./pages/Product")) },
      { path: "brew-lab", lazy: page(() => import("./pages/BrewLab")) },
      { path: "guides", lazy: page(() => import("./pages/Guides")) },
      { path: "guides/:slug", lazy: page(() => import("./pages/Guide")) },
      { path: "our-story", lazy: page(() => import("./pages/OurStory")) },
      { path: "cart", lazy: page(() => import("./pages/Cart")) },
      { path: "checkout", lazy: page(() => import("./pages/Checkout")) },
      { path: "wishlist", lazy: page(() => import("./pages/Wishlist")) },
      { path: "help", lazy: page(() => import("./pages/Help")) },
      { path: "*", lazy: page(() => import("./pages/NotFound")) },
    ],
  },
];
