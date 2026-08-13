import { motion } from "framer-motion";
import { lazy, Suspense, useState, type FormEvent, type ReactNode } from "react";
import { CAFE, LOCATIONS } from "../../data/cafeInfo";
import { VIEWPORT_REVEAL } from "../../lib/motion";
import { Button } from "../ui/Button";
import { FloatingInput, FloatingTextarea } from "../ui/FloatingInput";
import { SectionHeader } from "../ui/SectionHeader";
import { OpenStatusBadge } from "./OpenStatusBadge";

const ContactMap = lazy(() =>
  import("./ContactMap").then((m) => ({ default: m.ContactMap })),
);

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [locationId, setLocationId] = useState(LOCATIONS[0].id);
  const location = LOCATIONS.find((l) => l.id === locationId) ?? LOCATIONS[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="section-padding bg-charcoal/30 px-6 md:px-10"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          label="Visit Us"
          title="We'd love to see you"
          centered
        />

        <motion.div
          className="mb-10 flex justify-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={VIEWPORT_REVEAL}
        >
          <OpenStatusBadge />
        </motion.div>

        <div className="grid gap-0 border border-border lg:grid-cols-2">
          <motion.div
            className="p-8 md:p-12"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT_REVEAL}
          >
            <div className="mb-10 space-y-6">
              <div
                className="flex flex-wrap gap-2"
                role="tablist"
                aria-label="Choose a location"
              >
                {LOCATIONS.map((loc) => (
                  <button
                    key={loc.id}
                    type="button"
                    role="tab"
                    aria-selected={locationId === loc.id}
                    onClick={() => setLocationId(loc.id)}
                    className={`min-h-[44px] px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] ${
                      locationId === loc.id
                        ? "bg-gold text-espresso"
                        : "border border-border text-muted hover:border-gold hover:text-gold"
                    }`}
                  >
                    {loc.name.replace("Brew & Co — ", "")}
                  </button>
                ))}
              </div>

              <ContactBlock label="Address">
                <p className="font-display text-xl text-cream">
                  {location.street}
                  <br />
                  {location.city}
                </p>
                <p className="mt-1 text-xs text-muted">
                  {location.seats}-seat room · {location.perks.join(" · ")}
                </p>
              </ContactBlock>
              <ContactBlock label="Phone">
                <a
                  href={`tel:${location.phone.replace(/\s/g, "")}`}
                  className="font-display text-xl text-cream transition-colors hover:text-gold"
                >
                  {location.phone}
                </a>
              </ContactBlock>
              <ContactBlock label="Email">
                <a
                  href={`mailto:${CAFE.email}`}
                  className="font-display text-xl text-cream transition-colors hover:text-gold"
                >
                  {CAFE.email}
                </a>
              </ContactBlock>

              <div>
                <h3 className="mb-3 text-xs uppercase tracking-[0.2em] text-gold">
                  Opening Hours
                </h3>
                <ul className="space-y-0" role="list">
                  {location.hours.map((row) => (
                    <li
                      key={row.label}
                      className="flex justify-between border-b border-border py-2.5 text-sm"
                    >
                      <span className="text-muted">{row.label}</span>
                      <span className="text-cream">{row.hours}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {submitted ? (
              <motion.div
                className="flex items-center gap-3 rounded border border-emerald-500/40 bg-emerald-500/10 p-6 text-emerald-300"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                role="status"
              >
                <span className="text-2xl" aria-hidden="true">
                  ✓
                </span>
                <p>Thank you! We&apos;ll be in touch shortly.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <FloatingInput label="Name" name="name" required autoComplete="name" />
                <FloatingInput
                  label="Email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                />
                <FloatingTextarea label="Message" name="message" required />
                <Button type="submit" className="w-full">
                  Send Message
                </Button>
              </form>
            )}
          </motion.div>

          <Suspense
            fallback={
              <div className="flex min-h-[320px] items-center justify-center bg-espresso text-muted lg:min-h-[560px]">
                Loading map…
              </div>
            }
          >
            <ContactMap activeLocationId={locationId} />
          </Suspense>
        </div>
      </div>
    </section>
  );
}

function ContactBlock({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div>
      <h3 className="mb-2 text-xs uppercase tracking-[0.2em] text-gold">
        {label}
      </h3>
      {children}
    </div>
  );
}
