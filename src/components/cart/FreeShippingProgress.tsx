import { m } from "motion/react";
import { PiTruck } from "react-icons/pi";
import { FREE_SHIPPING_THRESHOLD } from "../../data/products";
import { cn } from "../../lib/cn";
import { formatPrice } from "../../lib/format";
import { EASE } from "../../lib/motion";

/** "You're $12.40 away from free shipping" with an animated bar. */
export default function FreeShippingProgress({ subtotal, className }: { subtotal: number; className?: string }) {
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(1, subtotal / FREE_SHIPPING_THRESHOLD);
  const unlocked = remaining === 0;

  return (
    <div className={className}>
      <p className="flex items-center gap-2 text-sm" aria-live="polite">
        <PiTruck aria-hidden className={cn("shrink-0 text-lg", unlocked ? "text-forest" : "text-muted-2")} />
        {unlocked ? (
          <span>
            You&rsquo;ve unlocked <strong className="font-medium text-forest">free shipping</strong>.
          </span>
        ) : (
          <span>
            You&rsquo;re <strong className="font-medium">{formatPrice(remaining)}</strong> away from free shipping.
          </span>
        )}
      </p>
      <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-track" aria-hidden>
        <m.div
          className={cn("h-full origin-left rounded-full", unlocked ? "bg-forest" : "bg-clay")}
          initial={false}
          animate={{ scaleX: progress }}
          transition={{ duration: 0.6, ease: EASE }}
        />
      </div>
    </div>
  );
}
