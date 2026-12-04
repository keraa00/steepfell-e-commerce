import { useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { PiArrowRight, PiCheck, PiFlask, PiHeartStraight, PiHeartStraightFill, PiShieldCheck, PiTimer, PiTruck } from "react-icons/pi";
import AddToCartButton from "../components/product/AddToCartButton";
import ProductCard from "../components/product/ProductCard";
import ProductGallery from "../components/product/ProductGallery";
import StickyAddToCart from "../components/product/StickyAddToCart";
import RatioCalculator from "../components/brew/RatioCalculator";
import Badge from "../components/ui/Badge";
import Breadcrumbs from "../components/ui/Breadcrumbs";
import Button from "../components/ui/Button";
import OptionPills from "../components/ui/OptionPills";
import Price from "../components/ui/Price";
import QuantityStepper from "../components/ui/QuantityStepper";
import Rail from "../components/ui/Rail";
import Rating from "../components/ui/Rating";
import Seo from "../components/ui/Seo";
import Swatches from "../components/ui/Swatches";
import TabList from "../components/ui/Tabs";
import { guides } from "../data/guides";
import { FREE_SHIPPING_THRESHOLD, productById, productBySlug } from "../data/products";
import { METHODS } from "../lib/brew";
import { CATEGORY_LABELS } from "../lib/catalog";
import { formatClock, formatPrice } from "../lib/format";
import { EASE } from "../lib/motion";
import { priceFor } from "../lib/product";
import { panelId, tabId } from "../lib/tabs";
import { notify } from "../lib/toast";
import { MAX_QTY } from "../store/cart";
import { useWishlist } from "../store/wishlist";
import type { Product as ProductData } from "../types";
import NotFound from "./NotFound";

const TABS = [
  { id: "details", label: "Details" },
  { id: "brew", label: "How to brew" },
  { id: "specs", label: "Specs" },
];

const CARD_SIZES = "(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 75vw";

function structuredData(product: ProductData) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    brand: { "@type": "Brand", name: "Steepfell" },
    aggregateRating: { "@type": "AggregateRating", ratingValue: product.rating, reviewCount: product.reviewCount },
    offers: {
      "@type": "Offer",
      priceCurrency: "USD",
      price: product.price,
      availability: product.inStock ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };
}

export default function Product() {
  const { slug = "" } = useParams();
  const product = productBySlug.get(slug);
  if (!product) return <NotFound />;
  return <ProductView key={product.id} product={product} />;
}

