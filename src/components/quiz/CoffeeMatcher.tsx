import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { menuItems, formatPrice } from "../../data/menuItems";
import {
  QUIZ_QUESTIONS,
  findMenuItemById,
  getQuizRecommendation,
  type QuizAnswers,
} from "../../data/quizLogic";
import { useWishlist } from "../../context/WishlistContext";
import { VIEWPORT_REVEAL } from "../../lib/motion";
import { Button } from "../ui/Button";
import { SectionHeader } from "../ui/SectionHeader";

const INITIAL: QuizAnswers = {
  style: null,
  vibe: null,
  strength: null,
  dairy: null,
  temperature: null,
};

export function CoffeeMatcher() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>(INITIAL);
  const [showResult, setShowResult] = useState(false);
  const [direction, setDirection] = useState(1);
  const { hasItem, toggleItem } = useWishlist();

  const progress = showResult
    ? 100
    : ((step + 1) / QUIZ_QUESTIONS.length) * 100;

  const current = QUIZ_QUESTIONS[step];
  const match = showResult
    ? findMenuItemById(menuItems, getQuizRecommendation(answers))
    : undefined;

  const handleAnswer = (
    questionId: keyof QuizAnswers,
    value: NonNullable<QuizAnswers[keyof QuizAnswers]>,
  ) => {
    const next = { ...answers, [questionId]: value };
    setAnswers(next);
    setDirection(1);

    if (step < QUIZ_QUESTIONS.length - 1) {
      setStep((s) => s + 1);
    } else {
      setShowResult(true);
    }
  };

  const reset = () => {
    setAnswers(INITIAL);
    setStep(0);
    setShowResult(false);
    setDirection(-1);
  };

  return (
    <section
      id="quiz"
      className="section-padding bg-cream px-6 md:px-10"
      aria-labelledby="quiz-heading"
    >
      <div className="mx-auto max-w-2xl">
        <SectionHeader
          dark
          centered
          label="Coffee Matcher"
          title="Find Your Perfect Brew"
          description="Five quick questions. One perfect cup."
        />

        <motion.div
          className="overflow-hidden border border-espresso/10 bg-espresso p-8 shadow-2xl md:p-12"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_REVEAL}
        >
          <div
            className="mb-8 h-1 w-full overflow-hidden rounded-full bg-charcoal"
            role="progressbar"
            aria-valuenow={Math.round(progress)}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <motion.div
              className="h-full bg-gold"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>

          <AnimatePresence mode="wait" custom={direction}>
            {!showResult && current && (
              <motion.div
                key={current.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -40 }}
                transition={{ duration: 0.35 }}
              >
                <p className="mb-2 text-xs uppercase tracking-[0.2em] text-gold">
                  Question {step + 1} of {QUIZ_QUESTIONS.length}
                </p>
                <h3 className="mb-8 font-display text-2xl text-cream md:text-3xl">
                  {current.question}
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  {current.options.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => handleAnswer(current.id, opt.value)}
                      className="min-h-[44px] border border-border px-5 py-4 text-left text-sm text-cream transition-all duration-300 hover:border-gold hover:bg-gold-dim focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {showResult && match && (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", damping: 22 }}
              >
                <p className="mb-6 text-center text-xs uppercase tracking-[0.3em] text-gold">
                  Match Found!
                </p>
                <img
                  src={match.image}
                  alt={match.name}
                  className="mb-6 aspect-video w-full object-cover"
                  loading="lazy"
                />
                <h3 className="font-display text-3xl text-gold-light">
                  {match.name}
                </h3>
                <p className="mt-1 text-gold">{formatPrice(match.price)}</p>
                <p className="mt-3 text-sm text-muted">
                  Tasting notes: {match.flavorNotes.join(" · ")}
                </p>
                <p className="mt-4 text-cream/80">{match.shortDescription}</p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button
                    className="flex-1"
                    onClick={() => toggleItem(match.id)}
                    aria-pressed={hasItem(match.id)}
                  >
                    {hasItem(match.id) ? "♥ Saved" : "♥ Add to Wishlist"}
                  </Button>
                  <Button variant="ghost" className="flex-1" onClick={reset}>
                    Try another
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {step > 0 && !showResult && (
            <button
              type="button"
              onClick={() => {
                setDirection(-1);
                setStep((s) => s - 1);
              }}
              className="mt-6 text-xs uppercase tracking-[0.15em] text-muted hover:text-gold"
            >
              ← Back
            </button>
          )}
        </motion.div>
      </div>
    </section>
  );
}
