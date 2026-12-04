import { Link } from "react-router";
import { PiArrowRight, PiMagnifyingGlass } from "react-icons/pi";
import Button from "../components/ui/Button";
import { LogoMark } from "../components/ui/Logo";
import Seo from "../components/ui/Seo";
import { useUi } from "../store/ui";

const suggestions = [
  { label: "Shop all products", to: "/shop" },
  { label: "Brew Lab", to: "/brew-lab" },
  { label: "Brew guides", to: "/guides" },
  { label: "Our story", to: "/our-story" },
];

export default function NotFound() {
  const openPanel = useUi((s) => s.open);

  return (
    <>
      <Seo title="Page not found" description="We couldn't find that page." noindex />
      <section className="container-page grid min-h-[70dvh] items-center gap-12 py-20 lg:grid-cols-[1fr_auto]">
        <div className="max-w-2xl">
          <p className="eyebrow text-clay-deep">Error 404</p>
          <h1 className="mt-4 text-display-xl">
            This trail goes <em>nowhere.</em>
          </h1>
          <p className="mt-5 max-w-lg text-lead text-muted">
            The page you were looking for has moved or never existed. Let&rsquo;s get you back to the good stuff.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/" variant="primary">
              Back to home
            </Button>
            <Button onClick={() => openPanel("search")} variant="outline" aria-haspopup="dialog">
              <PiMagnifyingGlass aria-hidden className="text-base" />
              Search the site
            </Button>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-1 border-t border-line pt-6">
            {suggestions.map((s) => (
              <li key={s.to}>
                <Link to={s.to} className="group inline-flex min-h-11 items-center gap-1.5 text-sm underline-offset-4 hover:underline">
                  {s.label}
                  <PiArrowRight aria-hidden className="transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="arch hidden aspect-[4/5] w-72 place-items-center bg-sand text-forest lg:grid" aria-hidden>
          <LogoMark className="h-28 w-auto opacity-80" />
        </div>
      </section>
    </>
  );
}
