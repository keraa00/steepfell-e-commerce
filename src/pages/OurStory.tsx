import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, m, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { PiLeaf, PiMountains, PiShieldCheck } from "react-icons/pi";
import viewWide from "../assets/view.png?responsive";
import Button from "../components/ui/Button";
import Picture from "../components/ui/Picture";
import Reveal, { RevealGroup, RevealItem } from "../components/ui/Reveal";
import Seo from "../components/ui/Seo";
import { images } from "../data/images";
import { EASE } from "../lib/motion";
import type { Picture as PictureData } from "../types";

interface Chapter {
  id: string;
  eyebrow: string;
  title: ReactNode;
  body: string[];
  image: PictureData;
  alt: string;
}

/** Steepfell is a fictional brand; this is its (fictional) story. */
const chapters: Chapter[] = [
  {
    id: "grit",
    eyebrow: "Chapter one",
    title: (
      <>
        It started with <em>grit.</em>
      </>
    ),
    body: [
      "Every French press we owned left the same thing at the bottom of the cup: a bitter, muddy last sip. We loved the body of pressed coffee. We didn't love chewing it.",
      "So we built a filter that seals the grounds away when you plunge. No silt, no over-extraction, no sludge. Just the cup you were hoping for.",
    ],
    image: images.pressPour,
    alt: "Coffee being poured from a stainless press into a white cup",
  },
  {
    id: "trail",
    eyebrow: "Chapter two",
    title: (
      <>
        Built for the <em>long way round.</em>
      </>
    ),
    body: [
      "Our first prototypes lived in backpacks. They got dropped on granite, packed in snow and brewed at trailheads before sunrise.",
      "What survived became the Ultralight Trail Press: light enough to forget it's there, tough enough to come home with you.",
    ],
    image: images.tentMorning,
    alt: "Hiker drinking coffee outside a tent with mountains behind",
  },
  {
    id: "cafe",
    eyebrow: "Chapter three",
    title: (
      <>
        A better cup, <em>anywhere.</em>
      </>
    ),
    body: [
      "Life isn't all trailheads. It's commutes, desks and the corner table at your favorite café.",
      "The Commuter Press keeps coffee hot for hours and fits a cup holder, so a good cup comes with you wherever the day goes.",
    ],
    image: images.commuterTote,
    alt: "Black Commuter Press tucked into a canvas tote next to a notebook",
  },
  {
    id: "home",
    eyebrow: "Chapter four",
    title: (
      <>
        And slow mornings <em>at home.</em>
      </>
    ),
    body: [
      "Some days, the best part is not going anywhere at all. A kettle, a scale and ten quiet minutes.",
      "That's what the Summit Press and the Meadow Pour Over are for: rituals worth repeating, built to last for years.",
    ],
    image: images.kitchenPourOver,
    alt: "Person pouring water from a kettle into a pour over brewer in a sunny kitchen",
  },
];

const values = [
  { icon: PiShieldCheck, title: "Grit-free, always", body: "Every press we make uses a micro-filter that keeps grounds out of your cup." },
  { icon: PiMountains, title: "Made to be used", body: "Stainless steel, honest materials and designs tested far from the kitchen counter." },
  { icon: PiLeaf, title: "Built to last", body: "Replaceable filters and parts, so your press stays in service for years." },
];

function ChapterText({ chapter, index, onActive }: { chapter: Chapter; index: number; onActive: (index: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.6 });

  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  return (
    <div ref={ref} className="flex min-h-[70vh] flex-col justify-center py-12 lg:min-h-[85vh]">
      {/* On small screens the image sits with its chapter instead of pinning */}
      <div className="mb-8 aspect-[4/3] overflow-hidden rounded-card bg-sand lg:hidden">
        <Picture src={chapter.image} alt={chapter.alt} sizes="calc(100vw - 2rem)" className="block h-full" imgClassName="h-full w-full object-cover" />
      </div>
      <Reveal>
        <p className="eyebrow text-clay-deep">{chapter.eyebrow}</p>
        <h2 className="mt-4 text-display-lg">{chapter.title}</h2>
        {chapter.body.map((paragraph) => (
          <p key={paragraph} className="mt-5 max-w-lg text-lead text-muted">
            {paragraph}
          </p>
        ))}
      </Reveal>
    </div>
  );
}

