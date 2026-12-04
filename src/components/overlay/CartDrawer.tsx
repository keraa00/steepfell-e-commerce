import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { PiShoppingBagOpen, PiX } from "react-icons/pi";
import { productById } from "../../data/products";
import { removeLineWithUndo } from "../../lib/cart-actions";
import { recommendFor } from "../../lib/catalog";
import { formatPrice } from "../../lib/format";
import { EASE } from "../../lib/motion";
import { selectCount, selectSubtotal, useCart } from "../../store/cart";
import { useUi } from "../../store/ui";
import type { CartLine } from "../../types";
import CartLineItem from "../cart/CartLineItem";
import CartThumb from "../cart/CartThumb";
import FreeShippingProgress from "../cart/FreeShippingProgress";
import AddToCartButton from "../product/AddToCartButton";
import Button from "../ui/Button";
import IconButton from "../ui/IconButton";
import Price from "../ui/Price";
import Overlay from "./Overlay";

const UNDO_MS = 6000;

/** Slide-in cart with quantity controls, undo, free-shipping progress and an add-on suggestion. */
export default function CartDrawer() {
  const open = useUi((s) => s.panel === "cart");
  const close = useUi((s) => s.close);
  const lines = useCart((s) => s.lines);
  const restore = useCart((s) => s.restore);
  const count = useCart(selectCount);
  const subtotal = useCart(selectSubtotal);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const [removed, setRemoved] = useState<{ line: CartLine; index: number } | null>(null);
  const undoTimer = useRef(0);

  const addOn = useMemo(() => recommendFor(lines, 1)[0], [lines]);

  useEffect(() => () => window.clearTimeout(undoTimer.current), []);
  useEffect(() => {
    if (!open) setRemoved(null);
  }, [open]);

  const onRemove = (key: string) => {
    const result = removeLineWithUndo(key);
    if (!result) return;
    setRemoved(result);
    window.clearTimeout(undoTimer.current);
    undoTimer.current = window.setTimeout(() => setRemoved(null), UNDO_MS);
    // Keep keyboard focus inside the drawer after the line's buttons disappear.
    requestAnimationFrame(() => closeRef.current?.focus());
  };

  const onUndo = () => {
    if (!removed) return;
    restore(removed.line, removed.index);
    setRemoved(null);
  };

  const removedName = removed ? productById.get(removed.line.productId)?.shortName : undefined;

  return (
    <Overlay open={open} onClose={close} label="Shopping cart" variant="drawer" initialFocusRef={closeRef}>
      <div className="flex h-[var(--header-h)] shrink-0 items-center justify-between border-b border-line px-5">
        <h2 className="font-display text-display-sm">
          Your cart <span className="font-sans text-base text-muted-2">({count})</span>
        </h2>
        <IconButton ref={closeRef} label="Close cart" onClick={close} className="-mr-2.5">
          <PiX aria-hidden />
        </IconButton>
      </div>

      {lines.length > 0 && <FreeShippingProgress subtotal={subtotal} className="shrink-0 border-b border-line px-5 py-4" />}

      <div className="flex-1 overflow-y-auto overscroll-contain px-5" data-lenis-prevent>
        <AnimatePresence initial={false}>
          {removed && (
            <m.div
              key="undo"
              role="status"
              className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-sand px-4 py-2 text-sm"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              <span>Removed {removedName}.</span>
              <button type="button" onClick={onUndo} className="label inline-flex min-h-11 items-center px-2 underline underline-offset-4">
                Undo
              </button>
            </m.div>
          )}
        </AnimatePresence>

        {lines.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center gap-5 py-12 text-center">
            <span className="grid size-16 place-items-center rounded-full bg-sand text-3xl text-forest">
              <PiShoppingBagOpen aria-hidden />
            </span>
            <p className="font-display text-display-sm">Your cart is empty.</p>
            <p className="text-sm text-muted">Find a press that fits the way you brew.</p>
            <Button to="/shop" onClick={close} variant="primary">
              Shop all products
            </Button>
            <Button to="/brew-lab#quiz" onClick={close} variant="ghost" size="sm">
              Take the quiz
            </Button>
          </div>
        ) : (
          <ul className="divide-y divide-line" aria-label="Items in your cart">
            <AnimatePresence initial={false}>
              {lines.map((line) => (
                <m.li
                  key={line.key}
                  layout={!reduce}
                  initial={{ opacity: 0, x: reduce ? 0 : 24 }}
                  animate={{ opacity: 1, x: 0, transition: { duration: 0.35, ease: EASE } }}
                  exit={{ opacity: 0, x: reduce ? 0 : 40, transition: { duration: 0.25 } }}
                >
                  <CartLineItem line={line} onRemove={onRemove} onNavigate={close} />
                </m.li>
              ))}
            </AnimatePresence>
          </ul>
        )}

        {lines.length > 0 && addOn && (
          <section aria-labelledby="addon-title" className="my-4 rounded-2xl bg-card p-4 ring-1 ring-line">
            <h3 id="addon-title" className="eyebrow font-sans text-muted-2">
              Pairs well with your order
            </h3>
            <div className="mt-3 flex items-center gap-3">
              <CartThumb product={addOn} finish={addOn.finishes[0].name} className="size-16" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{addOn.shortName}</p>
                <Price price={addOn.price} compareAt={addOn.compareAt} className="text-muted" />
              </div>
              <AddToCartButton product={addOn} finish={addOn.finishes[0].name} variant="quick" className="ring-1 ring-line" />
            </div>
          </section>
        )}
      </div>

      {lines.length > 0 && (
        <div className="shrink-0 border-t border-line px-5 pb-5 pt-4">
          <div className="flex items-center justify-between">
            <span className="label text-muted">Subtotal</span>
            <span className="text-lg font-medium">{formatPrice(subtotal)}</span>
          </div>
          <p className="mt-1 text-xs text-muted-2">Shipping and taxes are calculated at checkout.</p>
          <Button to="/checkout" onClick={close} variant="accent" size="lg" className="mt-4 w-full">
            Checkout
          </Button>
          <Button to="/cart" onClick={close} variant="ghost" size="sm" className="mt-1 w-full">
            View cart
          </Button>
        </div>
      )}
    </Overlay>
  );
}
