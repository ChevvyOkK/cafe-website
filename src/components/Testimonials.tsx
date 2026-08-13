import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { TESTIMONIALS } from "../data/testimonials";
import { VIEWPORT_REVEAL } from "../lib/motion";
import { SectionHeader } from "./ui/SectionHeader";

function Stars() {
  return (
    <span className="text-gold" aria-label="5 out of 5 stars">
      ★★★★★
    </span>
  );
}

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % TESTIMONIALS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [paused]);

  const visible = [
    TESTIMONIALS[index % TESTIMONIALS.length],
    TESTIMONIALS[(index + 1) % TESTIMONIALS.length],
    TESTIMONIALS[(index + 2) % TESTIMONIALS.length],
  ];

  return (
    <section
      className="section-padding bg-cream px-6 text-espresso md:px-10"
      aria-label="Guest testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          dark
          centered
          label="Reviews"
          title="What our guests say"
        />

        <motion.div
          className="hidden gap-6 lg:grid lg:grid-cols-3"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_REVEAL}
        >
          <AnimatePresence mode="wait">
            {visible.map((t) => (
              <motion.article
                key={`${t.id}-${index}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
                className="border border-espresso/10 bg-white/60 p-8 shadow-sm"
              >
                <Stars />
                <blockquote className="mt-4 font-display text-xl leading-snug text-espresso">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <footer className="mt-6 text-sm text-muted">
                  — {t.name}, {t.city}
                </footer>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="lg:hidden">
          <AnimatePresence mode="wait">
            <motion.article
              key={TESTIMONIALS[index].id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="border border-espresso/10 bg-white/60 p-8"
            >
              <Stars />
              <blockquote className="mt-4 font-display text-2xl text-espresso">
                &ldquo;{TESTIMONIALS[index].quote}&rdquo;
              </blockquote>
              <footer className="mt-6 text-sm text-muted">
                — {TESTIMONIALS[index].name}, {TESTIMONIALS[index].city}
              </footer>
            </motion.article>
          </AnimatePresence>
        </div>

        <div
          className="mt-8 flex justify-center gap-2"
          role="tablist"
          aria-label="Testimonial slides"
        >
          {TESTIMONIALS.map((t, i) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Go to testimonial ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`h-2 min-w-[44px] rounded-full transition-all duration-300 ${
                i === index ? "w-8 bg-gold" : "w-2 bg-espresso/20"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
