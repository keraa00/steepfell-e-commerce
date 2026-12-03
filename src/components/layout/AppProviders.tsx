import type { ReactNode } from "react";
import { LazyMotion, MotionConfig } from "motion/react";
import { EASE } from "../../lib/motion";
import SmoothScroll from "./SmoothScroll";

const loadMotionFeatures = () => import("../../motion-features").then((mod) => mod.default);

export default function AppProviders({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.45, ease: EASE }}>
        <SmoothScroll>{children}</SmoothScroll>
      </MotionConfig>
    </LazyMotion>
  );
}
