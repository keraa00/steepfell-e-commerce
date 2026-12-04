import { useMemo } from "react";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { PiShieldCheck, PiShoppingBagOpen } from "react-icons/pi";
import FreeShippingProgress from "../components/cart/FreeShippingProgress";
import CartLineItem from "../components/cart/CartLineItem";
import ProductCard from "../components/product/ProductCard";
import Breadcrumbs from "../components/ui/Breadcrumbs";
import Button from "../components/ui/Button";
import Rail from "../components/ui/Rail";
import Seo from "../components/ui/Seo";
import { removeLineWithUndo } from "../lib/cart-actions";
import { recommendFor } from "../lib/catalog";
import { SHIPPING_METHODS, shippingCost } from "../lib/checkout";
import { formatPrice, pluralize } from "../lib/format";
import { EASE } from "../lib/motion";
import { selectCount, selectSubtotal, useCart } from "../store/cart";

const CARD_SIZES = "(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 75vw";

export default function Cart() {
  const lines = useCart((s) => s.lines);
  const count = useCart(selectCount);
  const subtotal = useCart(selectSubtotal);
  const reduce = useReducedMotion();
  const standard = SHIPPING_METHODS[0];
  const shipping = shippingCost(standard, subtotal);
  const recommended = useMemo(() => recommendFor(lines, 6), [lines]);

  return (
    <>
      <Seo title="Cart" description="Review the items in your Steepfell cart." noindex />
      <div className="container-page pb-24 pt-6 lg:pt-10">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Cart" }]} />
        <h1 className="mt-4 text-display-xl">
          Your <em>cart</em>
        </h1>

        {lines.length === 0 ? (
          <div className="mt-10 flex flex-col items-center rounded-card bg-card px-6 py-16 text-center ring-1 ring-line">
            <span className="grid size-16 place-items-center rounded-full bg-sand text-3xl text-forest">
              <PiShoppingBagOpen aria-hidden />
            </span>
            <h2 className="mt-5 text-display-md">Your cart is empty.</h2>
            <p className="mt-3 max-w-sm text-muted">Not sure where to start? Take the quiz and we&rsquo;ll match you with a brewer.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Button to="/shop" variant="primary">
                Shop all products
              </Button>
              <Button to="/brew-lab#quiz" variant="outline">
                Find your brewer
              </Button>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-14">
            <div>
              <p className="text-sm text-muted-2">{pluralize(count, "item")}</p>
              <ul className="mt-2 divide-y divide-line border-y border-line" aria-label="Items in your cart">
                <AnimatePresence initial={false}>
                  {lines.map((line) => (
                    <m.li
                      key={line.key}
                      layout={!reduce}
                      exit={{ opacity: 0, x: reduce ? 0 : 40, transition: { duration: 0.25 } }}
                      transition={{ duration: 0.35, ease: EASE }}
                    >
                      <CartLineItem line={line} onRemove={removeLineWithUndo} size="full" />
                    </m.li>
                  ))}
                </AnimatePresence>
              </ul>
              <Button to="/shop" variant="ghost" size="sm" className="-ml-5 mt-4">
                Continue shopping
              </Button>
            </div>

            <aside aria-labelledby="summary-title" className="rounded-card bg-card p-6 ring-1 ring-line lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
              <h2 id="summary-title" className="font-display text-display-sm">
                Order summary
              </h2>
              <FreeShippingProgress subtotal={subtotal} className="mt-5" />
              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted">Subtotal</dt>
                  <dd>{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">Standard shipping</dt>
                  <dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd>
                </div>
                <div className="flex justify-between border-t border-line pt-3 text-base font-medium">
                  <dt>Estimated total</dt>
                  <dd>{formatPrice(subtotal + shipping)}</dd>
                </div>
              </dl>
              <Button to="/checkout" variant="accent" size="lg" className="mt-6 w-full">
                Checkout
              </Button>
              <p className="mt-4 flex items-center gap-2 text-xs text-muted-2">
                <PiShieldCheck aria-hidden className="text-base text-forest" />
                Demo store: no payment is taken.
              </p>
            </aside>
          </div>
        )}

        {recommended.length > 0 && (
          <section aria-labelledby="recommended-title" className="mt-20 overflow-hidden">
            <h2 id="recommended-title" className="text-display-lg">
              You might <em>also like</em>
            </h2>
            <Rail label="Recommended products" className="mt-8">
              {recommended.map((product) => (
                <li key={product.id} className="w-[78%] shrink-0 snap-start xs:w-[62%] sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-4.5rem)/4)]">
                  <ProductCard product={product} sizes={CARD_SIZES} />
                </li>
              ))}
            </Rail>
          </section>
        )}
      </div>
    </>
  );
}
