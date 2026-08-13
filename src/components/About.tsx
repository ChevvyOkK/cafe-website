import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { useEffect, useRef } from "react";
import { IMAGES } from "../data/images";
import { VIEWPORT_REVEAL } from "../lib/motion";
import { scrollToSection } from "../lib/utils";
import { SectionHeader } from "./ui/SectionHeader";

interface StatConfig {
  label: string;
  value: number;
  suffix: string;
}

const STATS: StatConfig[] = [
  { label: "Origins explored", value: 50, suffix: "+" },
  { label: "Years of craft", value: 4, suffix: "" },
  { label: "Daily cups", value: 1200, suffix: "" },
];

function AnimatedStat({ stat }: { stat: StatConfig }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const motionValue = useMotionValue(0);
  const display = useTransform(motionValue, (v) => {
    const rounded = Math.round(v);
    if (stat.value >= 1000) {
      return `${rounded.toLocaleString("en-US")}${stat.suffix}`;
    }
    return `${rounded}${stat.suffix}`;
  });

  useEffect(() => {
    if (!inView) return;
    return animate(motionValue, stat.value, {
      duration: 2,
      ease: [0.22, 1, 0.36, 1],
    }).stop;
  }, [inView, motionValue, stat.value]);

  return (
    <div ref={ref}>
      <motion.span className="block font-display text-4xl font-semibold text-gold md:text-5xl">
        {display}
      </motion.span>
      <span className="mt-1 block text-xs uppercase tracking-[0.12em] text-muted">
        {stat.label}
      </span>
    </div>
  );
}

export function About() {
  return (
    <section
      id="about"
      className="section-padding bg-cream px-6 text-espresso md:px-10"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={VIEWPORT_REVEAL}
          transition={{ duration: 0.7 }}
        >
          <SectionHeader
            dark
            label="Our Philosophy"
            title="Coffee is a craft, not a commodity."
          />
          <p className="mb-5 font-light text-charcoal/90">
            We travel to origin — Ethiopia, Colombia, Guatemala — building
            relationships with farmers who share our obsession with quality. Every
            lot is cupped, scored, and roasted in small batches at our Berlin
            facility.
          </p>
          <p className="mb-8 font-light text-muted">
            In the cup, we chase clarity and sweetness. At the bar, we dial in
            daily, calibrate as a team, and serve every drink with a story worth
            telling.
          </p>

          <div
            className="mb-10 grid grid-cols-1 gap-8 border-t border-espresso/10 pt-10 sm:grid-cols-3"
            role="list"
            aria-label="Café statistics"
          >
            {STATS.map((stat) => (
              <AnimatedStat key={stat.label} stat={stat} />
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollToSection("contact")}
            className="group inline-flex min-h-[44px] items-center gap-2 text-sm font-medium uppercase tracking-[0.14em] text-espresso transition-colors hover:text-gold"
          >
            Meet our team
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </button>
        </motion.div>

        <motion.div
          className="relative"
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={VIEWPORT_REVEAL}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <div className="relative">
            <img
              src={IMAGES.about}
              alt="Coffee beans and brewing equipment"
              className="relative z-10 w-4/5 border-2 border-gold object-cover shadow-2xl"
              loading="lazy"
              width={800}
              height={1000}
            />
            <img
              src={IMAGES.team}
              alt="Barista preparing coffee"
              className="absolute -bottom-8 -right-4 z-20 w-3/5 border-2 border-gold object-cover shadow-xl"
              loading="lazy"
              width={500}
              height={600}
            />
            <span className="absolute -left-4 top-8 z-30 border border-gold bg-espresso px-4 py-2 font-display text-sm text-gold">
              Est. 2019
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
