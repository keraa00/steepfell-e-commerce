import type { BadgeTone } from "../../types";
import { cn } from "../../lib/cn";

const tones: Record<BadgeTone | "outline", string> = {
  clay: "bg-clay text-card",
  forest: "bg-forest text-card",
  ink: "bg-ink text-card",
  outline: "bg-card text-ink ring-1 ring-line",
};

export default function Badge({ tone, children, className }: { tone: BadgeTone | "outline"; children: string; className?: string }) {
  return (
    <span className={cn("label inline-flex h-6 items-center rounded-full px-2.5 text-[0.625rem]", tones[tone], className)}>{children}</span>
  );
}
