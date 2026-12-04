import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { m } from "motion/react";
import { PiCheckBold, PiCircleNotch, PiLockSimple, PiShieldCheck, PiShoppingBagOpen } from "react-icons/pi";
import CartThumb from "../components/cart/CartThumb";
import Breadcrumbs from "../components/ui/Breadcrumbs";
import Button from "../components/ui/Button";
import { InputField, SelectField } from "../components/ui/Field";
import Seo from "../components/ui/Seo";
import { productById } from "../data/products";
import {
  EMPTY_SHIPPING_FORM,
  SHIPPING_METHODS,
  makeOrderNumber,
  shippingCost,
  validateField,
  validateForm,
  type FormErrors,
  type ShippingForm,
  type ShippingMethod,
} from "../lib/checkout";
import { cn } from "../lib/cn";
import { delay, formatPrice } from "../lib/format";
import { scrollToY, useLenis } from "../lib/lenis-context";
import { SPRING } from "../lib/motion";
import { priceFor } from "../lib/product";
import { selectSubtotal, useCart } from "../store/cart";
import type { CartLine } from "../types";

interface PlacedOrder {
  number: string;
  form: ShippingForm;
  method: ShippingMethod;
  lines: CartLine[];
  subtotal: number;
  shipping: number;
}

const FIELD_ORDER: (keyof ShippingForm)[] = ["email", "firstName", "lastName", "address1", "address2", "city", "region", "postal", "country", "phone"];

const fieldId = (field: keyof ShippingForm) => `co-${field}`;

function DemoNotice() {
  return (
    <p className="on-dark flex items-start gap-3 rounded-2xl bg-forest px-5 py-4 text-sm text-tan-light">
      <PiShieldCheck aria-hidden className="mt-0.5 shrink-0 text-lg text-tan" />
      <span>
        <strong className="font-medium text-card">Demo store: no payment is taken.</strong> Placing an order only shows a confirmation.
        Nothing is charged or shipped.
      </span>
    </p>
  );
}

/** Line items + totals, shared by the checkout sidebar and the confirmation. */
function Summary({ lines, subtotal, shipping, methodLabel }: { lines: CartLine[]; subtotal: number; shipping: number; methodLabel: string }) {
  return (
    <>
      <ul className="divide-y divide-line">
        {lines.map((line) => {
          const product = productById.get(line.productId);
          if (!product) return null;
          const { price } = priceFor(product, line.size);
          return (
            <li key={line.key} className="flex items-center gap-4 py-3">
              <div className="relative">
                <CartThumb product={product} finish={line.finish} className="size-16" />
                <span className="absolute -right-2 -top-2 grid min-w-6 place-items-center rounded-full bg-ink px-1.5 text-xs leading-6 text-card">
                  <span className="sr-only">Quantity </span>
                  {line.qty}
                </span>
              </div>
              <div className="min-w-0 flex-1 text-sm">
                <p className="truncate font-medium">{product.shortName}</p>
                <p className="truncate text-muted-2">
                  {line.finish}
                  {line.size ? ` · ${line.size}` : ""}
                </p>
              </div>
              <p className="text-sm">{formatPrice(price * line.qty)}</p>
            </li>
          );
        })}
      </ul>
      <dl className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted">Subtotal</dt>
          <dd>{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">Shipping ({methodLabel})</dt>
          <dd>{shipping === 0 ? "Free" : formatPrice(shipping)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">Tax</dt>
          <dd>{formatPrice(0)}</dd>
        </div>
        <div className="flex justify-between border-t border-line pt-3 text-base font-medium">
          <dt>Total</dt>
          <dd>{formatPrice(subtotal + shipping)}</dd>
        </div>
      </dl>
    </>
  );
}

function Confirmation({ order }: { order: PlacedOrder }) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => headingRef.current?.focus(), []);
  const { form } = order;

  return (
    <div className="container-page max-w-3xl pb-24 pt-10 lg:pt-16">
      <Seo title="Order confirmed" description="Your demo order is confirmed." noindex />
      <div className="text-center">
        <m.span
          className="mx-auto grid size-16 place-items-center rounded-full bg-forest text-2xl text-card"
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={SPRING}
        >
          <PiCheckBold aria-hidden />
        </m.span>
        <p className="eyebrow mt-6 text-clay-deep">Order confirmed</p>
        <h1 ref={headingRef} tabIndex={-1} className="mt-3 text-display-xl outline-none">
          Thank you, <em>{form.firstName.trim()}.</em>
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-lead text-muted">
          Order <strong className="font-medium text-ink">{order.number}</strong> is confirmed. A real store would email a receipt to{" "}
          {form.email.trim()}. This is a demo, so nothing was charged or shipped.
        </p>
      </div>

      <div className="mt-10 grid gap-6 rounded-card bg-card p-6 ring-1 ring-line sm:grid-cols-2 md:p-8">
        <div>
          <h2 className="eyebrow font-sans text-muted">Shipping to</h2>
          <address className="mt-3 text-sm not-italic leading-relaxed">
            {form.firstName} {form.lastName}
            <br />
            {form.address1}
            {form.address2 && (
              <>
                <br />
                {form.address2}
              </>
            )}
            <br />
            {form.city}, {form.region} {form.postal}
            <br />
            {form.country === "US" ? "United States" : "Canada"}
          </address>
        </div>
        <div>
          <h2 className="eyebrow font-sans text-muted">Delivery</h2>
          <p className="mt-3 text-sm">
            {order.method.label}, {order.method.eta.toLowerCase()}
          </p>
        </div>
        <div className="sm:col-span-2">
          <h2 className="eyebrow font-sans text-muted">Items</h2>
          <div className="mt-2">
            <Summary lines={order.lines} subtotal={order.subtotal} shipping={order.shipping} methodLabel={order.method.label} />
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Button to="/shop" variant="primary">
          Continue shopping
        </Button>
        <Button to="/brew-lab" variant="outline">
          Dial in your first brew
        </Button>
      </div>
    </div>
  );
}

