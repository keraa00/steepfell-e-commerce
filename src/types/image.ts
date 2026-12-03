/** Shape returned by vite-imagetools with `as=picture`. */
export interface Picture {
  /** Format (avif, webp, jpg, png) to srcset string. */
  sources: Record<string, string>;
  img: {
    src: string;
    w: number;
    h: number;
  };
}
