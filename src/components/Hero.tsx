import { motion } from "framer-motion";
import { IMAGES } from "../data/images";
import { EASE_OUT } from "../lib/motion";
import { scrollToSection } from "../lib/utils";
import { getSiteAggregateRating } from "../lib/reviews";
import { Button } from "./ui/Button";

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: EASE_OUT },
  },
};

function getGreeting(): string {
  const h = new Date().getHours();
  if (h < 12) return "Good Morning. Start your day right.";
  if (h < 17) return "Good Afternoon. Take a well-earned break.";
  return "Good Evening. Slow down and savour.";
}

export function Hero() {
  const { rating, count } = getSiteAggregateRating();

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
      aria-label="Welcome"
    >
      <div className="absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
        <img
          src={IMAGES.hero}
          alt=""
          className="ken-burns h-full w-full object-cover"
          fetchPriority="high"
          decoding="async"
        />
        <div className="absolute inset-0 bg-black/55" />
      </div>

      <motion.div
        className="relative z-10 mx-auto max-w-4xl px-6 py-32 text-center"
        variants={stagger}
        initial="hidden"
        animate="visible"
      >
        <motion.p
          variants={fadeUp}
          className="mb-3 text-sm font-light text-cream/90"
        >
          {getGreeting()}
        </motion.p>
        <motion.p
          variants={fadeUp}
          className="mb-6 text-[0.65rem] font-semibold uppercase tracking-[0.35em] text-gold"
        >
          Specialty Coffee · Since 2019
        </motion.p>

        <motion.p
          variants={fadeUp}
          className="mb-6 inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-espresso/40 px-4 py-1.5 text-xs text-cream/90 backdrop-blur-sm"
        >
          <span className="text-gold" aria-hidden="true">★★★★★</span>
          {rating.toFixed(1)} rating from {count.toLocaleString("en-US")} reviews across 3 locations
        </motion.p>

        <motion.h1
          variants={fadeUp}
          className="font-display text-5xl leading-[1.1] text-cream md:text-6xl lg:text-7xl"
        >
          Where Every Cup
          <br />
          Tells a Story
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="mx-auto mt-6 max-w-md text-base font-light text-cream/85 md:text-lg"
        >
          Sourced from the world&apos;s finest farms.
          <br />
          Served with intention.
        </motion.p>

        <motion.div
          variants={fadeUp}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button onClick={() => scrollToSection("menu")}>Explore Menu</Button>
          <Button variant="ghost" onClick={() => scrollToSection("about")}>
            Our Story
          </Button>
        </motion.div>
      </motion.div>

      <motion.button
        type="button"
        onClick={() => scrollToSection("menu")}
        className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-cream/60 transition-colors hover:text-gold"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        aria-label="Scroll to menu"
      >
        <span className="text-[0.6rem] uppercase tracking-[0.2em]">Scroll</span>
        <span className="bounce-arrow text-xl" aria-hidden="true">
          ↓
        </span>
      </motion.button>
    </section>
  );
}
