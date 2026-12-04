import type { ReactNode } from "react";
import { PiCaretDown, PiEnvelopeSimple, PiPhone } from "react-icons/pi";
import Breadcrumbs from "../components/ui/Breadcrumbs";
import Seo from "../components/ui/Seo";
import { contact } from "../data/nav";
import { FREE_SHIPPING_THRESHOLD } from "../data/products";
import { SHIPPING_METHODS } from "../lib/checkout";
import { formatPrice } from "../lib/format";

/** Policies below are demo copy for a fictional store. */
const faqs: { q: string; a: ReactNode }[] = [
  {
    q: "How is a Steepfell press different from a regular French press?",
    a: "A standard press uses a single coarse mesh, so fine particles slip through and keep extracting in your cup. Our micro-filter seals the grounds away when you plunge, so the coffee stays clean and won't turn bitter.",
  },
  {
    q: "Can I make tea or cold brew in a press?",
    a: "Yes. Any of our presses can steep loose-leaf tea or cold brew. For cold brew, use the 1:8 ratio in the Brew Lab and steep for 12 to 18 hours in the fridge.",
  },
  {
    q: "Are the presses dishwasher safe?",
    a: "Filters and glass carafes are dishwasher safe. We recommend hand-washing powder-coated and vacuum-insulated bodies to keep the finish looking new.",
  },
  {
    q: "What grind should I use?",
    a: "Coarse (like sea salt) for French press, medium-fine (like table salt) for pour over, and extra-coarse for cold brew. The Brew Lab calculator shows the right grind for each method.",
  },
  {
    q: "Do you ship outside the U.S.?",
    a: "This demo store accepts U.S. and Canadian addresses at checkout. No orders are actually shipped.",
  },
];

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-[calc(var(--header-h)+1.5rem)] border-t border-line py-12 first:border-t-0 first:pt-0">
      <h2 id={`${id}-title`} className="text-display-md">
        {title}
      </h2>
      <div className="mt-5 max-w-2xl space-y-4 text-muted">{children}</div>
    </section>
  );
}

const toc = [
  { id: "shipping", label: "Shipping & returns" },
  { id: "guarantee", label: "Our guarantee" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
  { id: "terms", label: "Terms & privacy" },
];

export default function Help() {
  return (
    <>
      <Seo title="Help" description="Shipping, returns, our 30-day guarantee, FAQs and how to reach the Steepfell team." />
      <div className="container-page pb-24 pt-6 lg:pt-10">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Help" }]} />
        <header className="mt-4 max-w-2xl">
          <p className="eyebrow text-clay-deep">Help</p>
          <h1 className="mt-3 text-display-xl">
            How can we <em>help?</em>
          </h1>
          <p className="mt-4 text-lead text-muted">Everything about shipping, returns and getting the most out of your gear.</p>
        </header>

        <div className="mt-12 grid gap-12 lg:grid-cols-[14rem_1fr] lg:gap-16">
          <nav aria-label="On this page" className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:self-start">
            <p className="eyebrow text-muted-2">On this page</p>
            <ul className="mt-3 flex flex-wrap gap-2 lg:flex-col lg:gap-0">
              {toc.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="inline-flex min-h-11 items-center rounded-full bg-card px-4 text-sm ring-1 ring-line hover:ring-ink lg:rounded-none lg:bg-transparent lg:px-0 lg:ring-0 lg:hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <Section id="shipping" title="Shipping & returns">
              <p>
                Standard shipping is free on U.S. orders of {formatPrice(FREE_SHIPPING_THRESHOLD)} or more. Orders ship within 1 to 2
                business days.
              </p>
              <ul className="divide-y divide-line rounded-card bg-card ring-1 ring-line">
                {SHIPPING_METHODS.map((method) => (
                  <li key={method.id} className="flex flex-wrap items-center justify-between gap-2 px-5 py-4 text-sm">
                    <span>
                      <span className="font-medium text-ink">{method.label}</span> · {method.eta}
                    </span>
                    <span className="text-ink">
                      {formatPrice(method.price)}
                      {method.freeOver ? ` (free over ${formatPrice(method.freeOver)})` : ""}
                    </span>
                  </li>
                ))}
              </ul>
              <p>Unused items in their original packaging can be returned within 30 days for a full refund.</p>
            </Section>

            <Section id="guarantee" title="Our 30-day grit-free guarantee">
              <p>
                Brew with it for 30 days. If your coffee isn&rsquo;t cleaner and better than before, send it back and we&rsquo;ll
                refund you, no questions asked. Filters are covered against defects for as long as you own the press.
              </p>
            </Section>

            <Section id="faq" title="Frequently asked questions">
              <div className="space-y-3">
                {faqs.map((faq) => (
                  <details key={faq.q} className="group rounded-2xl bg-card ring-1 ring-line open:ring-ink">
                    <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 font-medium text-ink [&::-webkit-details-marker]:hidden">
                      {faq.q}
                      <PiCaretDown aria-hidden className="shrink-0 transition-transform duration-300 group-open:rotate-180" />
                    </summary>
                    <p className="px-5 pb-5 text-sm">{faq.a}</p>
                  </details>
                ))}
              </div>
            </Section>

            <Section id="contact" title="Contact">
              <p>We answer every message within one business day, Monday to Friday, 8am to 5pm Mountain Time.</p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-card px-5 text-ink ring-1 ring-line hover:ring-ink"
                >
                  <PiEnvelopeSimple aria-hidden /> {contact.email}
                </a>
                <a href={contact.phoneHref} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-card px-5 text-ink ring-1 ring-line hover:ring-ink">
                  <PiPhone aria-hidden /> {contact.phoneDisplay}
                </a>
              </div>
              <p className="text-sm text-muted-2">These are placeholder details for this demo store.</p>
            </Section>

            <Section id="terms" title="Terms & privacy">
              <p>
                Steepfell is a fictional demo store built to showcase a storefront design. Nothing on this site is for sale, no orders
                are fulfilled and no payment details are ever requested.
              </p>
              <p>
                Your cart, wishlist, quiz result and calculator settings are stored only in your browser&rsquo;s local storage. Nothing
                is sent to a server. Clearing your browser data removes them.
              </p>
            </Section>
          </div>
        </div>
      </div>
    </>
  );
}
