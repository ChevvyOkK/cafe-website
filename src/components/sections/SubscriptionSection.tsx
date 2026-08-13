import { motion } from "framer-motion";
import { useAuth } from "../../context/AuthContext";
import { useUI } from "../../context/UIContext";
import { VIEWPORT_REVEAL } from "../../lib/motion";
import { Button } from "../ui/Button";

const PLANS = [
  {
    name: "Starter",
    emoji: "☕",
    price: "€19.90",
    perks: ["4 specialty coffees/month", "10% off all orders", "Monthly brew guide"],
    featured: false,
  },
  {
    name: "Regular",
    emoji: "⭐",
    price: "€34.90",
    perks: ["8 specialty coffees/month", "15% off all orders", "Priority table booking", "Exclusive member events"],
    featured: true,
    badge: "Most Popular",
  },
  {
    name: "Connoisseur",
    emoji: "👑",
    price: "€59.90",
    perks: ["Unlimited drip coffees", "25% off all orders", "Monthly cupping session", "Free guest pass monthly", 'Name on our "Members Wall"'],
    featured: false,
  },
];

export function SubscriptionSection() {
  const { isAuthenticated } = useAuth();
  const { openAuth, showToast } = useUI();

  const subscribe = () => {
    if (!isAuthenticated) {
      openAuth();
      return;
    }
    showToast("Welcome to the Coffee Club!", "success");
  };

  return (
    <section className="section-padding bg-espresso px-6 md:px-10">
      <div className="mx-auto max-w-7xl text-center">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={VIEWPORT_REVEAL}>
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Coffee Club</p>
          <h2 className="mt-4 font-display text-4xl text-cream md:text-5xl">
            Join the Brew & Co Coffee Club
          </h2>
        </motion.div>
        <div className="mt-14 grid gap-8 lg:grid-cols-3 lg:items-center">
          {PLANS.map((plan, i) => (
            <motion.article
              key={plan.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_REVEAL}
              transition={{ delay: i * 0.08 }}
              className={`relative border p-8 transition-all duration-300 hover:-translate-y-1 ${
                plan.featured
                  ? "scale-105 border-gold bg-charcoal shadow-[0_0_40px_rgba(201,168,76,0.15)] lg:z-10"
                  : "border-border bg-charcoal/50 hover:border-gold/50"
              }`}
            >
              {plan.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gold px-3 py-1 text-xs font-semibold text-espresso">
                  {plan.badge}
                </span>
              )}
              <span className="text-3xl">{plan.emoji}</span>
              <h3 className="mt-4 font-display text-2xl text-cream">{plan.name}</h3>
              <p className="mt-2 font-display text-3xl text-gold">{plan.price}<span className="text-sm text-muted">/mo</span></p>
              <ul className="mt-6 space-y-2 text-left text-sm text-muted" role="list">
                {plan.perks.map((p) => (
                  <li key={p}>✓ {p}</li>
                ))}
              </ul>
              <Button className="mt-8 w-full" variant={plan.featured ? "primary" : "outline"} onClick={subscribe}>
                Subscribe
              </Button>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
