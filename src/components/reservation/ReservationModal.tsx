import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNotifications } from "../../context/NotificationsContext";
import { useUI } from "../../context/UIContext";
import { LOCATIONS } from "../../data/cafeInfo";
import type { Reservation } from "../../types";
import { KEYS, generateId, loadJson, saveJson } from "../../lib/storage";
import { FloatingInput, FloatingTextarea } from "../ui/FloatingInput";
import { Button } from "../ui/Button";
import { CheckmarkSvg } from "../ui/CheckmarkSvg";

const TIME_SLOTS = [
  "08:00", "08:30", "09:00", "09:30", "10:00", "10:30",
  "11:00", "11:30", "12:00", "12:30", "13:00", "13:30",
  "14:00", "14:30", "15:00", "15:30", "16:00", "16:30",
  "17:00", "17:30", "18:00",
];

function getBookedSlots(date: string): Set<string> {
  const hash = date.split("").reduce((a, c) => a + c.charCodeAt(0), 0);
  const booked = new Set<string>();
  TIME_SLOTS.forEach((t, i) => {
    if ((hash + i) % 5 === 0) booked.add(t);
  });
  return booked;
}

export function ReservationModal() {
  const { bookingOpen, closeBooking, showToast } = useUI();
  const { currentUser, addLoyaltyPoints } = useAuth();
  const { addNotification } = useNotifications();
  const [step, setStep] = useState(1);
  const [locationId, setLocationId] = useState(LOCATIONS[0].id);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(2);
  const [seating, setSeating] = useState("Inside");
  const [name, setName] = useState(currentUser?.name ?? "");
  const [email, setEmail] = useState(currentUser?.email ?? "");
  const [phone, setPhone] = useState("");
  const [occasion, setOccasion] = useState("Regular visit");
  const [requests, setRequests] = useState("");
  const [ref, setRef] = useState("");

  const booked = useMemo(() => (date ? getBookedSlots(date) : new Set<string>()), [date]);
  const minDate = new Date().toISOString().split("T")[0];

  const confirm = () => {
    const reservation: Reservation = {
      id: generateId("BW"),
      userId: currentUser?.id,
      locationId,
      date,
      time,
      guests,
      seating,
      name,
      email,
      phone,
      occasion,
      requests,
      status: "upcoming",
      createdAt: new Date().toISOString(),
    };
    const list = loadJson<Reservation[]>(KEYS.reservations, []);
    list.unshift(reservation);
    saveJson(KEYS.reservations, list);
    setRef(reservation.id);
    setStep(4);
    if (currentUser) addLoyaltyPoints(25);
    addNotification(`Reservation confirmed for ${date} at ${time}`);
    showToast("Table booked!", "success");
  };

  const icsLink = ref
    ? `data:text/calendar;charset=utf8,${encodeURIComponent(
        `BEGIN:VCALENDAR\nBEGIN:VEVENT\nDTSTART:${date.replace(/-/g, "")}T${time.replace(":", "")}00\nSUMMARY:Brew & Co Reservation\nEND:VEVENT\nEND:VCALENDAR`,
      )}`
  : "#";

  if (!bookingOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[240] flex items-center justify-center p-4">
        <motion.div className="absolute inset-0 bg-espresso/80 backdrop-blur-sm" onClick={closeBooking} />
        <motion.div
          role="dialog"
          aria-modal="true"
          className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto border border-border bg-charcoal p-6"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          {step === 1 && (
            <>
              <h2 className="font-display text-2xl text-cream">Book a Table</h2>
              <label className="mt-4 block text-xs text-gold">Location</label>
              <select
                value={locationId}
                onChange={(e) => setLocationId(e.target.value)}
                className="mt-1 w-full border border-border bg-espresso/50 p-3 text-cream"
              >
                {LOCATIONS.map((loc) => (
                  <option key={loc.id} value={loc.id}>
                    {loc.name} · {loc.seats} seats
                  </option>
                ))}
              </select>
              <label className="mt-4 block text-xs text-gold">Date</label>
              <input
                type="date"
                min={minDate}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1 w-full border border-border bg-espresso/50 p-3 text-cream input-glow"
                required
              />
              <p className="mt-4 text-xs text-gold">Time</p>
              <div className="mt-2 grid grid-cols-4 gap-2 max-h-40 overflow-y-auto">
                {TIME_SLOTS.map((t) => {
                  const isBooked = booked.has(t);
                  return (
                    <button
                      key={t}
                      type="button"
                      disabled={isBooked}
                      onClick={() => setTime(t)}
                      className={`min-h-[44px] text-xs ${
                        isBooked
                          ? "cursor-not-allowed bg-charcoal text-muted line-through"
                          : time === t
                            ? "bg-gold text-espresso"
                            : "border border-border text-cream hover:border-gold"
                      }`}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
              <div className="mt-4 flex items-center gap-4">
                <span className="text-sm text-muted">Guests</span>
                <button type="button" className="h-10 w-10 border border-border text-gold" onClick={() => setGuests((g) => Math.max(1, g - 1))}>−</button>
                <span className="text-cream">{guests}</span>
                <button type="button" className="h-10 w-10 border border-border text-gold" onClick={() => setGuests((g) => Math.min(8, g + 1))}>+</button>
              </div>
              <select
                value={seating}
                onChange={(e) => setSeating(e.target.value)}
                className="mt-4 w-full border border-border bg-espresso/50 p-3 text-cream"
              >
                {["Inside", "Outside", "Bar", "No preference"].map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <Button className="mt-6 w-full" disabled={!date || !time} onClick={() => setStep(2)}>
                Continue
              </Button>
            </>
          )}
          {step === 2 && (
            <>
              <h2 className="font-display text-2xl text-cream">Your Details</h2>
              <div className="mt-4 space-y-3">
                <FloatingInput label="Name" value={name} onChange={(e) => setName(e.target.value)} required />
                <FloatingInput label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <FloatingInput label="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
                <label className="block text-xs text-gold">Occasion
                  <select value={occasion} onChange={(e) => setOccasion(e.target.value)} className="mt-1 w-full border border-border bg-espresso/50 p-3 text-cream">
                    {["Regular visit", "Birthday", "Anniversary", "Business meeting", "First date", "Other"].map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </label>
                <FloatingTextarea label="Special requests" value={requests} onChange={(e) => setRequests(e.target.value)} />
              </div>
              <Button className="mt-6 w-full" onClick={() => setStep(3)}>Review</Button>
            </>
          )}
          {step === 3 && (
            <>
              <h2 className="font-display text-2xl text-cream">Confirm</h2>
              <div className="mt-4 border border-border p-4 text-sm text-muted">
                <p className="text-gold">{LOCATIONS.find((l) => l.id === locationId)?.name}</p>
                <p>{date} at {time}</p>
                <p>{guests} guests · {seating}</p>
                <p>{name} · {email}</p>
                <p>{occasion}</p>
              </div>
              <a href={icsLink} download="brew-reservation.ics" className="mt-4 block text-center text-xs text-gold underline">
                Add to Google Calendar
              </a>
              <Button className="mt-6 w-full" onClick={confirm}>Confirm Booking</Button>
            </>
          )}
          {step === 4 && (
            <div className="text-center">
              <CheckmarkSvg />
              <h2 className="mt-4 font-display text-2xl text-gold">Booked!</h2>
              <p className="text-cream">#{ref}</p>
              {currentUser && <p className="mt-2 text-sm text-emerald-400">+25 loyalty points</p>}
              <a href={icsLink} download="brew-reservation.ics" className="mt-4 inline-block text-xs text-gold underline">Add to Calendar</a>
              <Button className="mt-6 w-full" onClick={closeBooking}>Done</Button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
