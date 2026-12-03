import { Link } from "react-router";
import { PiArrowRight } from "react-icons/pi";
import ProductCard from "../../components/product/ProductCard";
import Rail from "../../components/ui/Rail";
import Reveal from "../../components/ui/Reveal";
import { bestSellerIds, productById } from "../../data/products";

const bestSellers = bestSellerIds.map((id) => productById.get(id)).filter((p) => p !== undefined);

const CARD_SIZES = "(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 75vw";

export default function BestSellers() {
  return (
    <section aria-labelledby="best-sellers-title" className="overflow-hidden bg-sand/60 py-20 lg:py-28">
      <div className="container-page">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow text-clay-deep">Pour your best cup with</p>
            <h2 id="best-sellers-title" className="mt-4 text-display-xl">
              Our <em>best sellers</em>
            </h2>
          </div>
          <Link to="/shop" className="label group inline-flex min-h-11 items-center gap-2 border-b border-ink pb-1">
            Shop all products
            <PiArrowRight aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>

        <Rail label="Best sellers" className="mt-10">
          {bestSellers.map((product) => (
            <li
              key={product.id}
              className="w-[78%] shrink-0 snap-start xs:w-[62%] sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-4.5rem)/4)]"
            >
              <ProductCard product={product} sizes={CARD_SIZES} />
            </li>
          ))}
        </Rail>
      </div>
    </section>
  );
}
