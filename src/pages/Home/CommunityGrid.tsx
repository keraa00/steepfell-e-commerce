import { useCallback, useState } from "react";
import { PiArrowUpRight, PiInstagramLogo } from "react-icons/pi";
import Lightbox from "../../components/overlay/Lightbox";
import Button from "../../components/ui/Button";
import Picture from "../../components/ui/Picture";
import Reveal, { RevealGroup, RevealItem } from "../../components/ui/Reveal";
import { contact } from "../../data/nav";
import { ugcPosts } from "../../data/ugc";
import { cn } from "../../lib/cn";

/** "Show us your best pour" photo grid; each tile opens the lightbox. */
export default function CommunityGrid() {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <section aria-labelledby="community-title" className="overflow-hidden bg-card py-20 lg:py-28">
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-clay-deep">#steepfell</p>
          <h2 id="community-title" className="mt-4 text-display-xl">
            Show us your <em>best pour.</em>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-muted">
            Making coffee better, one cup at a time. Share your best moments with us and we might feature you here.
          </p>
          <Button href={contact.instagramTag} target="_blank" rel="noreferrer" variant="outline" className="mt-8">
            <PiInstagramLogo aria-hidden className="text-base" />
            Share yours
            <span className="sr-only">(opens Instagram in a new tab)</span>
          </Button>
        </Reveal>

        <RevealGroup className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6 lg:gap-4" stagger={0.06}>
          {ugcPosts.map((post, i) => (
            <RevealItem key={post.id} className={cn(i % 2 === 1 && "lg:translate-y-8")}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Open photo: ${post.alt}`}
                className="group relative block aspect-square w-full overflow-hidden rounded-[14px] bg-sand"
              >
                <Picture
                  src={post.image}
                  alt=""
                  sizes="(min-width: 1024px) 16vw, (min-width: 768px) 31vw, 46vw"
                  className="block h-full"
                  imgClassName="h-full w-full object-cover transition-transform duration-700 ease-soft group-hover:scale-105"
                />
                <span className="absolute inset-0 grid place-items-center bg-ink/0 text-xl text-card opacity-0 transition-all duration-300 group-hover:bg-ink/30 group-hover:opacity-100">
                  <PiArrowUpRight aria-hidden />
                </span>
              </button>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>

      <Lightbox
        items={ugcPosts.map((p) => ({ id: p.id, image: p.image, alt: p.alt, caption: p.caption }))}
        index={open}
        onIndexChange={setOpen}
        onClose={close}
      />
    </section>
  );
}
