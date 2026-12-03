/** Shown only on the very first load while the initial route chunk downloads. */
export default function RouteFallback() {
  return <div className="min-h-dvh bg-cream" aria-busy="true" />;
}
