import { PiStarFill } from "react-icons/pi";
import { cn } from "../../lib/cn";

const count = new Intl.NumberFormat("en-US");

interface RatingProps {
  rating: number;
  reviewCount?: number;
  className?: string;
}

/** Five stars filled to the rating, plus the review count. */
export default function Rating({ rating, reviewCount, className }: RatingProps) {
  const percent = Math.max(0, Math.min(100, (rating / 5) * 100));
  const label = `Rated ${rating.toFixed(1)} out of 5${reviewCount ? `, ${count.format(reviewCount)} reviews` : ""}`;

  return (
    <div className={cn("flex items-center gap-2 text-xs text-muted-2", className)}>
      <span role="img" aria-label={label} className="relative inline-flex text-sm leading-none">
        <span className="flex gap-0.5 text-line" aria-hidden>
          {Array.from({ length: 5 }, (_, i) => (
            <PiStarFill key={i} />
          ))}
        </span>
        <span className="absolute inset-0 flex gap-0.5 overflow-hidden text-clay" style={{ width: `${percent}%` }} aria-hidden>
          {Array.from({ length: 5 }, (_, i) => (
            <PiStarFill key={i} className="shrink-0" />
          ))}
        </span>
      </span>
      <span aria-hidden>
        {rating.toFixed(1)}
        {reviewCount ? ` (${count.format(reviewCount)})` : ""}
      </span>
    </div>
  );
}
