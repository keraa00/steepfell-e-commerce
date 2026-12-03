import { AnimatePresence, m } from "motion/react";
import { useNavigation } from "react-router";
import { EASE } from "../../lib/motion";

/** Thin clay bar at the top while a lazy route chunk is loading. */
export default function NavigationProgress() {
  const navigation = useNavigation();
  const busy = navigation.state !== "idle";

  return (
    <AnimatePresence>
      {busy && (
        <m.div
          role="progressbar"
          aria-label="Loading page"
          className="fixed inset-x-0 top-0 z-[80] h-0.5 origin-left bg-clay"
          initial={{ scaleX: 0, opacity: 1 }}
          animate={{ scaleX: 0.85, transition: { duration: 2.5, ease: EASE } }}
          exit={{ scaleX: 1, opacity: 0, transition: { duration: 0.3 } }}
        />
      )}
    </AnimatePresence>
  );
}
