import { motion } from "framer-motion";
import { useMemo } from "react";
import { menuItems, formatPrice } from "../../data/menuItems";
import { useUI } from "../../context/UIContext";
import { VIEWPORT_REVEAL } from "../../lib/motion";
import { Button } from "../ui/Button";

function getTimeSlot(): "morning" | "lunch" | "afternoon" {
  const h = new Date().getHours();
  if (h < 11) return "morning";
  if (h < 15) return "lunch";
  return "afternoon";
}

const FEATURED: Record<string, string[]> = {
  morning: ["butter-croissant", "banana-bread", "cappuccino"],
  lunch: ["avocado-toast", "flat-white", "v60-pour-over"],
  afternoon: ["almond-cake", "cold-brew", "matcha-latte"],
};

const TITLES = {
  morning: "Morning Menu",
  lunch: "Lunch Picks",
  afternoon: "Afternoon Treats",
};

export function LiveMenuBoard() {
  const slot = getTimeSlot();
  const { openCustomize } = useUI();
  const featured = useMemo(
    () =>
      FEATURED[slot]
        .map((id) => menuItems.find((m) => m.id === id))
        .filter(Boolean),
    [slot],
  );

  return (
    <section className="section-padding bg-[#1a1208] px-6 md:px-10">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_REVEAL}
          className="rounded border border-amber-500/30 bg-gradient-to-b from-amber-950/40 to-espresso p-8 shadow-[0_0_60px_rgba(201,168,76,0.08)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="shimmer-hover inline-block border border-amber-400/50 bg-amber-500/10 px-3 py-1 text-[0.65rem] uppercase tracking-[0.25em] text-amber-300">
                Seasonal Special
              </span>
              <h2 className="mt-4 font-display text-4xl text-amber-100">
                Today&apos;s Specials
              </h2>
              <p className="text-amber-200/70">{TITLES[slot]}</p>
            </div>
            <p className="font-display text-6xl text-amber-500/20" aria-hidden="true">
              ☕
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featured.map((item) =>
              item ? (
                <article
                  key={item.id}
                  className="border border-amber-500/20 bg-espresso/60 p-6"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-40 w-full object-cover"
                    loading="lazy"
                  />
                  <h3 className="mt-4 font-display text-xl text-amber-100">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm text-amber-200/60">
                    {item.shortDescription}
                  </p>
                  <p className="mt-2 text-gold">{formatPrice(item.price)}</p>
                  <Button
                    className="mt-4 w-full"
                    onClick={() => openCustomize(item)}
                  >
                    Order Now
                  </Button>
                </article>
              ) : null,
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
