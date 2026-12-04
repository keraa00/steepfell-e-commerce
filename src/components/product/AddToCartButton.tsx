import { useEffect, useRef, useState, type RefObject } from "react";
import { AnimatePresence, m } from "motion/react";
import { PiCheckBold, PiPlusBold } from "react-icons/pi";
import { cn } from "../../lib/cn";
import { SPRING } from "../../lib/motion";
import { useCart } from "../../store/cart";
import { useUi } from "../../store/ui";
import type { Product } from "../../types";

interface AddToCartButtonProps {
  product: Product;
  finish: string;
  size?: string;
  qty?: number;
  /** Element containing the product photo that flies to the cart. */
  imageRef?: RefObject<HTMLElement | null>;
  variant?: "quick" | "full" | "compact";
  className?: string;
}

const ADDED_MS = 1600;

/** Adds to cart, bounces the badge, flies the photo to the cart and morphs to "Added ✓". */
export default function AddToCartButton({
  product,
  finish,
  size,
  qty = 1,
  imageRef,
  variant = "full",
  className,
}: AddToCartButtonProps) {
  const add = useCart((s) => s.add);
  const pulseCart = useUi((s) => s.pulseCart);
  const startFly = useUi((s) => s.startFly);
  const [added, setAdded] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onClick = () => {
    add({ productId: product.id, finish, size: size ?? product.sizes?.[0]?.label, qty });
    pulseCart();

    const img = imageRef?.current?.querySelector("img");
    if (img) {
      const rect = img.getBoundingClientRect();
      startFly({ src: img.currentSrc || img.src, rect: { x: rect.x, y: rect.y, width: rect.width, height: rect.height } });
    }

    setAdded(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setAdded(false), ADDED_MS);
  };

  const quick = variant === "quick";

  if (!product.inStock) {
    return (
      <button
        type="button"
        disabled
        className={cn(
          "label inline-flex items-center justify-center rounded-full bg-sand text-muted-2",
          quick ? "h-11 px-4" : variant === "compact" ? "h-12 px-6" : "h-14 w-full px-8",
          className,
        )}
      >
        Sold out
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={quick ? `Add ${product.shortName} to cart` : undefined}
      className={cn(
        "label relative inline-flex items-center justify-center overflow-hidden rounded-full transition-colors duration-300",
        quick ? "h-11 min-w-11 px-4 shadow-[var(--shadow-soft)]" : variant === "compact" ? "h-12 px-6" : "h-14 w-full px-8",
        // Only one color set at a time so utility order can't decide the winner.
        added
          ? "bg-forest text-card"
          : quick
            ? "bg-card/95 text-ink backdrop-blur hover:bg-ink hover:text-card"
            : "bg-clay text-card hover:bg-clay-deep",
        className,
      )}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        {added ? (
          <m.span
            key="added"
            className="inline-flex items-center gap-1.5"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={SPRING}
          >
            <PiCheckBold aria-hidden />
            Added
          </m.span>
        ) : (
          <m.span
            key="add"
            className="inline-flex items-center gap-1.5"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
          >
            <PiPlusBold aria-hidden />
            {quick ? "Add" : "Add to cart"}
          </m.span>
        )}
      </AnimatePresence>
      <span role="status" className="sr-only">
        {added ? `${product.shortName} added to cart` : ""}
      </span>
    </button>
  );
}
