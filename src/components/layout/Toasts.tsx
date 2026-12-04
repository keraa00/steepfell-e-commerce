import { lazy, Suspense, useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { toasterStore } from "../../lib/toast";

const LazyToaster = lazy(() => import("./ToasterMount"));

/**
 * Mounts sonner's <Toaster> into <body> (so Undo buttons stay usable while a
 * modal makes #root inert). Loaded on idle, or immediately on the first toast.
 */
export default function Toasts() {
  const requested = useSyncExternalStore(toasterStore.subscribe, toasterStore.getSnapshot, () => false);

  useEffect(() => {
    // Safari has no requestIdleCallback; a timeout is close enough.
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(() => toasterStore.request(), { timeout: 4000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(() => toasterStore.request(), 2000);
    return () => window.clearTimeout(id);
  }, []);

  if (!requested) return null;
  return createPortal(
    <Suspense fallback={null}>
      <LazyToaster />
    </Suspense>,
    document.body,
  );
}
