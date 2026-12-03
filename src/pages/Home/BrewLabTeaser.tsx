import { Link } from "react-router";
import { PiArrowRight, PiFlask, PiSparkle } from "react-icons/pi";
import { RevealGroup, RevealItem } from "../../components/ui/Reveal";

const sample = [
  { label: "Coffee", value: "32 g" },
  { label: "Water", value: "480 ml" },
  { label: "Ratio", value: "1:15" },
  { label: "Grind", value: "Coarse" },
];

/**
 * Brew Lab entry points. The calculator card becomes a live mini calculator in
 * phase 4; for now both cards link into the Brew Lab.
 */
export default function BrewLabTeaser() {
  return (
    <section aria-labelledby="brew-lab-title" className="container-page py-20 lg:py-28">
      <RevealGroup className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <RevealItem className="flex flex-col rounded-card bg-forest p-8 text-tan-light on-dark md:p-10">
          <p className="eyebrow flex items-center gap-2 text-tan">
            <PiFlask aria-hidden className="text-base" />
            Brew Lab
          </p>
          <h2 id="brew-lab-title" className="mt-4 max-w-md text-display-lg text-card">
            Dial in the <em>perfect ratio.</em>
          </h2>
          <p className="mt-4 max-w-md text-tan-light">
            Pick your method, cups and strength. We&rsquo;ll do the math and walk you through every pour with a guided timer.
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {sample.map((item) => (
              <div key={item.label} className="rounded-2xl bg-forest-deep px-4 py-3">
                <dt className="eyebrow text-[0.625rem] text-tan">{item.label}</dt>
                <dd className="mt-1 font-display text-display-sm text-card">{item.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-xs text-tan">French press, 2 cups, balanced.</p>
          <Link
            to="/brew-lab"
            className="label group mt-8 inline-flex h-12 items-center gap-2 self-start rounded-full bg-card px-6 text-forest transition-colors hover:bg-tan-light"
          >
            Open the calculator
            <PiArrowRight aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </RevealItem>

        <RevealItem className="flex flex-col justify-between rounded-card bg-card p-8 ring-1 ring-line md:p-10">
          <div>
            <p className="eyebrow flex items-center gap-2 text-clay-deep">
              <PiSparkle aria-hidden className="text-base" />
              60-second quiz
            </p>
            <h2 className="mt-4 text-display-lg">
              Find your <em>brewer.</em>
            </h2>
            <p className="mt-4 max-w-sm text-muted">
              Five quick questions about where you brew, how much and how you like it. We&rsquo;ll match you with the right
              press.
            </p>
          </div>
          <ol className="mt-8 flex gap-2" aria-label="Five questions">
            {[1, 2, 3, 4, 5].map((n) => (
              <li key={n} className="h-1.5 flex-1 rounded-full bg-track first:bg-clay" aria-hidden />
            ))}
          </ol>
          <Link
            to="/brew-lab#quiz"
            className="label group mt-8 inline-flex h-12 items-center gap-2 self-start rounded-full bg-ink px-6 text-card transition-colors hover:bg-forest"
          >
            Take the quiz
            <PiArrowRight aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </RevealItem>
      </RevealGroup>
    </section>
  );
}
