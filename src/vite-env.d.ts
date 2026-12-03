/// <reference types="vite/client" />

/** `?responsive` image imports are expanded by vite-imagetools (see vite.config.ts). */
declare module "*?responsive" {
  const picture: import("./types/image").Picture;
  export default picture;
}

declare module "*&responsive" {
  const picture: import("./types/image").Picture;
  export default picture;
}
