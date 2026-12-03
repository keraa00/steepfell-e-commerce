import { useRef } from "react";
import { PiShoppingBagOpen, PiX } from "react-icons/pi";
import { productById } from "../../data/products";
import { formatPrice } from "../../lib/format";
import { priceFor } from "../../lib/product";
import { selectCount, selectSubtotal, useCart } from "../../store/cart";
import { useUi } from "../../store/ui";
import Button from "../ui/Button";
import IconButton from "../ui/IconButton";
import Overlay from "./Overlay";

/**
 * Slide-in cart. Phase 1 shell: lists lines and subtotal. Quantity controls,
 * undo, free-shipping progress and add-ons arrive in phase 3.
 */
export default function CartDrawer() {
  const open = useUi((s) => s.panel === "cart");
  const close = useUi((s) => s.close);
  const lines = useCart((s) => s.lines);
  const count = useCart(selectCount);
  const subtotal = useCart(selectSubtotal);
  const closeRef = useRef<HTMLButtonElement>(null);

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

      {lines.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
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
        <>
          <ul className="flex-1 divide-y divide-line overflow-y-auto px-5">
            {lines.map((line) => {
              const product = productById.get(line.productId);
              if (!product) return null;
              const { price } = priceFor(product, line.size);
              return (
                <li key={line.key} className="flex justify-between gap-4 py-4 text-sm">
                  <div>
                    <p className="font-medium">{product.shortName}</p>
                    <p className="text-muted-2">
                      {line.finish}
                      {line.size ? ` · ${line.size}` : ""} · Qty {line.qty}
                    </p>
                  </div>
                  <p>{formatPrice(price * line.qty)}</p>
                </li>
              );
            })}
          </ul>
          <div className="shrink-0 border-t border-line px-5 py-5">
            <div className="flex items-center justify-between">
              <span className="label text-muted">Subtotal</span>
              <span className="text-lg font-medium">{formatPrice(subtotal)}</span>
            </div>
            <Button to="/checkout" onClick={close} variant="accent" size="lg" className="mt-4 w-full">
              Checkout
            </Button>
            <Button to="/cart" onClick={close} variant="ghost" size="sm" className="mt-2 w-full">
              View cart
            </Button>
          </div>
        </>
      )}
    </Overlay>
  );
}
