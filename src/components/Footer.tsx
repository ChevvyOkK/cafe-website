import { motion } from "framer-motion";
import { useState, type FormEvent } from "react";
import { CAFE } from "../data/cafeInfo";
import { VIEWPORT_REVEAL } from "../lib/motion";
import { scrollToSection } from "../lib/utils";

const QUICK_LINKS = [
  { id: "menu", label: "Menu" },
  { id: "about", label: "About" },
  { id: "quiz", label: "Quiz" },
  { id: "contact", label: "Book a Table" },
];

const SOCIAL = [
  { label: "Instagram", href: "#" },
  { label: "Facebook", href: "#" },
  { label: "TikTok", href: "#" },
];

export function Footer() {
  const [subscribed, setSubscribed] = useState(false);

  const onNewsletter = (e: FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
  };

  return (
    <footer className="bg-espresso px-6 pt-16 pb-8 md:px-10">
      <motion.div
        className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 lg:grid-cols-4"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_REVEAL}
      >
        <div>
          <p className="font-display text-2xl text-gold">Brew & Co</p>
          <p className="mt-3 text-sm font-light text-muted">
            {CAFE.tagline}
          </p>
          <div className="mt-6 flex gap-4">
            {SOCIAL.map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="text-sm text-muted transition-colors hover:text-gold"
                aria-label={s.label}
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Quick Links
          </h3>
          <ul className="space-y-2" role="list">
            {QUICK_LINKS.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className="text-sm text-muted transition-colors hover:text-gold"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Contact
          </h3>
          <address className="space-y-2 text-sm not-italic text-muted">
            <p>{CAFE.address.street}</p>
            <p>{CAFE.address.city}</p>
            <a
              href={`tel:${CAFE.phone.replace(/\s/g, "")}`}
              className="block transition-colors hover:text-gold"
            >
              {CAFE.phone}
            </a>
            <a
              href={`mailto:${CAFE.email}`}
              className="block transition-colors hover:text-gold"
            >
              {CAFE.email}
            </a>
          </address>
        </div>

        <div>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Newsletter
          </h3>
          {subscribed ? (
            <p className="text-sm text-emerald-400">You&apos;re subscribed. Welcome!</p>
          ) : (
            <form onSubmit={onNewsletter} className="flex flex-col gap-2 sm:flex-row">
              <input
                type="email"
                required
                placeholder="your@email.com"
                aria-label="Email for newsletter"
                className="min-h-[44px] flex-1 border border-border bg-charcoal/50 px-4 text-cream input-glow"
              />
              <button
                type="submit"
                className="min-h-[44px] shrink-0 bg-gold px-5 text-xs font-semibold uppercase tracking-wider text-espresso btn-press transition-colors hover:bg-gold-light"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </motion.div>

      <div className="mx-auto mt-12 max-w-7xl border-t border-border pt-8 text-center text-xs text-muted">
        <p>
          &copy; {new Date().getFullYear()} Brew & Co. All rights reserved.
        </p>
        <p className="mt-2">Made with ☕ in Europe</p>
      </div>
    </footer>
  );
}