export default function OurStory() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-40, 40]);
  const chapter = chapters[active];

  return (
    <>
      <Seo title="Our story" description="Why Steepfell makes grit-free coffee gear for real life: on the trail, at the café and at home." />

      <section className="container-page pb-16 pt-10 lg:pb-24 lg:pt-16">
        <p className="eyebrow text-clay-deep">Our story</p>
        <h1 className="mt-4 max-w-5xl text-display-2xl">
          Coffee made for your life <em>on the go.</em>
        </h1>
        <p className="mt-6 max-w-xl text-lead text-muted">
          We understand coffee is a big part of a busy, active life. So we make gear that brings a great cup wherever you&rsquo;re
          headed, without the grit.
        </p>
        <div ref={heroRef} className="relative mt-12 aspect-[4/3] overflow-hidden rounded-card bg-sand sm:aspect-[16/9] lg:mt-16">
          <m.div className="absolute inset-0" style={{ y, scale: reduce ? 1 : 1.12 }}>
            <Picture
              src={viewWide}
              alt="Hiker in a yellow jacket resting on a granite ledge above a deep mountain valley"
              sizes="(min-width: 1440px) 1344px, calc(100vw - 2rem)"
              priority
              className="block h-full"
              imgClassName="h-full w-full object-cover object-[50%_70%]"
            />
          </m.div>
        </div>
      </section>

      {/* Pinned image on large screens; chapters scroll past it */}
      <section aria-label="How Steepfell began" className="container-page grid gap-x-16 lg:grid-cols-2">
        <div className="hidden lg:block">
          <div className="sticky top-[var(--header-h)] flex h-[calc(100dvh-var(--header-h))] items-center py-10">
            <div className="arch relative aspect-[4/5] w-full max-h-full bg-sand">
              <AnimatePresence initial={false}>
                <m.div
                  key={chapter.id}
                  className="absolute inset-0"
                  initial={{ opacity: 0, scale: reduce ? 1 : 1.05 }}
                  animate={{ opacity: 1, scale: 1, transition: { duration: 0.8, ease: EASE } }}
                  exit={{ opacity: 0, transition: { duration: 0.5 } }}
                >
                  <Picture src={chapter.image} alt={chapter.alt} sizes="45vw" className="block h-full" imgClassName="h-full w-full object-cover" />
                </m.div>
              </AnimatePresence>
              <p className="label absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-card/90 px-4 py-2 text-[0.625rem] backdrop-blur" aria-hidden>
                {active + 1} / {chapters.length}
              </p>
            </div>
          </div>
        </div>
        <div>
          {chapters.map((c, i) => (
            <ChapterText key={c.id} chapter={c} index={i} onActive={setActive} />
          ))}
        </div>
      </section>

      <section aria-labelledby="values-title" className="on-dark mt-16 bg-forest py-20 text-tan-light lg:py-28">
        <div className="container-page">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-tan">What we believe</p>
            <h2 id="values-title" className="mt-4 text-display-xl text-card">
              Gear that earns its place <em>in your pack.</em>
            </h2>
          </Reveal>
          <RevealGroup className="mt-12 grid gap-6 md:grid-cols-3">
            {values.map(({ icon: Icon, title, body }) => (
              <RevealItem key={title} className="rounded-card bg-forest-deep p-6 md:p-8">
                <span className="grid size-12 place-items-center rounded-full bg-forest text-2xl text-tan">
                  <Icon aria-hidden />
                </span>
                <h3 className="mt-6 text-display-sm text-card">{title}</h3>
                <p className="mt-3 text-sm">{body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="container-page py-20 text-center lg:py-28">
        <Reveal className="mx-auto max-w-2xl">
          <h2 className="text-display-xl">
            Find the press that <em>fits your days.</em>
          </h2>
          <p className="mx-auto mt-4 max-w-md text-muted">Five quick questions, one honest recommendation.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button to="/brew-lab#quiz" variant="accent" size="lg">
              Take the quiz
            </Button>
            <Button to="/shop" variant="outline" size="lg">
              Shop all products
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
