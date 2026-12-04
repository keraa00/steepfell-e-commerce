import { useEffect, useState, type RefObject } from "react";
import { AnimatePresence, m } from "motion/react";
import { EASE } from "../../lib/motion";
import { finishImages, priceFor } from "../../lib/product";
import { formatPrice } from "../../lib/format";
import type { Product } from "../../types";
import Picture from "../ui/Picture";
import AddToCartButton from "./AddToCartButton";

interface StickyAddToCartProps {
  product: Product;
  finish: string;
  size?: string;
  qty: number;
  /** The main add-to-cart block; the bar shows once it has scrolled out of view. */
  watchRef: RefObject<HTMLElement | null>;
}

const BAR_HEIGHT = "5rem";

/** Mobile-only bottom bar that keeps "Add to cart" in reach after the main button scrolls away. */
export default function StickyAddToCart({ product, finish, size, qty, watchRef }: StickyAddToCartProps) {
  const [visible, setVisible] = useState(false);

  // A scroll check (not IntersectionObserver) so jumps past the button, like End or a fast fling, still count.
  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const target = watchRef.current;
      if (target) setVisible(target.getBoundingClientRect().bottom < 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [watchRef]);

  // Lift toasts above the bar while it's showing.
  useEffect(() => {
    const root = document.documentElement;
    if (visible) root.style.setProperty("--sticky-bar-h", BAR_HEIGHT);
    else root.style.removeProperty("--sticky-bar-h");
    return () => {
      root.style.removeProperty("--sticky-bar-h");
    };
  }, [visible]);

  const { price } = priceFor(product, size);

  return (
    <AnimatePresence>
      {visible && (
        <m.div
          className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-cream/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-md lg:hidden"
          initial={{ y: "100%" }}
          animate={{ y: 0, transition: { duration: 0.4, ease: EASE } }}
          exit={{ y: "100%", transition: { duration: 0.25 } }}
        >
          <div className="flex items-center gap-3">
            <Picture
              src={finishImages(product, finish)[0]}
              alt=""
              sizes="48px"
              className="block size-12 shrink-0 overflow-hidden rounded-xl bg-sand"
              imgClassName="h-full w-full object-contain p-1 mix-blend-darken"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium">{product.shortName}</p>
              <p className="truncate text-xs text-muted-2">
                {formatPrice(price)} · {finish}
                {size ? ` · ${size}` : ""}
              </p>
            </div>
            <AddToCartButton product={product} finish={finish} size={size} qty={qty} variant="compact" />
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