export default function Checkout() {
  const lines = useCart((s) => s.lines);
  const subtotal = useCart(selectSubtotal);
  const clear = useCart((s) => s.clear);
  const lenis = useLenis();
  const [form, setForm] = useState<ShippingForm>(EMPTY_SHIPPING_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ShippingForm, boolean>>>({});
  const [attempted, setAttempted] = useState(false);
  const [methodId, setMethodId] = useState<ShippingMethod["id"]>("standard");
  const [submitting, setSubmitting] = useState(false);
  const [order, setOrder] = useState<PlacedOrder | null>(null);
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  if (order) return <Confirmation order={order} />;

  const method = SHIPPING_METHODS.find((m) => m.id === methodId) ?? SHIPPING_METHODS[0];
  const shipping = shippingCost(method, subtotal);
  const errorList = FIELD_ORDER.filter((field) => errors[field]).map((field) => ({ field, message: errors[field] as string }));

  const onChange = (field: keyof ShippingForm) => (event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const next = { ...form, [field]: event.target.value } as ShippingForm;
    setForm(next);
    if (touched[field] || attempted) {
      setErrors((prev) => ({ ...prev, [field]: validateField(field, next), ...(field === "country" ? { postal: validateField("postal", next) } : {}) }));
    }
  };

  const onBlur = (field: keyof ShippingForm) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: validateField(field, form) }));
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = validateForm(form);
    setErrors(next);
    setAttempted(true);
    if (Object.values(next).some(Boolean)) {
      requestAnimationFrame(() => errorSummaryRef.current?.focus());
      return;
    }
    setSubmitting(true);
    await delay(1200);
    setOrder({ number: makeOrderNumber(), form, method, lines, subtotal, shipping });
    clear();
    scrollToY(lenis, 0);
  };

  const field = (name: keyof ShippingForm) => ({
    id: fieldId(name),
    name,
    value: form[name],
    onChange: onChange(name),
    onBlur: onBlur(name),
    error: errors[name],
  });

  if (lines.length === 0) {
    return (
      <div className="container-page pb-24 pt-10">
        <Seo title="Checkout" description="Demo checkout. No payment is taken." noindex />
        <div className="mx-auto flex max-w-xl flex-col items-center rounded-card bg-card px-6 py-16 text-center ring-1 ring-line">
          <span className="grid size-16 place-items-center rounded-full bg-sand text-3xl text-forest">
            <PiShoppingBagOpen aria-hidden />
          </span>
          <h1 className="mt-5 text-display-md">Nothing to check out yet.</h1>
          <p className="mt-3 text-muted">Your cart is empty. Add a press and come back.</p>
          <Button to="/shop" variant="primary" className="mt-8">
            Shop all products
          </Button>
        </div>
      </div>
    );
  }

  const isUS = form.country === "US";

  return (
    <>
      <Seo title="Checkout" description="Demo checkout. No payment is taken." noindex />
      <div className="container-page pb-24 pt-6 lg:pt-10">
        <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Cart", to: "/cart" }, { label: "Checkout" }]} />
        <h1 className="mt-4 text-display-xl">Checkout</h1>
        <div className="mt-6 max-w-3xl">
          <DemoNotice />
        </div>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_26rem] lg:gap-14">
          <form noValidate onSubmit={onSubmit} className="space-y-10" aria-describedby={attempted && errorList.length ? "co-errors-title" : undefined}>
            {attempted && errorList.length > 0 && (
              <div ref={errorSummaryRef} tabIndex={-1} role="alert" className="rounded-card bg-clay/10 p-5 ring-1 ring-clay-deep outline-none">
                <h2 id="co-errors-title" className="font-medium text-clay-deep">
                  Please fix {errorList.length === 1 ? "1 field" : `${errorList.length} fields`} to continue
                </h2>
                <ul className="mt-2 space-y-1 text-sm">
                  {errorList.map(({ field: name, message }) => (
                    <li key={name}>
                      <a
                        href={`#${fieldId(name)}`}
                        onClick={(event) => {
                          event.preventDefault();
                          const input = document.getElementById(fieldId(name));
                          input?.scrollIntoView({ block: "center" });
                          input?.focus({ preventScroll: true });
                        }}
                        className="inline-flex min-h-8 items-center underline underline-offset-4"
                      >
                        {message}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <fieldset className="space-y-4">
              <legend className="font-display text-display-sm">Contact</legend>
              <InputField {...field("email")} label="Email" type="email" autoComplete="email" inputMode="email" placeholder="you@example.com" />
            </fieldset>

            <fieldset className="grid gap-4 sm:grid-cols-2">
              <legend className="mb-4 font-display text-display-sm">Shipping address</legend>
              <InputField {...field("firstName")} label="First name" autoComplete="given-name" />
              <InputField {...field("lastName")} label="Last name" autoComplete="family-name" />
              <InputField {...field("address1")} label="Street address" autoComplete="address-line1" className="sm:col-span-2" />
              <InputField {...field("address2")} label="Apartment, suite, etc." optional autoComplete="address-line2" className="sm:col-span-2" />
              <InputField {...field("city")} label="City" autoComplete="address-level2" />
              <SelectField
                {...field("country")}
                label="Country"
                autoComplete="country"
                options={[
                  { value: "US", label: "United States" },
                  { value: "CA", label: "Canada" },
                ]}
              />
              <InputField {...field("region")} label={isUS ? "State" : "Province"} autoComplete="address-level1" />
              <InputField
                {...field("postal")}
                label={isUS ? "ZIP code" : "Postal code"}
                autoComplete="postal-code"
                inputMode={isUS ? "numeric" : "text"}
              />
              <InputField
                {...field("phone")}
                label="Phone"
                optional
                type="tel"
                autoComplete="tel"
                hint="Only used if the courier needs to reach you."
                className="sm:col-span-2"
              />
            </fieldset>

            <fieldset>
              <legend className="mb-4 font-display text-display-sm">Shipping method</legend>
              <div className="space-y-3">
                {SHIPPING_METHODS.map((option) => {
                  const cost = shippingCost(option, subtotal);
                  return (
                    <label
                      key={option.id}
                      className={cn(
                        "flex min-h-16 cursor-pointer items-center gap-4 rounded-2xl bg-card px-5 py-3 ring-1 transition-shadow",
                        option.id === methodId ? "ring-2 ring-ink" : "ring-line hover:ring-ink/50",
                      )}
                    >
                      <input
                        type="radio"
                        name="shipping-method"
                        value={option.id}
                        checked={option.id === methodId}
                        onChange={() => setMethodId(option.id)}
                        className="size-5 accent-ink"
                      />
                      <span className="flex-1">
                        <span className="block font-medium">{option.label}</span>
                        <span className="block text-sm text-muted-2">{option.eta}</span>
                      </span>
                      <span className="text-sm font-medium">{cost === 0 ? "Free" : formatPrice(cost)}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <section aria-labelledby="payment-title">
              <h2 id="payment-title" className="font-display text-display-sm">
                Payment
              </h2>
              <div className="mt-4 rounded-card bg-sand/70 p-6 ring-1 ring-line">
                <p className="flex items-center gap-2 font-medium">
                  <PiLockSimple aria-hidden className="text-lg text-forest" />
                  Payment is turned off in this demo
                </p>
                <p className="mt-2 text-sm text-muted">
                  We never ask for card details and no payment is taken. Placing the order simply shows a confirmation screen.
                </p>
                <div className="mt-5 grid gap-3 opacity-60 sm:grid-cols-[2fr_1fr_1fr]" aria-hidden>
                  {["Card number", "Expiry", "CVC"].map((label) => (
                    <div key={label} className="rounded-xl bg-card px-4 py-3 text-sm text-muted-2 ring-1 ring-line">
                      {label}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <div>
              <Button type="submit" variant="accent" size="lg" className="w-full" disabled={submitting}>
                {submitting ? (
                  <>
                    <PiCircleNotch aria-hidden className="animate-spin text-base" />
                    Placing order
                  </>
                ) : (
                  `Place order · ${formatPrice(subtotal + shipping)}`
                )}
              </Button>
              <p className="mt-3 text-center text-xs text-muted-2" aria-live="polite">
                {submitting ? "Placing your demo order…" : "You won't be charged. This is a demo store."}
              </p>
            </div>
          </form>

          <aside aria-labelledby="co-summary-title" className="rounded-card bg-card p-6 ring-1 ring-line lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
            <h2 id="co-summary-title" className="font-display text-display-sm">
              Order summary
            </h2>
            <div className="mt-4">
              <Summary lines={lines} subtotal={subtotal} shipping={shipping} methodLabel={method.label} />
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
