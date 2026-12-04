import { useState } from "react";
import { Link } from "react-router";
import { PiArrowUpRight } from "react-icons/pi";
import Picture from "../../components/ui/Picture";
import Reveal, { RevealGroup, RevealItem } from "../../components/ui/Reveal";
import { images } from "../../data/images";
import type { Picture as PictureData } from "../../types";

const categories: { slug: string; title: string; blurb: string; image: PictureData; hover: PictureData; alt: string }[] = [
  {
    slug: "french-press",
    title: "French press",
    blurb: "Full body, zero grit.",
    image: images.pressPour,
    hover: images.lookoutGlass,
    alt: "French press coffee being poured into a white cup",
  },
  {
    slug: "pour-over",
    title: "Pour over",
    blurb: "Bright, clean, balanced.",
    image: images.pourOverKettle,
    hover: images.meadowOnBlue,
    alt: "Water poured from a kettle into a pour over brewer",
  },
  {
    slug: "cold-brew",
    title: "Cold brew",
    blurb: "Smooth, low-acid, iced.",
    image: images.coldBrewPour,
    hover: images.coldBrewBottle,
    alt: "Cold brew coffee poured into a glass",
  },
];

export default function Categories() {
  // Hover photos load on the first mouse hover only.
  const [hoverReady, setHoverReady] = useState(false);

  return (
    <section aria-labelledby="categories-title" className="container-page pb-20 lg:pb-28">
      <Reveal>
        <p className="eyebrow text-clay-deep">Explore our products</p>
        <h2 id="categories-title" className="mt-4 text-display-xl">
          Shop by <em>method.</em>
        </h2>
      </Reveal>
      <RevealGroup className="mt-10 grid gap-4 sm:grid-cols-3 lg:gap-6">
        {categories.map((category) => (
          <RevealItem key={category.slug}>
            <Link
              to={`/shop?category=${category.slug}`}
              className="group lift relative block aspect-[5/4] overflow-hidden rounded-card bg-sand sm:aspect-[4/5]"
              onPointerEnter={(event) => event.pointerType === "mouse" && setHoverReady(true)}
            >
              <Picture
                src={category.image}
                alt=""
                sizes="(min-width: 640px) 31vw, calc(100vw - 2rem)"
                className="absolute inset-0 block"
                imgClassName="h-full w-full object-cover transition-transform duration-700 ease-soft group-hover:scale-105"
              />
              {hoverReady && (
                <Picture
                  src={category.hover}
                  alt=""
                  sizes="(min-width: 640px) 31vw, calc(100vw - 2rem)"
                  className="absolute inset-0 block opacity-0 transition-opacity duration-500 ease-soft group-hover:opacity-100"
                  imgClassName="h-full w-full object-cover"
                />
              )}
              <div className="absolute inset-0 bg-linear-to-t from-ink/80 via-ink/15 to-transparent" aria-hidden />
              <div className="on-dark absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                <div>
                  <h3 className="text-display-md text-card">{category.title}</h3>
                  <p className="mt-1 text-sm text-tan-light">{category.blurb}</p>
                </div>
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-card text-lg text-ink transition-transform duration-500 ease-soft group-hover:rotate-45">
                  <PiArrowUpRight aria-hidden />
                </span>
              </div>
              <span className="sr-only">Shop {category.title}</span>
            </Link>
          </RevealItem>
        ))}
      </RevealGroup>
    </section>
  );
}
