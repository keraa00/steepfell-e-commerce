import { useRef } from "react";
import { m, useReducedMotion, useScroll, useTransform } from "motion/react";
import heroArch from "../../assets/hero.jpeg?aspect=4:5&responsive";
import Button from "../../components/ui/Button";
import Picture from "../../components/ui/Picture";
import { HERO_SIZES } from "../../data/critical";

const facts = [
  { term: "Grit-free", detail: "Double micro-filter" },
  { term: "Free shipping", detail: "On orders $49+" },
  { term: "30 days", detail: "To love it" },
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 56]);

  return (
    <section ref={ref} aria-labelledby="hero-title" className="relative overflow-hidden pt-[var(--header-h)]">
      <div className="container-page grid items-center gap-12 pb-16 pt-8 md:pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pb-24">
        <div className="max-w-2xl">
          <p className="eyebrow text-clay-deep">Coffee gear for the long way round</p>
          <h1 id="hero-title" className="mt-5 text-display-2xl">
            Brew <em>anywhere.</em>
            <br />
            Be anywhere.
          </h1>
          <p className="mt-6 max-w-lg text-lead text-muted">
            Whether you&rsquo;re exploring the mountains, working from a café or relaxing at home, our grit-free presses are made
            to move with you.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/shop" variant="accent" size="lg">
              Shop the presses
            </Button>
            <Button to="/brew-lab#quiz" variant="outline" size="lg">
              Find your brewer
            </Button>
          </div>
          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6">
            {facts.map((fact) => (
              <div key={fact.term}>
                <dt className="font-display text-display-sm">{fact.term}</dt>
                <dd className="mt-1 text-xs text-muted-2">{fact.detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-[34rem]">
          <div className="arch relative aspect-[4/5] bg-sand">
            <m.div className="absolute inset-0" style={{ y, scale: reduce ? 1 : 1.16 }}>
              <Picture
                src={heroArch}
                alt="Camper pouring fresh French press coffee into a mug by the water"
                sizes={HERO_SIZES}
                priority
                className="block h-full"
                imgClassName="h-full w-full object-cover"
              />
            </m.div>
          </div>
          <p className="label absolute -bottom-5 left-4 rounded-full bg-card px-5 py-3 text-forest shadow-[var(--shadow-soft)] sm:left-[-1rem]">
            Made for the trail, the café &amp; home
          </p>
        </div>
      </div>
    </section>
  );
}
