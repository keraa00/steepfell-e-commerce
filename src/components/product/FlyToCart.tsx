import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { m, useReducedMotion } from "motion/react";
import { useUi, type FlyPayload } from "../../store/ui";

const TARGET_SIZE = 28;

/** Where the visible cart button will be once the header is back in view. */
function cartTarget(): { x: number; y: number } | null {
  const candidates = ["cart-button", "cart-button-mobile"]
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => !!el && el.getClientRects().length > 0);
  const button = candidates[0];
  if (!button) return null;
  const rect = button.getBoundingClientRect();
  // If the header is scrolled out of view it slides back in, so aim for its resting spot.
  const header = button.closest("header");
  const offset = header ? Math.max(0, -header.getBoundingClientRect().top) : 0;
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 + offset };
}

function Flyer({ fly, onDone }: { fly: FlyPayload; onDone: () => void }) {
  // Measured once when the flight starts.
  const [target] = useState(cartTarget);

  useEffect(() => {
    if (!target) onDone();
  }, [target, onDone]);

  if (!target) return null;
  const { x, y, width, height } = fly.rect;
  const dx = target.x - (x + width / 2);
  const dy = target.y - (y + height / 2);
  const scale = TARGET_SIZE / Math.max(width, 1);

  return (
    <m.img
      src={fly.src}
      alt=""
      aria-hidden
      className="pointer-events-none fixed z-[85] rounded-[14px] object-contain shadow-[var(--shadow-lift)]"
      style={{ left: x, top: y, width, height }}
      initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
      animate={{ x: [0, dx * 0.45, dx], y: [0, dy * 0.45 - 40, dy], scale: [1, 0.55, scale], opacity: [1, 1, 0.3] }}
      transition={{ duration: 0.75, ease: [0.55, 0, 0.25, 1], times: [0, 0.5, 1] }}
      onAnimationComplete={onDone}
    />
  );
}

/** Layer that animates a product photo from where it was added to the cart icon. */
export default function FlyToCart() {
  const fly = useUi((s) => s.fly);
  const endFly = useUi((s) => s.endFly);
  const reduce = useReducedMotion();

  if (!fly || reduce) return null;
  return createPortal(<Flyer key={fly.id} fly={fly} onDone={endFly} />, document.body);
}
