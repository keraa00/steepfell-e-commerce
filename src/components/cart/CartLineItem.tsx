import { Link } from "react-router";
import { PiTrash } from "react-icons/pi";
import { productById } from "../../data/products";
import { cn } from "../../lib/cn";
import { formatPrice } from "../../lib/format";
import { getFinish, priceFor } from "../../lib/product";
import { MAX_QTY, useCart } from "../../store/cart";
import type { CartLine } from "../../types";
import QuantityStepper from "../ui/QuantityStepper";
import CartThumb from "./CartThumb";

interface CartLineItemProps {
  line: CartLine;
  onRemove: (key: string) => void;
  /** Called when a link inside is followed (e.g. to close the drawer). */
  onNavigate?: () => void;
  size?: "compact" | "full";
}

/** One cart line: photo, name, finish swatch, size, quantity stepper, price and remove. */
export default function CartLineItem({ line, onRemove, onNavigate, size = "compact" }: CartLineItemProps) {
  const setQty = useCart((s) => s.setQty);
  const product = productById.get(line.productId);
  if (!product) return null;
  const { price, compareAt } = priceFor(product, line.size);
  const finish = getFinish(product, line.finish);
  const full = size === "full";

  return (
    <div className={cn("flex gap-4", full ? "py-6" : "py-5")}>
      <Link to={`/product/${product.slug}`} onClick={onNavigate} tabIndex={-1} aria-hidden="true">
        <CartThumb product={product} finish={line.finish} className={full ? "size-24 sm:size-28" : "size-20"} />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              to={`/product/${product.slug}`}
              onClick={onNavigate}
              className={cn("-my-2.5 inline-flex min-h-11 items-center font-medium underline-offset-4 hover:underline", full && "text-lg")}
            >
              {product.shortName}
            </Link>
            <p className="mt-1 flex flex-wrap items-center gap-x-2 text-sm text-muted-2">
              <span className="inline-flex items-center gap-1.5">
                <span aria-hidden className="size-3 rounded-full ring-1 ring-ink/20" style={{ backgroundColor: finish.hex }} />
                {finish.name}
              </span>
              {line.size && (
                <>
                  <span aria-hidden>·</span>
                  {line.size}
                </>
              )}
            </p>
          </div>
          <p className="shrink-0 text-right text-sm">
            <span className="font-medium">{formatPrice(price * line.qty)}</span>
            {line.qty > 1 && <span className="block text-xs text-muted-2">{formatPrice(price)} each</span>}
            {compareAt && compareAt > price && (
              <s className="block text-xs text-muted-2">
                <span className="sr-only">Regular price </span>
                {formatPrice(compareAt * line.qty)}
              </s>
            )}
          </p>
        </div>
        <div className="mt-auto flex items-center justify-between gap-3 pt-3">
          <QuantityStepper value={line.qty} max={MAX_QTY} onChange={(qty) => setQty(line.key, qty)} itemName={product.shortName} />
          <button
            type="button"
            onClick={() => onRemove(line.key)}
            className="label inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-muted-2 transition-colors hover:bg-sand hover:text-clay-deep"
          >
            <PiTrash aria-hidden className="text-base" />
            Remove<span className="sr-only"> {product.shortName}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
