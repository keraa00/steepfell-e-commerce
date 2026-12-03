import { formatPrice } from "../../lib/format";
import { cn } from "../../lib/cn";

interface PriceProps {
  price: number;
  compareAt?: number;
  /** Upper end of a price range (e.g. different sizes). */
  max?: number;
  className?: string;
}

export default function Price({ price, compareAt, max, className }: PriceProps) {
  if (max && max > price) {
    return (
      <p className={cn("text-sm", className)}>
        {formatPrice(price)} <span aria-hidden>–</span>
        <span className="sr-only">to</span> {formatPrice(max)}
      </p>
    );
  }
  const onSale = compareAt !== undefined && compareAt > price;
  return (
    <p className={cn("flex items-baseline gap-2 text-sm", className)}>
      {onSale && <span className="sr-only">Sale price</span>}
      <span className={cn(onSale && "font-medium text-clay-deep")}>{formatPrice(price)}</span>
      {onSale && (
        <>
          <span className="sr-only">, regular price</span>
          <s className="text-muted-2">{formatPrice(compareAt)}</s>
        </>
      )}
    </p>
  );
}
