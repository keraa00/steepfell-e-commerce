import { lazy, Suspense, useEffect } from "react";
import { useUi } from "../../store/ui";
import Overlay from "./Overlay";

const SearchPanel = lazy(() => import("./SearchPanel"));

/** Search dialog shell (Cmd/Ctrl+K). The panel and its index load on first open. */
export default function SearchOverlay() {
  const open = useUi((s) => s.panel === "search");
  const openPanel = useUi((s) => s.open);
  const close = useUi((s) => s.close);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openPanel("search");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openPanel]);

  return (
    <Overlay open={open} onClose={close} label="Search" variant="modal">
      <Suspense fallback={<div className="h-16 border-b-2 border-line" aria-busy="true" />}>
        <SearchPanel onClose={close} />
      </Suspense>
    </Overlay>
  );
}
