import { useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode, type RefObject } from "react";
import { useReducedMotion } from "motion/react";
import { PiArrowLeft, PiArrowRight } from "react-icons/pi";
import { cn } from "../../lib/cn";
import { finishHasPhoto, finishImages, getFinish } from "../../lib/product";
import type { Product } from "../../types";
import IconButton from "../ui/IconButton";
import Picture from "../ui/Picture";

interface ProductGalleryProps {
  product: Product;
  finish: string;
  /** Updated to the visible slide so add-to-cart can fly the right photo. */
  activeSlideRef: RefObject<HTMLElement | null>;
}

const MAIN_SIZES = "(min-width: 1024px) 50vw, 100vw";

/** One slide with hover zoom that follows the pointer (mouse only, transform only). */
function ZoomSlide({ children, packshot }: { children: ReactNode; packshot: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [zoom, setZoom] = useState(false);

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--zx", `${((event.clientX - rect.left) / rect.width) * 100}%`);
    ref.current.style.setProperty("--zy", `${((event.clientY - rect.top) / rect.height) * 100}%`);
  };

  return (
    <div
      ref={ref}
      onPointerEnter={(event) => event.pointerType === "mouse" && setZoom(true)}
      onPointerLeave={() => setZoom(false)}
      onPointerMove={onMove}
      className={cn("h-full overflow-hidden", zoom ? "cursor-zoom-out" : "cursor-zoom-in")}
    >
      <div
        className={cn(
          "h-full transition-transform duration-300 ease-soft [transform-origin:var(--zx,50%)_var(--zy,50%)]",
          zoom && (packshot ? "scale-[1.9]" : "scale-[1.6]"),
        )}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Product gallery: finish photos first, then lifestyle shots. Swipe on touch
 * (scroll-snap), thumbnails + arrows on desktop, zoom on hover.
 */
export default function ProductGallery({ product, finish, activeSlideRef }: ProductGalleryProps) {
  const finishPhotos = finishImages(product, finish);
  const images = [...finishPhotos, ...product.lifestyle];
  const hasOwnPhoto = finishHasPhoto(product, finish);
  const tint = getFinish(product, finish).hex;
  const scroller = useRef<HTMLDivElement>(null);
  const slides = useRef<(HTMLDivElement | null)[]>([]);
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    activeSlideRef.current = slides.current[index] ?? null;
  }, [index, activeSlideRef]);

  const goTo = useCallback(
    (next: number) => {
      const el = scroller.current;
      if (!el) return;
      const clamped = Math.max(0, Math.min(images.length - 1, next));
      el.scrollTo({ left: clamped * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
      setIndex(clamped);
    },
    [images.length, reduce],
  );

  const onScroll = () => {
    const el = scroller.current;
    if (!el) return;
    const next = Math.round(el.scrollLeft / el.clientWidth);
    if (next !== index) setIndex(next);
  };

  return (
    <div className="flex flex-col gap-3 lg:flex-row-reverse lg:gap-4">
      <div className="relative min-w-0 flex-1">
        <div
          ref={scroller}
          onScroll={onScroll}
          className="scrollbar-none flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-card"
          aria-roledescription="carousel"
          aria-label={`${product.shortName} photos`}
        >
          {images.map((image, i) => {
            const packshot = i < finishPhotos.length;
            return (
              <div
                key={`${image.img.src}-${i}`}
                ref={(el) => {
                  slides.current[i] = el;
                }}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${images.length}`}
                className="aspect-[4/5] w-full shrink-0 snap-center transition-[background-color] duration-500"
                style={{
                  backgroundColor: packshot ? `color-mix(in oklab, ${tint} ${hasOwnPhoto ? 0 : 18}%, var(--color-sand))` : "var(--color-sand)",
                }}
              >
                <ZoomSlide packshot={packshot}>
                  <Picture
                    src={image}
                    alt={
                      packshot
                        ? `${product.shortName} in ${hasOwnPhoto ? finish : getFinish(product).name}`
                        : `${product.shortName} in use`
                    }
                    sizes={MAIN_SIZES}
                    priority={i === 0}
                    draggable={false}
                    className="block h-full"
                    imgClassName={cn("h-full w-full", packshot ? "object-contain p-8 mix-blend-darken sm:p-12" : "object-cover")}
                  />
                </ZoomSlide>
              </div>
            );
          })}
        </div>

        {images.length > 1 && (
          <>
            <div className="pointer-events-none absolute inset-x-3 top-1/2 hidden -translate-y-1/2 justify-between lg:flex">
              <IconButton
                label="Previous photo"
                onClick={() => goTo(index - 1)}
                disabled={index === 0}
                className="pointer-events-auto bg-card/90 shadow-[var(--shadow-soft)] disabled:opacity-0"
              >
                <PiArrowLeft aria-hidden />
              </IconButton>
              <IconButton
                label="Next photo"
                onClick={() => goTo(index + 1)}
                disabled={index === images.length - 1}
                className="pointer-events-auto bg-card/90 shadow-[var(--shadow-soft)] disabled:opacity-0"
              >
                <PiArrowRight aria-hidden />
              </IconButton>
            </div>
            <div className="absolute inset-x-0 bottom-4 flex justify-center gap-1.5 lg:hidden" aria-hidden>
              {images.map((image, i) => (
                <span
                  key={`${image.img.src}-dot-${i}`}
                  className={cn("h-1.5 rounded-full transition-all duration-300", i === index ? "w-5 bg-ink" : "w-1.5 bg-ink/30")}
                />
              ))}
            </div>
          </>
        )}

        {!hasOwnPhoto && (
          <p className="mt-3 text-xs text-muted-2">
            Photo shows {getFinish(product).name}. The {finish} finish is tinted as a preview.
          </p>
        )}
      </div>

      {images.length > 1 && (
        <ul className="scrollbar-none flex gap-2 overflow-x-auto lg:w-20 lg:flex-col lg:overflow-visible" aria-label="Choose a photo">
          {images.map((image, i) => (
            <li key={`${image.img.src}-thumb-${i}`} className="shrink-0">
              <button
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show photo ${i + 1} of ${images.length}`}
                aria-current={i === index ? "true" : undefined}
                className={cn(
                  "block size-16 overflow-hidden rounded-xl bg-sand ring-offset-2 ring-offset-cream transition-shadow lg:size-20",
                  i === index ? "ring-2 ring-ink" : "ring-1 ring-line hover:ring-ink/50",
                )}
              >
                <Picture
                  src={image}
                  alt=""
                  sizes="80px"
                  className="block h-full"
                  imgClassName={cn("h-full w-full", i < finishPhotos.length ? "object-contain p-1.5 mix-blend-darken" : "object-cover")}
                />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
