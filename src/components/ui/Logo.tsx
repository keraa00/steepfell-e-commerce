import { cn } from "../../lib/cn";

/** The Steepfell mark: an arch (the site's signature shape) framing a ridge line. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 28"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M3 26.5V12a9 9 0 0 1 18 0v14.5" />
      <path d="M6.5 22.5l4-5.5 2.75 3.25 1.75-2 2.5 4.25" />
      <path d="M3 26.5h18" />
    </svg>
  );
}

/**
 * Steepfell wordmark: mark + "Steep*fell*" set in Fraunces. Sized with font-size
 * classes and colored with `currentColor`.
 */
export default function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-[0.35em] font-display leading-none tracking-[-0.015em]", className)} aria-hidden="true">
      <LogoMark className="h-[1.05em] w-auto -translate-y-[0.04em]" />
      <span>
        Steep<em className="italic">fell</em>
      </span>
    </span>
  );
}
