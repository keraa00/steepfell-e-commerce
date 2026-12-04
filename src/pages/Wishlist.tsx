import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { PiHeartStraight } from "react-icons/pi";
import ProductCard from "../components/product/ProductCard";
import Breadcrumbs from "../components/ui/Breadcrumbs";
import Button from "../components/ui/Button";
import Seo from "../components/ui/Seo";
import { productById } from "../data/products";
import { pluralize } from "../lib/format";
import { EASE } from "../lib/motion";
import { notify } from "../lib/toast";
import { useCart } from "../store/cart";
import { useUi } from "../store/ui";
import { useWishlist } from "../store/wishlist";

const CARD_SIZES = "(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 46vw";

export default function Wishlist() {
  const ids = useWishlist((s) => s.ids);
  const add = useCart((s) => s.add);
  const pulseCart = useUi((s) => s.pulseCart);
  const reduce = useReducedMotion();
  const items = ids.map((id) => productById.get(id)).filter((p) => p !== undefined);
  const inStock = items.filter((p) => p.inStock);

  const addAll = () => {
    for (const product of inStock) {
      add({ productId: product.id, finish: product.finishes[0].name, size: product.sizes?.[0]?.label });
    }
    pulseCart();
    notify.success(`Added ${pluralize(inStock.length, "item")} to your cart`);
  };

  return (
    <>
      <Seo title="Wishlist" description="Products you've saved for later." noindex />
      <div className="container-page pb-24 pt-6 lg:pt-10">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Wishlist" }]} />
        <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h1 className="text-display-xl">
              Saved for <em>later</em>
            </h1>
            <p className="mt-3 text-muted" role="status">
              {items.length === 0 ? "Nothing saved yet." : pluralize(items.length, "item")}
            </p>
          </div>
          {inStock.length > 0 && (
            <Button onClick={addAll} variant="accent">
              Add {inStock.length > 1 ? "all" : "it"} to cart
            </Button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="mt-10 flex flex-col items-center rounded-card bg-card px-6 py-16 text-center ring-1 ring-line">
            <span className="grid size-16 place-items-center rounded-full bg-sand text-3xl text-clay">
              <PiHeartStraight aria-hidden />
            </span>
            <h2 className="mt-5 text-display-md">Your wishlist is empty.</h2>
            <p className="mt-3 max-w-sm text-muted">Tap the heart on any product to keep it here for later.</p>
            <Button to="/shop" variant="primary" className="mt-8">
              Browse the shop
            </Button>
          </div>
        ) : (
          <>
            <h2 className="sr-only">Saved products</h2>
            <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-4 md:grid-cols-3 xl:grid-cols-4 xl:gap-x-6">
              <AnimatePresence mode="popLayout" initial={false}>
                {items.map((product) => (
                  <m.li
                    key={product.id}
                    layout={!reduce}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35, ease: EASE }}
                  >
                    <ProductCard product={product} sizes={CARD_SIZES} />
                  </m.li>
                ))}
              </AnimatePresence>
            </ul>
          </>
        )}
      </div>
    </>
  );
}
