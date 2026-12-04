import { useState, type ReactNode } from "react";
import { m, useReducedMotion, type Variants } from "motion/react";
import { isStaticTakeover } from "../../lib/first-load";
import { EASE } from "../../lib/motion";

const VIEWPORT = { once: true, margin: "0px 0px -10% 0px" } as const;

function itemVariants(reduce: boolean, delay = 0): Variants {
  return {
    hidden: { opacity: 0, y: reduce ? 0 : 28 },
    show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE, delay } },
  };
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/** Fades a block up the first time it scrolls into view. */
export default function Reveal({ children, className, delay }: RevealProps) {
  const reduce = useReducedMotion() ?? false;
  const [instant] = useState(isStaticTakeover);
  return (
    <m.div className={className} variants={itemVariants(reduce, delay)} initial={instant ? false : "hidden"} whileInView="show" viewport={VIEWPORT}>
      {children}
    </m.div>
  );
}

/** Staggers its <RevealItem> children as the group scrolls into view. */
export function RevealGroup({ children, className, stagger = 0.08 }: RevealProps & { stagger?: number }) {
  const [instant] = useState(isStaticTakeover);
  return (
    <m.div
      className={className}
      initial={instant ? false : "hidden"}
      whileInView="show"
      viewport={VIEWPORT}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </m.div>
  );
}

export function RevealItem({ children, className }: Omit<RevealProps, "delay">) {
  const reduce = useReducedMotion() ?? false;
  return (
    <m.div className={className} variants={itemVariants(reduce)}>
      {children}
    </m.div>
  );
}
