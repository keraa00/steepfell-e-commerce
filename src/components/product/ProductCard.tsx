import { memo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router";
import { AnimatePresence, m } from "motion/react";
import { PiHeartStraight, PiHeartStraightFill } from "react-icons/pi";
import { cn } from "../../lib/cn";
import { EASE } from "../../lib/motion";
import { finishHasPhoto, finishImages, getFinish, priceRange } from "../../lib/product";
import { notify } from "../../lib/toast";
import { useWishlist } from "../../store/wishlist";
import type { Product } from "../../types";
import Badge from "../ui/Badge";
import Picture from "../ui/Picture";
import Price from "../ui/Price";
import Rating from "../ui/Rating";
import Swatches from "../ui/Swatches";
import AddToCartButton from "./AddToCartButton";

interface ProductCardProps {
  product: Product;
  /** `sizes` attribute for the card image. */
  sizes: string;
  /** Finish to show first (e.g. the one matching an active color filter). */
  initialFinish?: string;
  /** Above-the-fold card: load its photo eagerly. */
  priority?: boolean;
  className?: string;
}

/**
 * Product card: finish swatches (swap the photo where one exists, tint the
 * backdrop otherwise), hover image, badge, rating, price, wishlist and quick add.
 */
function ProductCard({ product, sizes, initialFinish, priority = false, className }: ProductCardProps) {
  const [finish, setFinish] = useState(initialFinish ?? product.finishes[0].name);
  // The hover photo only loads once a mouse actually hovers (never on touch screens).
  const [hoverReady, setHoverReady] = useState(false);
  const imageRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const wished = useWishlist((s) => s.ids.includes(product.id));
  const toggleWish = useWishlist((s) => s.toggle);

  const photo = finishImages(product, finish)[0];
  const tintHex = getFinish(product, finish).hex;
  const tintAmount = finishHasPhoto(product, finish) ? 0 : 18;
  const [min, max] = priceRange(product);
  const href = `/product/${product.slug}`;

  const onWish = () => {
    const added = toggleWish(product.id);
    notify.message(added ? `Saved ${product.shortName} to your wishlist` : `Removed ${product.shortName} from your wishlist`, {
      action: added ? { label: "View", onClick: () => navigate("/wishlist") } : undefined,
    });
  };

  return (
    <article
      className={cn("group/card lift relative flex h-full flex-col rounded-card bg-card p-2.5 pb-5", className)}
      onPointerEnter={(event) => event.pointerType === "mouse" && setHoverReady(true)}
    >
      <div
        ref={imageRef}
        className="relative aspect-[4/5] overflow-hidden rounded-[14px] transition-[background-color] duration-500 ease-soft"
        style={{ backgroundColor: `color-mix(in oklab, ${tintHex} ${tintAmount}%, var(--color-sand))` }}
      >
        <div className="absolute inset-0">
          <AnimatePresence initial={false}>
            <m.div
              key={photo.img.src}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1, transition: { duration: 0.5, ease: EASE } }}
              exit={{ opacity: 0, transition: { duration: 0.3 } }}
            >
              <Picture
                src={photo}
                alt=""
                sizes={sizes}
                priority={priority}
                draggable={false}
                className="block h-full"
                imgClassName="h-full w-full object-contain p-5 mix-blend-darken"
              />
            </m.div>
          </AnimatePresence>
          {product.hoverImage && hoverReady && (
            <Picture
              src={product.hoverImage}
              alt=""
              sizes={sizes}
              draggable={false}
              className="absolute inset-0 block opacity-0 transition-opacity duration-500 ease-soft group-hover/card:opacity-100"
              imgClassName="h-full w-full object-cover"
            />
          )}
        </div>

        <div className="pointer-events-none absolute left-3 top-3 flex flex-col items-start gap-1.5">
          {!product.inStock && <Badge tone="outline">Sold out</Badge>}
          {product.badge && product.inStock && <Badge tone={product.badge.tone}>{product.badge.label}</Badge>}
        </div>

        <button
          type="button"
          onClick={onWish}
          aria-pressed={wished}
          aria-label={wished ? `Remove ${product.shortName} from wishlist` : `Save ${product.shortName} to wishlist`}
          className="absolute right-2 top-2 z-10 grid size-11 place-items-center rounded-full text-xl text-ink transition-colors hover:text-clay-deep"
        >
          <span className="grid size-9 place-items-center rounded-full bg-card/85 backdrop-blur">
            {wished ? <PiHeartStraightFill aria-hidden className="text-clay" /> : <PiHeartStraight aria-hidden />}
          </span>
        </button>

        <div className="absolute bottom-3 right-3 z-10 transition-[opacity,transform] duration-400 ease-soft [@media(hover:hover)]:translate-y-2 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/card:translate-y-0 [@media(hover:hover)]:group-hover/card:opacity-100 [@media(hover:hover)]:group-focus-within/card:translate-y-0 [@media(hover:hover)]:group-focus-within/card:opacity-100">
          <AddToCartButton product={product} finish={finish} imageRef={imageRef} variant="quick" />
        </div>
      </div>

      <div className="mt-4 flex flex-1 flex-col gap-2 px-2">
        <Rating rating={product.rating} reviewCount={product.reviewCount} />
        <h3 className="font-sans text-base font-medium leading-snug">
          {/* Stretched link: the whole card opens the product; controls sit above it with z-10. */}
          <Link to={href} draggable={false} className="underline-offset-4 after:absolute after:inset-0 after:rounded-card after:content-[''] hover:underline">
            {product.shortName}
          </Link>
        </h3>
        <Price price={min} max={max} compareAt={product.compareAt} />
        {product.finishes.length > 1 && (
          <div className="relative z-10 mt-auto flex flex-wrap items-center gap-x-2 self-start pt-1">
            <Swatches finishes={product.finishes} value={finish} onChange={setFinish} label={`Finish for ${product.shortName}`} />
            <span className="text-xs text-muted-2" aria-live="polite">
              {finish}
            </span>
          </div>
        )}
      </div>
    </article>
  );
}

export default memo(ProductCard);
