import { motion } from "framer-motion";
import { useState } from "react";
import { EVENTS, formatEventDate } from "../../data/events";
import { LOCATIONS } from "../../data/cafeInfo";
import { useAuth } from "../../context/AuthContext";
import { useNotifications } from "../../context/NotificationsContext";
import { useUI } from "../../context/UIContext";
import { KEYS, loadJson, saveJson } from "../../lib/storage";
import { VIEWPORT_REVEAL, staggerContainer, staggerItem } from "../../lib/motion";
import { SectionHeader } from "../ui/SectionHeader";
import { Button } from "../ui/Button";
import { formatPrice } from "../../data/menuItems";

export function EventsSection() {
  const { currentUser, addLoyaltyPoints } = useAuth();
  const { addNotification } = useNotifications();
  const { openAuth, showToast } = useUI();
  const [rsvps, setRsvps] = useState<string[]>(() =>
    loadJson<string[]>(KEYS.eventRsvps, []),
  );

  const rsvp = (eventId: string, title: string) => {
    if (!currentUser) {
      openAuth();
      return;
    }
    if (rsvps.includes(eventId)) return;
    const next = [...rsvps, eventId];
    setRsvps(next);
    saveJson(KEYS.eventRsvps, next);
    addLoyaltyPoints(15);
    addNotification(`You're on the list for "${title}" — +15 loyalty points`);
    showToast("Spot reserved! Check your email for details.", "success");
  };

  return (
    <section
      id="events"
      className="section-padding bg-charcoal/30 px-6 md:px-10"
      aria-labelledby="events-heading"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          label="Events & Workshops"
          title="Learn, taste, and linger with us"
          description="Small-group sessions across our three rooms — seats are limited."
        />

        <motion.div
          className="grid gap-6 md:grid-cols-2"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_REVEAL}
        >
          {EVENTS.map((event) => {
            const location = LOCATIONS.find((l) => l.id === event.locationId);
            const going = rsvps.includes(event.id);
            const spotsLeft = going
              ? Math.max(0, event.spotsLeft - 1)
              : event.spotsLeft;

            return (
              <motion.article
                key={event.id}
                variants={staggerItem}
                className="flex flex-col justify-between border border-border bg-espresso/40 p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-2xl text-cream">{event.title}</h3>
                    <span className="shrink-0 border border-gold px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-gold">
                      {event.price === 0 ? "Free" : formatPrice(event.price)}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-muted">{event.description}</p>
                  <dl className="mt-4 space-y-1 text-xs text-muted">
                    <div className="flex justify-between border-b border-border py-1.5">
                      <dt>When</dt>
                      <dd className="text-cream">
                        {formatEventDate(event.daysFromNow)} · {event.time}
                      </dd>
                    </div>
                    <div className="flex justify-between border-b border-border py-1.5">
                      <dt>Where</dt>
                      <dd className="text-cream">{location?.name.replace("Brew & Co — ", "")}</dd>
                    </div>
                    <div className="flex justify-between py-1.5">
                      <dt>Spots left</dt>
                      <dd className="text-cream">{spotsLeft} / {event.capacity}</dd>
                    </div>
                  </dl>
                </div>
                <Button
                  variant={going ? "outline" : "primary"}
                  className="mt-6 w-full"
                  disabled={going}
                  onClick={() => rsvp(event.id, event.title)}
                >
                  {going ? "You're going ✓" : "Reserve a Spot"}
                </Button>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
