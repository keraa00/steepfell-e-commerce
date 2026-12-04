import { finishHasPhoto, finishImages, getFinish } from "../../lib/product";
import { cn } from "../../lib/cn";
import type { Product } from "../../types";
import Picture from "../ui/Picture";

/** Small product photo on the finish-tinted sand well, as used in cart lines and summaries. */
export default function CartThumb({ product, finish, className }: { product: Product; finish: string; className?: string }) {
  const tint = finishHasPhoto(product, finish) ? 0 : 18;
  return (
    <div
      className={cn("shrink-0 overflow-hidden rounded-xl", className)}
      style={{ backgroundColor: `color-mix(in oklab, ${getFinish(product, finish).hex} ${tint}%, var(--color-sand))` }}
    >
      <Picture
        src={finishImages(product, finish)[0]}
        alt=""
        sizes="96px"
        className="block h-full"
        imgClassName="h-full w-full object-contain p-1.5 mix-blend-darken"
      />
    </div>
  );
}
