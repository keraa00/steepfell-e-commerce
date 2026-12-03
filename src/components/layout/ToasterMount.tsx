import { useEffect, type CSSProperties } from "react";
import { Toaster } from "sonner";
import { toasterStore } from "../../lib/toast";

const toastStyle = {
  "--normal-bg": "var(--color-ink)",
  "--normal-text": "var(--color-card)",
  "--normal-border": "transparent",
  fontFamily: "var(--font-sans)",
} as CSSProperties;

export default function ToasterMount() {
  useEffect(() => {
    toasterStore.markReady();
  }, []);

  return <Toaster position="bottom-center" offset={20} mobileOffset={16} style={toastStyle} toastOptions={{ duration: 5000 }} />;
}
