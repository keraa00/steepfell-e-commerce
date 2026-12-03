import type { ExternalToast } from "sonner";

/**
 * Toasts without putting sonner on the critical path: the library and the
 * <Toaster> mount on idle (or on the first toast, whichever comes first).
 */
type Listener = () => void;

let requested = false;
const listeners = new Set<Listener>();
let resolveReady: () => void = () => {};
const ready = new Promise<void>((resolve) => {
  resolveReady = resolve;
});

export const toasterStore = {
  subscribe(listener: Listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  getSnapshot: () => requested,
  request() {
    if (requested) return;
    requested = true;
    listeners.forEach((l) => l());
  },
  /** Called by the mounted <Toaster> wrapper. */
  markReady: () => resolveReady(),
};

async function withToast(fn: (sonner: typeof import("sonner")) => void) {
  toasterStore.request();
  const [sonner] = await Promise.all([import("sonner"), ready]);
  fn(sonner);
}

export const notify = {
  message: (text: string, options?: ExternalToast) => void withToast(({ toast }) => toast(text, options)),
  success: (text: string, options?: ExternalToast) => void withToast(({ toast }) => toast.success(text, options)),
  error: (text: string, options?: ExternalToast) => void withToast(({ toast }) => toast.error(text, options)),
};
