import { cn } from "../../lib/cn";

export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cn("animate-pulse rounded-xl bg-sand", className)} />;
}

/** Placeholder shaped like a ProductCard. */
export function ProductCardSkeleton() {
  return (
    <div aria-hidden className="flex flex-col rounded-card bg-card p-2.5 pb-5">
      <Skeleton className="aspect-[4/5] rounded-[14px]" />
      <div className="mt-4 space-y-3 px-2">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-16" />
        <div className="flex gap-2 pt-2">
          <Skeleton className="size-5 rounded-full" />
          <Skeleton className="size-5 rounded-full" />
          <Skeleton className="size-5 rounded-full" />
        </div>
      </div>
    </div>
  );
}
