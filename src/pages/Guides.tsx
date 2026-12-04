import { Suspense, use } from "react";
import { Link } from "react-router";
import { PiArrowRight, PiClock, PiCoffee } from "react-icons/pi";
import Breadcrumbs from "../components/ui/Breadcrumbs";
import Picture from "../components/ui/Picture";
import { RevealGroup, RevealItem } from "../components/ui/Reveal";
import Seo from "../components/ui/Seo";
import { Skeleton } from "../components/ui/Skeleton";
import { fetchGuides } from "../data/api";
import { METHODS } from "../lib/brew";

function GuideGrid() {
  const guides = use(fetchGuides());
  return (
    <RevealGroup className="grid gap-6 sm:grid-cols-2">
      {guides.map((guide, i) => (
        <RevealItem key={guide.slug}>
          <Link to={`/guides/${guide.slug}`} className="group lift flex h-full flex-col overflow-hidden rounded-card bg-card ring-1 ring-line">
            <div className="relative aspect-[16/10] overflow-hidden bg-sand">
              <Picture
                src={guide.image}
                alt=""
                sizes="(min-width: 1440px) 660px, (min-width: 640px) calc(50vw - 3.5rem), calc(100vw - 2rem)"
                priority={i === 0}
                className="block h-full"
                imgClassName="h-full w-full object-cover transition-transform duration-700 ease-soft group-hover:scale-105"
              />
              <span className="label absolute left-4 top-4 rounded-full bg-card/90 px-3 py-1.5 text-[0.625rem] backdrop-blur">
                {METHODS[guide.method].label}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6 md:p-8">
              <h2 className="text-display-md">{guide.title}</h2>
              <p className="mt-3 text-muted">{guide.summary}</p>
              <dl className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-2">
                <div className="flex items-center gap-1.5">
                  <dt>
                    <PiClock aria-label="Time" />
                  </dt>
                  <dd>{guide.totalTime}</dd>
                </div>
                <div className="flex items-center gap-1.5">
                  <dt>
                    <PiCoffee aria-label="Makes" />
                  </dt>
                  <dd>{guide.yieldText}</dd>
                </div>
                <div className="flex items-center gap-1.5">
                  <dt className="sr-only">Difficulty</dt>
                  <dd>{guide.difficulty}</dd>
                </div>
              </dl>
              <span className="label mt-auto inline-flex items-center gap-2 pt-8 text-ink">
                Read the guide
                <PiArrowRight aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        </RevealItem>
      ))}
    </RevealGroup>
  );
}

function GuideGridSkeleton() {
  return (
    <div className="grid gap-6 sm:grid-cols-2" aria-busy="true" aria-label="Loading guides">
      {Array.from({ length: 4 }, (_, i) => (
        <div key={i} className="overflow-hidden rounded-card bg-card ring-1 ring-line">
          <Skeleton className="aspect-[16/10] rounded-none" />
          <div className="space-y-3 p-6 md:p-8">
            <Skeleton className="h-7 w-2/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Guides() {
  return (
    <>
      <Seo title="Brew guides" description="Step-by-step brew guides for French press, pour over, cold brew and coffee on the trail, each with a built-in timer." />
      <div className="container-page pb-24 pt-6 lg:pt-10">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Guides" }]} />
        <header className="mt-4 max-w-2xl">
          <p className="eyebrow text-clay-deep">Brew guides</p>
          <h1 className="mt-3 text-display-xl">
            Learn the <em>pour.</em>
          </h1>
          <p className="mt-4 text-lead text-muted">
            Simple, tested recipes for every method we make. Each guide has a built-in timer, so you can brew right along.
          </p>
        </header>
        <div className="mt-12">
          <Suspense fallback={<GuideGridSkeleton />}>
            <GuideGrid />
          </Suspense>
        </div>
      </div>
    </>
  );
}
