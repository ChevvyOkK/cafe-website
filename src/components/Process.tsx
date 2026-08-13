import { motion } from "framer-motion";
import { VIEWPORT_REVEAL, staggerContainer, staggerItem } from "../lib/motion";
import { SectionHeader } from "./ui/SectionHeader";

const STEPS = [
  {
    icon: "🌱",
    number: "01",
    title: "Sourcing",
    description:
      "We visit farms in Ethiopia, Colombia, and Guatemala",
  },
  {
    icon: "☕",
    number: "02",
    title: "Roasting",
    description:
      "Small-batch roasted weekly in our Berlin facility",
  },
  {
    icon: "🔬",
    number: "03",
    title: "Calibrating",
    description:
      "Every espresso dialed in daily by our head barista",
  },
  {
    icon: "🫶",
    number: "04",
    title: "Serving",
    description: "Prepared with care, served with a story",
  },
];

export function Process() {
  return (
    <section
      id="process"
      className="section-padding bg-espresso px-6 md:px-10"
      aria-labelledby="process-heading"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          label="Our Craft"
          title="From Bean to Cup"
          description="Four steps from origin to your table — each one intentional."
          centered
        />

        <div className="relative">
          <div
            className="absolute left-0 right-0 top-12 hidden h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent lg:block"
            aria-hidden="true"
          />

          <motion.ol
            className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_REVEAL}
          >
            {STEPS.map((step) => (
              <motion.li
                key={step.number}
                variants={staggerItem}
                className="relative text-center"
              >
                <div className="mx-auto mb-4 flex h-24 w-24 flex-col items-center justify-center rounded-full border border-gold/30 bg-charcoal/80">
                  <span className="text-2xl" aria-hidden="true">
                    {step.icon}
                  </span>
                  <span className="mt-1 text-[0.65rem] font-semibold text-gold">
                    {step.number}
                  </span>
                </div>
                <h3 className="font-display text-xl text-cream">{step.title}</h3>
                <p className="mt-2 text-sm font-light text-muted">
                  {step.description}
                </p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}
