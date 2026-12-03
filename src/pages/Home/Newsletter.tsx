import { useId, useState, type FormEvent } from "react";
import { AnimatePresence, m } from "motion/react";
import { PiCheckBold, PiCircleNotch } from "react-icons/pi";
import Reveal from "../../components/ui/Reveal";
import { delay } from "../../lib/format";
import { cn } from "../../lib/cn";
import { EASE } from "../../lib/motion";
import { notify } from "../../lib/toast";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(value: string): string | null {
  if (!value.trim()) return "Enter your email address.";
  if (!EMAIL.test(value.trim())) return "That email doesn't look right. Check for typos.";
  return null;
}

type Status = "idle" | "loading" | "done";

/** Newsletter sign-up with inline validation, a loading state and a success toast (no network). */
export default function Newsletter() {
  const id = useId();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<Status>("idle");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched(true);
    const problem = validate(email);
    setError(problem);
    if (problem) {
      document.getElementById(`${id}-email`)?.focus();
      return;
    }
    setStatus("loading");
    await delay(900);
    setStatus("done");
    notify.success("You're on the list", { description: "Watch your inbox for first dibs on new gear." });
  };

  return (
    <section aria-labelledby={`${id}-title`} className="bg-sand py-20 lg:py-24">
      <Reveal className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="eyebrow text-clay-deep">Newsletter</p>
          <h2 id={`${id}-title`} className="mt-4 text-display-xl">
            Never miss a <em>drop.</em>
          </h2>
          <p className="mt-4 max-w-md text-muted">
            Be the first to know about new gear, fresh brew guides and members-only deals. One email a month, tops.
          </p>
        </div>

        <div className="min-h-[8.5rem]">
          <AnimatePresence mode="wait" initial={false}>
            {status === "done" ? (
              <m.div
                key="done"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } }}
                className="flex items-start gap-4 rounded-card bg-card p-6"
                role="status"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-forest text-card">
                  <PiCheckBold aria-hidden />
                </span>
                <div>
                  <p className="font-display text-display-sm">You&rsquo;re on the list.</p>
                  <p className="mt-1 text-sm text-muted">
                    We&rsquo;ll write to <strong className="font-medium text-ink">{email.trim()}</strong>. This is a demo, so
                    no email will actually be sent.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setStatus("idle");
                      setEmail("");
                      setTouched(false);
                    }}
                    className="label mt-3 inline-flex min-h-11 items-center underline underline-offset-4"
                  >
                    Use another email
                  </button>
                </div>
              </m.div>
            ) : (
              <m.form key="form" noValidate onSubmit={onSubmit} exit={{ opacity: 0, transition: { duration: 0.2 } }}>
                <label htmlFor={`${id}-email`} className="label text-muted">
                  Email address
                </label>
                <div
                  className={cn(
                    "mt-3 flex items-center gap-2 rounded-full bg-card p-1.5 ring-1 transition-shadow focus-within:ring-2",
                    error && touched ? "ring-clay-deep focus-within:ring-clay-deep" : "ring-line focus-within:ring-ink",
                  )}
                >
                  <input
                    id={`${id}-email`}
                    type="email"
                    name="email"
                    autoComplete="email"
                    inputMode="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      if (touched) setError(validate(event.target.value));
                    }}
                    aria-invalid={!!error && touched}
                    aria-describedby={`${id}-hint`}
                    className="h-12 min-w-0 flex-1 bg-transparent px-4 outline-none placeholder:text-muted-2"
                  />
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="label inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-ink px-6 text-card transition-colors hover:bg-forest disabled:cursor-wait disabled:opacity-80"
                  >
                    {status === "loading" ? (
                      <>
                        <PiCircleNotch aria-hidden className="animate-spin text-base" />
                        Signing up
                      </>
                    ) : (
                      "Sign up"
                    )}
                  </button>
                </div>
                <p
                  id={`${id}-hint`}
                  aria-live="polite"
                  className={cn("mt-3 min-h-5 px-4 text-sm", error && touched ? "text-clay-deep" : "text-muted-2")}
                >
                  {error && touched ? error : "No spam. Unsubscribe anytime."}
                </p>
              </m.form>
            )}
          </AnimatePresence>
        </div>
      </Reveal>
    </section>
  );
}
