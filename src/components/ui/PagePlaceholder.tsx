import type { ReactNode } from "react";
import Button from "./Button";

interface PagePlaceholderProps {
  eyebrow: string;
  title: ReactNode;
  intro: string;
  phase: number;
  children?: ReactNode;
}

/** Temporary page body used while a route is waiting for its build phase. */
export default function PagePlaceholder({ eyebrow, title, intro, phase, children }: PagePlaceholderProps) {
  return (
    <section className="container-page flex min-h-[70dvh] flex-col items-start justify-center gap-6 py-24">
      <p className="eyebrow text-clay-deep">{eyebrow}</p>
      <h1 className="max-w-4xl text-display-xl">{title}</h1>
      <p className="max-w-xl text-lead text-muted">{intro}</p>
      {children}
      <p className="label mt-4 rounded-full border border-line px-4 py-2 text-muted-2">Full page arrives in phase {phase}</p>
      <Button to="/" variant="ghost" size="sm" className="-ml-5">
        Back to home
      </Button>
    </section>
  );
}
