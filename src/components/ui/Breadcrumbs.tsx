import { Fragment } from "react";
import { Link } from "react-router";
import { PiCaretRight } from "react-icons/pi";
import { cn } from "../../lib/cn";

export interface Crumb {
  label: string;
  to?: string;
}

/** Breadcrumb trail; the last crumb is the current page. */
export default function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={cn("text-sm text-muted-2", className)}>
      <ol className="flex flex-wrap items-center gap-x-1">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <Fragment key={`${item.label}-${index}`}>
              <li>
                {item.to && !last ? (
                  <Link to={item.to} className="inline-flex min-h-11 min-w-11 items-center justify-center underline-offset-4 hover:text-ink hover:underline">
                    {item.label}
                  </Link>
                ) : (
                  <span aria-current={last ? "page" : undefined} className="inline-flex min-h-11 items-center text-ink">
                    {item.label}
                  </span>
                )}
              </li>
              {!last && (
                <li aria-hidden className="text-line">
                  <PiCaretRight />
                </li>
              )}
            </Fragment>
          );
        })}
      </ol>
    </nav>
  );
}