function ProductView({ product }: { product: ProductData }) {
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const [finish, setFinish] = useState(product.finishes[0].name);
  const [size, setSize] = useState(product.sizes?.[0]?.label);
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState(TABS[0].id);
  const activeSlideRef = useRef<HTMLElement | null>(null);
  const buyRef = useRef<HTMLDivElement>(null);
  const wished = useWishlist((s) => s.ids.includes(product.id));
  const toggleWish = useWishlist((s) => s.toggle);

  const { price, compareAt } = priceFor(product, size);
  const related = product.related.map((id) => productById.get(id)).filter((p) => p !== undefined);
  const guide = guides.find((g) => g.products.includes(product.id)) ?? guides.find((g) => g.method === product.method);

  const onWish = () => {
    const added = toggleWish(product.id);
    notify.message(added ? `Saved ${product.shortName} to your wishlist` : `Removed ${product.shortName} from your wishlist`, {
      action: added ? { label: "View", onClick: () => navigate("/wishlist") } : undefined,
    });
  };

  return (
    <>
      <Seo title={product.name} description={`${product.tagline} ${product.description}`} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(product)) }} />

      <div className="container-page pb-24 pt-6 lg:pt-10">
        <Breadcrumbs
          items={[
            { label: "Home", to: "/" },
            { label: "Shop", to: "/shop" },
            { label: CATEGORY_LABELS[product.category], to: `/shop?category=${product.category}` },
            { label: product.shortName },
          ]}
        />

        <div className="mt-4 grid gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:self-start">
            <ProductGallery key={finish} product={product} finish={finish} activeSlideRef={activeSlideRef} />
          </div>

          <div className="lg:pt-4">
            <div className="flex flex-wrap gap-2">
              {product.badge && product.inStock && <Badge tone={product.badge.tone}>{product.badge.label}</Badge>}
              {!product.inStock && <Badge tone="outline">Sold out</Badge>}
            </div>
            <h1 className="mt-3 text-display-lg">{product.name}</h1>
            <Rating rating={product.rating} reviewCount={product.reviewCount} className="mt-3" />
            <Price price={price} compareAt={compareAt} className="mt-5 text-xl" />
            <p className="mt-5 max-w-md text-lead text-muted">{product.tagline}</p>

            <div className="mt-8 space-y-6 border-t border-line pt-6">
              <div>
                <p className="text-sm">
                  <span className="label text-muted">Finish</span> <span className="ml-1">{finish}</span>
                </p>
                {product.finishes.length > 1 && (
                  <Swatches
                    finishes={product.finishes}
                    value={finish}
                    onChange={setFinish}
                    label={`Finish for ${product.shortName}`}
                    className="mt-2"
                  />
                )}
              </div>

              {product.sizes && size && (
                <div>
                  <p className="label text-muted">Size</p>
                  <OptionPills
                    className="mt-3"
                    label="Size"
                    value={size}
                    onChange={setSize}
                    options={product.sizes.map((s) => ({ value: s.label, label: s.label, hint: formatPrice(s.price) }))}
                  />
                </div>
              )}

              <div ref={buyRef} className="flex gap-3">
                {product.inStock && (
                  <QuantityStepper value={qty} onChange={setQty} max={MAX_QTY} itemName={product.shortName} size="lg" />
                )}
                <AddToCartButton
                  product={product}
                  finish={finish}
                  size={size}
                  qty={qty}
                  imageRef={activeSlideRef}
                  className="flex-1"
                />
              </div>

              <Button onClick={onWish} variant="outline" aria-pressed={wished} className="w-full">
                {wished ? <PiHeartStraightFill aria-hidden className="text-base text-clay" /> : <PiHeartStraight aria-hidden className="text-base" />}
                {wished ? "Saved to wishlist" : "Save to wishlist"}
              </Button>

              <ul className="space-y-3 rounded-card bg-card p-5 text-sm ring-1 ring-line">
                <li className="flex items-center gap-3">
                  <PiTruck aria-hidden className="text-lg text-forest" />
                  Free U.S. shipping on orders {formatPrice(FREE_SHIPPING_THRESHOLD)}+
                </li>
                <li className="flex items-center gap-3">
                  <PiShieldCheck aria-hidden className="text-lg text-forest" />
                  30-day grit-free guarantee
                </li>
                <li className="flex items-center gap-3">
                  <PiTimer aria-hidden className="text-lg text-forest" />
                  {product.inStock ? "Ships in 1 to 2 business days" : "Back soon. Save it to your wishlist."}
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Details / How to brew / Specs */}
        <section aria-label="Product information" className="mx-auto mt-20 max-w-3xl lg:mt-28">
          <TabList idBase="pdp" label="Product information" items={TABS} value={tab} onChange={setTab} />
          <div className="relative mt-8 min-h-[16rem]">
            <AnimatePresence mode="wait" initial={false}>
              <m.div
                key={tab}
                role="tabpanel"
                id={panelId("pdp", tab)}
                aria-labelledby={tabId("pdp", tab)}
                tabIndex={0}
                className="rounded-card outline-offset-8"
                initial={{ opacity: 0, y: reduce ? 0 : 10 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
              >
                {tab === "details" && (
                  <div>
                    <p className="text-lead text-muted">{product.description}</p>
                    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                      {product.details.map((detail) => (
                        <li key={detail} className="flex gap-3 text-sm">
                          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-sand text-forest">
                            <PiCheck aria-hidden className="text-xs" />
                          </span>
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {tab === "brew" && guide && (
                  <div>
                    <p className="text-muted">{guide.summary}</p>
                    <ol className="mt-6 space-y-4">
                      {guide.steps.map((step, i) => (
                        <li key={step.title} className="flex gap-4">
                          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-ink text-sm text-card">{i + 1}</span>
                          <div>
                            <p className="font-medium">
                              {step.title}
                              {step.seconds ? <span className="ml-2 text-sm font-normal text-muted-2">{formatClock(step.seconds)}</span> : null}
                            </p>
                            <p className="mt-1 text-sm text-muted">{step.body}</p>
                          </div>
                        </li>
                      ))}
                    </ol>
                    <Link to={`/guides/${guide.slug}`} className="label group mt-8 inline-flex min-h-11 items-center gap-2 border-b border-ink pb-1">
                      Open the full guide
                      <PiArrowRight aria-hidden className="transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                )}

                {tab === "specs" && (
                  <dl className="divide-y divide-line rounded-card bg-card ring-1 ring-line">
                    {product.specs.map((spec) => (
                      <div key={spec.label} className="grid grid-cols-[8rem_1fr] gap-4 px-5 py-4 text-sm sm:grid-cols-[12rem_1fr]">
                        <dt className="text-muted-2">{spec.label}</dt>
                        <dd>{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </m.div>
            </AnimatePresence>
          </div>
        </section>

        {/* Live calculator preset to this product's brew method */}
        <section aria-labelledby="pdp-brew-title" className="on-dark mt-20 rounded-card bg-forest p-6 text-tan-light sm:p-8 md:p-12">
          <p className="eyebrow flex items-center gap-2 text-tan">
            <PiFlask aria-hidden className="text-base" />
            Brew Lab · {METHODS[product.method].label}
          </p>
          <h2 id="pdp-brew-title" className="mt-3 text-display-md text-card">
            Brew the {product.shortName} <em>right.</em>
          </h2>
          <RatioCalculator variant="compact" tone="dark" method={product.method} className="mt-8" />
        </section>

        {related.length > 0 && (
          <section aria-labelledby="pairs-title" className="mt-20 overflow-hidden lg:mt-28">
            <div className="flex items-end justify-between gap-6">
              <h2 id="pairs-title" className="text-display-lg">
                Pairs well <em>with</em>
              </h2>
            </div>
            <Rail label="Pairs well with" className="mt-8">
              {related.map((item) => (
                <li key={item.id} className="w-[78%] shrink-0 snap-start xs:w-[62%] sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-4.5rem)/4)]">
                  <ProductCard product={item} sizes={CARD_SIZES} />
                </li>
              ))}
            </Rail>
          </section>
        )}
      </div>

      {product.inStock && <StickyAddToCart product={product} finish={finish} size={size} qty={qty} watchRef={buyRef} />}
    </>
  );
}
