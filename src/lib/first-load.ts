/**
 * True while rendering a page whose content is already on screen as static HTML:
 * during the build-time prerender, and during the client's first render on top
 * of it. In that window scroll reveals start visible and the fake data fetch
 * resolves synchronously, so nothing blinks out (or into a skeleton) and back.
 */
let staticTakeover = false;

export function setStaticTakeover(value: boolean): void {
  staticTakeover = value;
}

export function isStaticTakeover(): boolean {
  return staticTakeover;
}
