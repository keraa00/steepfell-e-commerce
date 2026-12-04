import { useState, type ReactNode } from "react";
import { Link } from "react-router";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { PiArrowRight, PiCheck } from "react-icons/pi";
import Picture from "../../components/ui/Picture";
import Reveal from "../../components/ui/Reveal";
import TabList from "../../components/ui/Tabs";
import { images } from "../../data/images";
import { productById } from "../../data/products";
import { EASE } from "../../lib/motion";
import { panelId, tabId } from "../../lib/tabs";
import type { Picture as PictureData } from "../../types";

interface Place {
  id: string;
  label: string;
  title: ReactNode;
  body: string;
  points: string[];
  image: PictureData;
  alt: string;
  productId: string;
}

const places: Place[] = [
  {
    id: "trail",
    label: "Trail",
    title: (
      <>
        Brewed at the <em>trailhead.</em>
      </>
    ),
    body: "Boil, steep, press and sip straight from the bottle. The Ultralight Trail Press weighs next to nothing and keeps every last ground out of your cup.",
    points: ["Brew and drink from one bottle", "Clips to your pack", "No paper filters to carry out"],
    image: images.tentMorning,
    alt: "Hiker drinking coffee outside a tent with mountains behind",
    productId: "ultralight-trail-press",
  },
  {
    id: "cafe",
    label: "Café",
    title: (
      <>
        A better cup at the <em>corner table.</em>
      </>
    ),
    body: "Press at the counter, cap it and carry it to your desk. The Commuter Press stays hot through a long morning of emails and fits any cup holder on the way.",
    points: ["Vacuum-insulated for hours", "Leak-proof sip lid", "Fits cup holders and bike cages"],
    image: images.commuterTote,
    alt: "Black Commuter Press tucked into a canvas tote next to a notebook",
    productId: "commuter-press",
  },
  {
    id: "home",
    label: "Home",
    title: (
      <>
        Slow mornings, <em>done right.</em>
      </>
    ),
    body: "A wide, flat bed and a steady pour make bright, balanced coffee for two. The Meadow Pour Over Kit turns the first ten minutes of the day into a ritual.",
    points: ["Even extraction on a flat bed", "18 oz glass carafe", "Scoop included"],
    image: images.kitchenPourOver,
    alt: "Person pouring from a gooseneck kettle into a pour over brewer in a sunny kitchen",
    productId: "meadow-pour-over-kit",
  },
];

/** "One press. Three places it lives." Tabs cross-fade the copy and a sticky image. */
export default function Places() {
  const [active, setActive] = useState(places[0].id);
  const reduce = useReducedMotion();
  const place = places.find((p) => p.id === active) ?? places[0];
  const product = productById.get(place.productId);

  return (
    <section aria-labelledby="places-title" className="container-page py-20 lg:py-28">
      <Reveal className="max-w-2xl">
        <p className="eyebrow text-clay-deep">Designed for real life</p>
        <h2 id="places-title" className="mt-4 text-display-xl">
          One press. <em>Three places</em> it lives.
        </h2>
      </Reveal>

      <div className="mt-12 grid items-start gap-10 lg:mt-16 lg:grid-cols-2 lg:gap-16">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-sand sm:aspect-[5/4] lg:aspect-[4/5]">
            <AnimatePresence initial={false}>
              <m.div
                key={place.id}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: reduce ? 1 : 1.04 }}
                animate={{ opacity: 1, scale: 1, transition: { duration: 0.6, ease: EASE } }}
                exit={{ opacity: 0, transition: { duration: 0.4 } }}
              >
                <Picture
                  src={place.image}
                  alt={place.alt}
                  sizes="(min-width: 1024px) 45vw, calc(100vw - 2rem)"
                  className="block h-full"
                  imgClassName="h-full w-full object-cover"
                />
              </m.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="lg:pt-6">
          <TabList
            idBase="places"
            label="Where you brew"
            items={places.map((p) => ({ id: p.id, label: p.label }))}
            value={active}
            onChange={setActive}
          />

          <div className="relative mt-10 min-h-[22rem]">
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={place.id}
                role="tabpanel"
                id={panelId("places", place.id)}
                aria-labelledby={tabId("places", place.id)}
                tabIndex={0}
                className="rounded-card outline-offset-8"
                initial={{ opacity: 0, y: reduce ? 0 : 16 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } }}
                exit={{ opacity: 0, y: reduce ? 0 : -8, transition: { duration: 0.2 } }}
              >
                <h3 className="text-display-lg">{place.title}</h3>
                <p className="mt-5 max-w-lg text-lead text-muted">{place.body}</p>
                <ul className="mt-6 space-y-3">
                  {place.points.map((point) => (
                    <li key={point} className="flex items-center gap-3 text-sm">
                      <span className="grid size-6 place-items-center rounded-full bg-sand text-forest">
                        <PiCheck aria-hidden />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
                {product && (
                  <Link
                    to={`/product/${product.slug}`}
                    className="label group mt-8 inline-flex min-h-11 items-center gap-2 border-b border-ink pb-1"
                  >
                    Shop the {product.shortName}
                    <PiArrowRight aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                )}
              </m.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
