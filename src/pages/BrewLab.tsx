import { useEffect } from "react";
import { useSearchParams } from "react-router";
import { PiCalculator, PiSparkle, PiTimer } from "react-icons/pi";
import BrewTimer from "../components/brew/BrewTimer";
import Quiz from "../components/brew/Quiz";
import RatioCalculator from "../components/brew/RatioCalculator";
import Reveal from "../components/ui/Reveal";
import Seo from "../components/ui/Seo";
import { METHODS, calculate } from "../lib/brew";
import { usePrefs } from "../store/prefs";
import type { BrewMethod } from "../types";

const sections = [
  { href: "#calculator", label: "Ratio calculator", icon: PiCalculator },
  { href: "#timer", label: "Guided timer", icon: PiTimer },
  { href: "#quiz", label: "Find your brewer", icon: PiSparkle },
];

export default function BrewLab() {
  const [params] = useSearchParams();
  const prefs = usePrefs((s) => s.calculator);
  const setCalculator = usePrefs((s) => s.setCalculator);
  const recipe = calculate(prefs.method, prefs.cups, prefs.strength);

  // Product pages link here with ?method= so the timer matches that brewer.
  useEffect(() => {
    const method = params.get("method");
    if (method && method in METHODS) setCalculator({ method: method as BrewMethod });
  }, [params, setCalculator]);

  return (
    <>
      <Seo
        title="Brew Lab"
        description="Dial in your coffee-to-water ratio, follow a guided brew timer and find the Steepfell brewer that fits your routine."
      />

      <section className="container-page pb-12 pt-10 lg:pb-16 lg:pt-16">
        <p className="eyebrow text-clay-deep">Brew Lab</p>
        <h1 className="mt-4 max-w-3xl text-display-2xl">
          Dial it <em>in.</em>
        </h1>
        <p className="mt-6 max-w-xl text-lead text-muted">
          The math, the timing and the gear. Work out your ratio, brew along with a guided timer, or take a 60-second quiz to
          find the press that fits your days.
        </p>
        <nav aria-label="Brew Lab sections" className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {sections.map(({ href, label, icon: Icon }) => (
              <li key={href}>
                <a
                  href={href}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-card px-4 text-sm ring-1 ring-line transition-colors hover:ring-ink"
                >
                  <Icon aria-hidden className="text-base text-clay-deep" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </section>

      <section id="calculator" aria-labelledby="calculator-title" className="container-page scroll-mt-[calc(var(--header-h)+1rem)] pb-20 lg:pb-28">
        <Reveal className="rounded-card bg-sand/60 p-6 md:p-10 lg:p-12">
          <h2 id="calculator-title" className="text-display-lg">
            Ratio <em>calculator</em>
          </h2>
          <p className="mt-3 max-w-lg text-muted">Every number updates as you go. Your settings are saved for next time.</p>
          <RatioCalculator className="mt-10" />
        </Reveal>
      </section>

      <section id="timer" aria-labelledby="timer-title" className="on-dark scroll-mt-[var(--header-h)] bg-forest py-20 text-tan-light lg:py-28">
        <div className="container-page">
          <p className="eyebrow text-tan">{METHODS[prefs.method].label}</p>
          <h2 id="timer-title" className="mt-3 text-display-lg text-card">
            Guided <em>brew timer</em>
          </h2>
          <p className="mt-3 max-w-lg">
            Follows the recipe above. Change the method or cups in the calculator and the steps update to match.
          </p>
          <BrewTimer method={prefs.method} recipe={recipe} units={prefs.units} tone="dark" className="mt-12" />
        </div>
      </section>

      <section id="quiz" aria-labelledby="quiz-title" className="container-page scroll-mt-[calc(var(--header-h)+1rem)] py-20 lg:py-28">
        <div className="mx-auto max-w-4xl">
          <p className="eyebrow text-clay-deep">60-second quiz</p>
          <h2 id="quiz-title" className="mt-3 text-display-lg">
            Find your <em>brewer.</em>
          </h2>
          <div className="mt-10 rounded-card bg-card p-6 ring-1 ring-line md:p-10">
            <Quiz />
          </div>
        </div>
      </section>
    </>
  );
}
