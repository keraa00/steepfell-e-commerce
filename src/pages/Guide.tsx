import { useState } from "react";
import { Link, useParams } from "react-router";
import { m } from "motion/react";
import { PiArrowRight, PiCheck, PiClock, PiCoffee, PiTimer } from "react-icons/pi";
import BrewTimer from "../components/brew/BrewTimer";
import Breadcrumbs from "../components/ui/Breadcrumbs";
import Picture from "../components/ui/Picture";
import Seo from "../components/ui/Seo";
import { guideBySlug, guides } from "../data/guides";
import { productById } from "../data/products";
import { METHODS, calculate } from "../lib/brew";
import { cn } from "../lib/cn";
import { formatClock, formatPrice } from "../lib/format";
import { EASE } from "../lib/motion";
import { finishImages, priceRange } from "../lib/product";
import type { BrewPhase, Guide as GuideData } from "../types";
import NotFound from "./NotFound";

export default function Guide() {
  const { slug = "" } = useParams();
  const guide = guideBySlug.get(slug);
  if (!guide) return <NotFound />;
  return <GuideView key={guide.slug} guide={guide} />;
}

function GuideView({ guide }: { guide: GuideData }) {
  const [done, setDone] = useState<boolean[]>(() => guide.steps.map(() => false));
  const completed = done.filter(Boolean).length;
  const current = done.findIndex((d) => !d);
  const phases: BrewPhase[] = guide.steps
    .map((step, i) => ({ step, i }))
    .filter(({ step }) => step.seconds)
    .map(({ step, i }) => ({ id: `step-${i}`, label: step.title, seconds: step.seconds!, instruction: step.body }));
  const recipe = calculate(guide.method, 2, "balanced");
  const others = guides.filter((g) => g.slug !== guide.slug).slice(0, 3);
  const gear = guide.products.map((id) => productById.get(id)).filter((p) => p !== undefined);

  const toggle = (index: number) => setDone((prev) => prev.map((d, i) => (i === index ? !d : d)));

  return (
    <>
      <Seo title={guide.title} description={guide.summary} />
      <article className="pb-24">
        <div className="container-page pt-6 lg:pt-10">
          <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Guides", to: "/guides" }, { label: guide.title }]} />
          <header className="mt-4 grid items-end gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
            <div>
              <p className="eyebrow text-clay-deep">{METHODS[guide.method].label} guide</p>
              <h1 className="mt-3 text-display-xl">{guide.title}</h1>
              <p className="mt-4 max-w-xl text-lead text-muted">{guide.summary}</p>
              <dl className="mt-8 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6 text-sm">
                <div>
                  <dt className="label flex items-center gap-1.5 text-muted-2">
                    <PiClock aria-hidden /> Time
                  </dt>
                  <dd className="mt-1 font-display text-display-sm">{guide.totalTime}</dd>
                </div>
                <div>
                  <dt className="label flex items-center gap-1.5 text-muted-2">
                    <PiCoffee aria-hidden /> Makes
                  </dt>
                  <dd className="mt-1 text-sm">{guide.yieldText}</dd>
                </div>
                <div>
                  <dt className="label text-muted-2">Level</dt>
                  <dd className="mt-1 font-display text-display-sm">{guide.difficulty}</dd>
                </div>
              </dl>
            </div>
            <div className="arch aspect-[4/5] bg-sand sm:aspect-[5/4] lg:aspect-[4/5]">
              <Picture src={guide.image} alt={guide.imageAlt} sizes="(min-width: 1024px) 42vw, calc(100vw - 2rem)" priority className="block h-full" imgClassName="h-full w-full object-cover" />
            </div>
          </header>
        </div>

        <div className="container-page mt-16 grid items-start gap-12 lg:mt-24 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-16">
          <section aria-labelledby="steps-title">
            {/* Progress indicator: sticks under the header while you work through the steps */}
            <div className="sticky top-[calc(var(--header-h)+0.5rem)] z-10 -mx-2 rounded-2xl bg-cream/95 px-2 py-3 backdrop-blur">
              <div className="flex items-center justify-between gap-4">
                <h2 id="steps-title" className="font-display text-display-sm">
                  Steps
                </h2>
                <p className="text-sm text-muted-2" aria-live="polite">
                  {completed === guide.steps.length ? "All done. Enjoy!" : `${completed} of ${guide.steps.length} done`}
                </p>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-track" aria-hidden>
                <m.div
                  className="h-full origin-left rounded-full bg-clay"
                  initial={false}
                  animate={{ scaleX: completed / guide.steps.length }}
                  transition={{ duration: 0.5, ease: EASE }}
                />
              </div>
            </div>

            <ol className="mt-6 space-y-4">
              {guide.steps.map((step, i) => {
                const isDone = done[i];
                const isCurrent = i === current;
                return (
                  <li
                    key={step.title}
                    aria-current={isCurrent ? "step" : undefined}
                    className={cn(
                      "flex gap-5 rounded-card p-5 ring-1 transition-colors duration-300 md:p-6",
                      isCurrent ? "bg-card ring-ink" : isDone ? "bg-sand/50 ring-line" : "bg-card ring-line",
                    )}
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "grid size-10 shrink-0 place-items-center rounded-full font-display text-lg transition-colors",
                        isDone ? "bg-forest text-card" : isCurrent ? "bg-ink text-card" : "bg-sand text-muted",
                      )}
                    >
                      {isDone ? <PiCheck /> : i + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className={cn("font-sans text-lg font-medium", isDone && "text-muted")}>
                        <span className="sr-only">Step {i + 1}: </span>
                        {step.title}
                        {step.seconds ? (
                          <span className="ml-2 inline-flex items-center gap-1 align-middle text-sm font-normal text-muted-2">
                            <PiTimer aria-hidden /> {formatClock(step.seconds)}
                          </span>
                        ) : null}
                      </h3>
                      <p className={cn("mt-2", isDone ? "text-muted-2" : "text-muted")}>{step.body}</p>
                      <button
                        type="button"
                        onClick={() => toggle(i)}
                        aria-pressed={isDone}
                        className={cn(
                          "label mt-4 inline-flex min-h-11 items-center gap-2 rounded-full px-4 ring-1 transition-colors",
                          isDone ? "text-forest ring-forest/40 hover:bg-sand" : "text-ink ring-line hover:ring-ink",
                        )}
                      >
                        {isDone ? <PiCheck aria-hidden /> : null}
                        {isDone ? "Done" : "Mark as done"}
                        <span className="sr-only">: {step.title}</span>
                      </button>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>

          <aside className="space-y-6 lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
            {phases.length > 0 && (
              <section aria-labelledby="guide-timer-title" className="on-dark rounded-card bg-forest p-6 text-tan-light">
                <h2 id="guide-timer-title" className="eyebrow font-sans text-tan">
                  Brew-along timer
                </h2>
                <BrewTimer method={guide.method} recipe={recipe} units="metric" phases={phases} tone="dark" stacked className="mt-6" />
              </section>
            )}

            <section aria-labelledby="gear-title" className="rounded-card bg-card p-6 ring-1 ring-line">
              <h2 id="gear-title" className="eyebrow font-sans text-muted">
                You&rsquo;ll need
              </h2>
              <ul className="mt-4 space-y-2 text-sm">
                {guide.gear.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span aria-hidden className="size-1.5 rounded-full bg-clay" />
                    {item}
                  </li>
                ))}
              </ul>
              {gear.length > 0 && (
                <ul className="mt-6 space-y-2 border-t border-line pt-4">
                  {gear.map((product) => {
                    const [min] = priceRange(product);
                    return (
                      <li key={product.id}>
                        <Link to={`/product/${product.slug}`} className="group flex min-h-14 items-center gap-3 rounded-xl p-1 transition-colors hover:bg-sand">
                          <span className="grid size-12 shrink-0 place-items-center overflow-hidden rounded-lg bg-sand">
                            <Picture src={finishImages(product)[0]} alt="" sizes="48px" className="block size-full" imgClassName="h-full w-full object-contain p-1 mix-blend-darken" />
                          </span>
                          <span className="min-w-0 flex-1 text-sm">
                            <span className="block truncate font-medium">{product.shortName}</span>
                            <span className="text-muted-2">{formatPrice(min)}</span>
                          </span>
                          <PiArrowRight aria-hidden className="shrink-0 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          </aside>
        </div>

        <section aria-labelledby="more-guides-title" className="container-page mt-20 lg:mt-28">
          <h2 id="more-guides-title" className="text-display-lg">
            More <em>guides</em>
          </h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {others.map((other) => (
              <li key={other.slug}>
                <Link to={`/guides/${other.slug}`} className="group lift flex h-full items-center gap-4 rounded-card bg-card p-4 ring-1 ring-line">
                  <span className="block size-20 shrink-0 overflow-hidden rounded-xl bg-sand">
                    <Picture src={other.image} alt="" sizes="80px" className="block size-full" imgClassName="h-full w-full object-cover" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-medium">{other.title}</span>
                    <span className="text-sm text-muted-2">{other.totalTime}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </>
  );
}
