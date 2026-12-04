import { Link } from "react-router";
import { PiArrowRight, PiFlask, PiSparkle } from "react-icons/pi";
import RatioCalculator from "../../components/brew/RatioCalculator";
import { RevealGroup, RevealItem } from "../../components/ui/Reveal";
import { productById } from "../../data/products";
import { useQuiz } from "../../store/quiz";

/** Brew Lab entry points: a live mini calculator and the quiz (or your saved match). */
export default function BrewLabTeaser() {
  const result = useQuiz((s) => s.result);
  const match = result ? productById.get(result.productId) : undefined;

  return (
    <section aria-labelledby="brew-lab-title" className="container-page py-20 lg:py-28">
      <RevealGroup className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <RevealItem className="on-dark flex flex-col rounded-card bg-forest p-6 text-tan-light sm:p-8 md:p-10">
          <p className="eyebrow flex items-center gap-2 text-tan">
            <PiFlask aria-hidden className="text-base" />
            Brew Lab
          </p>
          <h2 id="brew-lab-title" className="mt-4 max-w-md text-display-lg text-card">
            Dial in the <em>perfect ratio.</em>
          </h2>
          <p className="mt-3 max-w-md text-sm">Try it: change the method, cups or strength and the recipe updates live.</p>
          <RatioCalculator variant="compact" tone="dark" className="mt-8" />
        </RevealItem>

        <RevealItem className="flex flex-col justify-between rounded-card bg-card p-8 ring-1 ring-line md:p-10">
          {match ? (
            <>
              <div>
                <p className="eyebrow flex items-center gap-2 text-clay-deep">
                  <PiSparkle aria-hidden className="text-base" />
                  Your match
                </p>
                <h2 className="mt-4 text-display-lg">
                  The <em>{match.shortName}.</em>
                </h2>
                <p className="mt-4 max-w-sm text-muted">{result?.reasons[0] ?? match.tagline}</p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to={`/product/${match.slug}`}
                  className="label group inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-card transition-colors hover:bg-forest"
                >
                  See your match
                  <PiArrowRight aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link to="/brew-lab#quiz" className="label inline-flex h-12 items-center px-4 underline underline-offset-4">
                  Retake the quiz
                </Link>
              </div>
            </>
          ) : (
            <>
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
              <ol className="mt-8 flex gap-2" aria-hidden>
                {[1, 2, 3, 4, 5].map((n) => (
                  <li key={n} className="h-1.5 flex-1 rounded-full bg-track first:bg-clay" />
                ))}
              </ol>
              <Link
                to="/brew-lab#quiz"
                className="label group mt-8 inline-flex h-12 items-center gap-2 self-start rounded-full bg-ink px-6 text-card transition-colors hover:bg-forest"
              >
                Take the quiz
                <PiArrowRight aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </>
          )}
        </RevealItem>
      </RevealGroup>
    </section>
  );
}
