import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Link } from "react-router";
import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { PiArrowCounterClockwise, PiArrowLeft, PiArrowRight, PiCheck, PiSparkle } from "react-icons/pi";
import { productById } from "../../data/products";
import { quizQuestions } from "../../data/quiz";
import { cn } from "../../lib/cn";
import { EASE } from "../../lib/motion";
import { priceRange } from "../../lib/product";
import { scoreQuiz, toResult } from "../../lib/quiz";
import { useQuiz } from "../../store/quiz";
import type { QuizQuestion } from "../../types";
import AddToCartButton from "../product/AddToCartButton";
import Picture from "../ui/Picture";
import Price from "../ui/Price";
import Rating from "../ui/Rating";

const ADVANCE_MS = 260;

function Result({ onRetake }: { onRetake: () => void }) {
  const result = useQuiz((s) => s.result);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const product = result ? productById.get(result.productId) : undefined;
  const runnerUp = result ? scoreQuiz(result.answers).runnerUp : undefined;

  useEffect(() => headingRef.current?.focus({ preventScroll: true }), []);

  if (!result || !product) return null;
  const [min, max] = priceRange(product);

  return (
    <div className="grid items-center gap-8 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-12">
      <div ref={imageRef} className="aspect-square overflow-hidden rounded-card bg-sand">
        <Picture
          src={product.finishes[0].images[0]}
          alt={product.shortName}
          sizes="(min-width: 768px) 40vw, calc(100vw - 4rem)"
          className="block h-full"
          imgClassName="h-full w-full object-contain p-10 mix-blend-darken"
        />
      </div>
      <div>
        <p className="eyebrow flex items-center gap-2 text-clay-deep">
          <PiSparkle aria-hidden className="text-base" />
          Your match
        </p>
        <h3 ref={headingRef} tabIndex={-1} className="mt-3 text-display-lg outline-none">
          {product.shortName}
        </h3>
        <Rating rating={product.rating} reviewCount={product.reviewCount} className="mt-3" />
        <Price price={min} max={max} compareAt={product.compareAt} className="mt-3 text-base" />
        <p className="mt-4 text-muted">{product.tagline}</p>

        {result.reasons.length > 0 && (
          <>
            <p className="label mt-6 text-muted">Why it fits</p>
            <ul className="mt-3 space-y-2">
              {result.reasons.map((reason) => (
                <li key={reason} className="flex gap-3 text-sm">
                  <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-sand text-forest">
                    <PiCheck aria-hidden className="text-xs" />
                  </span>
                  {reason}
                </li>
              ))}
            </ul>
          </>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <AddToCartButton product={product} finish={product.finishes[0].name} imageRef={imageRef} variant="compact" />
          <Link
            to={`/product/${product.slug}`}
            className="label inline-flex h-12 items-center gap-2 rounded-full px-6 ring-1 ring-ink/70 transition-colors hover:bg-ink hover:text-card"
          >
            View details
          </Link>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <button type="button" onClick={onRetake} className="label inline-flex min-h-11 items-center gap-2 underline underline-offset-4">
            <PiArrowCounterClockwise aria-hidden />
            Retake the quiz
          </button>
          {runnerUp && (
            <p className="text-muted-2">
              Also consider the{" "}
              <Link to={`/product/${runnerUp.slug}`} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-ink">
                {runnerUp.shortName}
              </Link>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

interface QuestionStepProps {
  question: QuizQuestion;
  selected?: string;
  direction: number;
  offset: number;
  /** Focus the options when this step mounts (after the previous step has left). */
  autoFocus: boolean;
  onChoose: (optionId: string, advance: boolean) => void;
}

/** One question. Mounted fresh per step, so it can take focus once it's on screen. */
function QuestionStep({ question, selected, direction, offset, autoFocus, onChoose }: QuestionStepProps) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (!autoFocus) return;
    const index = Math.max(0, question.options.findIndex((o) => o.id === selected));
    refs.current[index]?.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- mount only
  }, []);

  const onOptionKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (!["ArrowDown", "ArrowRight", "ArrowUp", "ArrowLeft"].includes(event.key)) return;
    event.preventDefault();
    const count = question.options.length;
    const forward = event.key === "ArrowDown" || event.key === "ArrowRight";
    const next = (index + (forward ? 1 : -1) + count) % count;
    onChoose(question.options[next].id, false);
    refs.current[next]?.focus();
  };

  const onNumberKey = (event: KeyboardEvent<HTMLFieldSetElement>) => {
    const n = Number(event.key);
    if (!Number.isInteger(n) || n < 1 || n > question.options.length) return;
    event.preventDefault();
    onChoose(question.options[n - 1].id, true);
    refs.current[n - 1]?.focus();
  };

  return (
    <m.fieldset
      onKeyDown={onNumberKey}
      initial={{ opacity: 0, x: direction * offset }}
      animate={{ opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE } }}
      exit={{ opacity: 0, x: -direction * offset, transition: { duration: 0.2 } }}
    >
      <legend className="font-display text-display-md">{question.prompt}</legend>
      <div role="radiogroup" aria-label={question.prompt} className="mt-6 grid gap-3 sm:grid-cols-2">
        {question.options.map((option, index) => {
          const isSelected = option.id === selected;
          const focusable = isSelected || (!selected && index === 0);
          return (
            <button
              key={option.id}
              ref={(el) => {
                refs.current[index] = el;
              }}
              type="button"
              role="radio"
              aria-checked={isSelected}
              tabIndex={focusable ? 0 : -1}
              onClick={() => onChoose(option.id, true)}
              onKeyDown={(event) => onOptionKeyDown(event, index)}
              className={cn(
                "group flex min-h-16 items-center gap-4 rounded-2xl px-5 py-4 text-left ring-1 transition-[background-color,box-shadow,color] duration-300",
                isSelected ? "bg-ink text-card ring-ink" : "bg-card text-ink ring-line hover:ring-ink",
              )}
            >
              <span
                aria-hidden
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-full text-xs font-medium",
                  isSelected ? "bg-clay text-card" : "bg-sand text-muted group-hover:bg-track",
                )}
              >
                {isSelected ? <PiCheck /> : index + 1}
              </span>
              <span className="font-medium">{option.label}</span>
              <PiArrowRight aria-hidden className={cn("ml-auto transition-opacity", isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-60")} />
            </button>
          );
        })}
      </div>
      <p className="mt-5 text-xs text-muted-2">Tip: press 1 to {question.options.length} to answer, or use the arrow keys.</p>
    </m.fieldset>
  );
}

/**
 * "Find your brewer": one question per screen with slide transitions, a progress
 * bar, Back, and keyboard support (arrows move, Enter/Space choose, 1–4 pick).
 */
export default function Quiz() {
  const saved = useQuiz((s) => s.result);
  const setResult = useQuiz((s) => s.setResult);
  const resetResult = useQuiz((s) => s.reset);
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [direction, setDirection] = useState(1);
  const [showResult, setShowResult] = useState(!!saved);
  const [interacted, setInteracted] = useState(false);
  const advanceTimer = useRef(0);

  const total = quizQuestions.length;
  const question = quizQuestions[step];
  const selected = answers[question.id];

  useEffect(() => () => window.clearTimeout(advanceTimer.current), []);

  const goNext = (nextAnswers: Record<string, string>) => {
    if (step < total - 1) {
      setDirection(1);
      setStep(step + 1);
    } else {
      setResult(toResult(nextAnswers));
      setShowResult(true);
    }
  };

  const choose = (optionId: string, advance: boolean) => {
    setInteracted(true);
    const next = { ...answers, [question.id]: optionId };
    setAnswers(next);
    window.clearTimeout(advanceTimer.current);
    if (advance) advanceTimer.current = window.setTimeout(() => goNext(next), ADVANCE_MS);
  };

  const back = () => {
    setInteracted(true);
    window.clearTimeout(advanceTimer.current);
    setDirection(-1);
    setStep((s) => Math.max(0, s - 1));
  };

  const retake = () => {
    setInteracted(true);
    resetResult();
    setAnswers({});
    setDirection(1);
    setStep(0);
    setShowResult(false);
  };

  if (showResult && saved) {
    return <Result onRetake={retake} />;
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <p className="label text-muted" aria-live="polite">
          Question {step + 1} of {total}
        </p>
        <button
          type="button"
          onClick={back}
          disabled={step === 0}
          className="label inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-ink transition-colors hover:bg-sand disabled:invisible"
        >
          <PiArrowLeft aria-hidden />
          Back
        </button>
      </div>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-track" aria-hidden>
        <m.div
          className="h-full origin-left rounded-full bg-clay"
          initial={false}
          animate={{ scaleX: (step + (selected ? 1 : 0)) / total }}
          transition={{ duration: 0.5, ease: EASE }}
        />
      </div>

      <div className="relative mt-8 min-h-[22rem] overflow-hidden sm:min-h-[16rem]">
        <AnimatePresence mode="wait" initial={false}>
          <QuestionStep
            key={question.id}
            question={question}
            selected={selected}
            direction={direction}
            offset={reduce ? 0 : 48}
            autoFocus={interacted}
            onChoose={choose}
          />
        </AnimatePresence>
      </div>
    </div>
  );
}
