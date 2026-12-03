import type { CSSProperties } from "react";
import type { Picture as PictureData } from "../../types";

interface PictureProps {
  src: PictureData;
  alt: string;
  /** The `sizes` attribute; required so the browser picks the right width. */
  sizes: string;
  className?: string;
  imgClassName?: string;
  imgStyle?: CSSProperties;
  /** Above-the-fold image: eager, high fetch priority. Everything else lazy-loads. */
  priority?: boolean;
  draggable?: boolean;
}

const MODERN_FORMATS = ["avif", "webp"];

/** <picture> with AVIF/WebP sources, a JPG/PNG fallback and intrinsic width/height. */
export default function Picture({
  src,
  alt,
  sizes,
  className,
  imgClassName,
  imgStyle,
  priority = false,
  draggable,
}: PictureProps) {
  const fallbackFormat = Object.keys(src.sources).find((f) => !MODERN_FORMATS.includes(f));
  return (
    <picture className={className}>
      {MODERN_FORMATS.filter((f) => src.sources[f]).map((format) => (
        <source key={format} type={`image/${format}`} srcSet={src.sources[format]} sizes={sizes} />
      ))}
      <img
        src={src.img.src}
        srcSet={fallbackFormat ? src.sources[fallbackFormat] : undefined}
        sizes={sizes}
        width={src.img.w}
        height={src.img.h}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        fetchPriority={priority ? "high" : "auto"}
        draggable={draggable}
        className={imgClassName}
        style={imgStyle}
      />
    </picture>
  );
}
