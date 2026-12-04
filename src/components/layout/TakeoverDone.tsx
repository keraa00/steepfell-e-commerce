import { useEffect, type ReactNode } from "react";
import { setStaticTakeover } from "../../lib/first-load";

/** Ends the static-takeover window (see lib/first-load) once the first render has committed. */
export default function TakeoverDone({ children }: { children: ReactNode }) {
  useEffect(() => setStaticTakeover(false), []);
  return children;
}
