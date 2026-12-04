import { useEffect, useRef, useState } from "react";
import { animate, useMotionValue, useMotionValueEvent, useReducedMotion } from "motion/react";
import { cn } from "../../lib/cn";
import { EASE } from "../../lib/motion";

/**
 * Number that tweens to each new value. React renders the first value only;
 * after that motion writes the text directly so there's no flash of the end value.
 */
export default function AnimatedNumber({ value, decimals = 0, className }: { value: number; decimals?: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const motionValue = useMotionValue(value);
  const decimalsRef = useRef(decimals);
  const [initial] = useState(() => value.toFixed(decimals));

  useEffect(() => {
    decimalsRef.current = decimals;
    const controls = animate(motionValue, value, { duration: reduce ? 0 : 0.55, ease: EASE });
    return () => controls.stop();
  }, [value, decimals, motionValue, reduce]);

  useMotionValueEvent(motionValue, "change", (latest) => {
    if (ref.current) ref.current.textContent = latest.toFixed(decimalsRef.current);
  });

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {initial}
    </span>
  );
}
