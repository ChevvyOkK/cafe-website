import { motion } from "framer-motion";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useUI } from "../../context/UIContext";
import { VIEWPORT_REVEAL } from "../../lib/motion";
import { Button } from "../ui/Button";

const AMOUNTS = [15, 25, 50, 100];

export function GiftCardSection() {
  const [amount, setAmount] = useState(25);
  const [recipient, setRecipient] = useState("");
  const [message, setMessage] = useState("");
  const [delivery, setDelivery] = useState<"email" | "print">("email");
  const { isAuthenticated } = useAuth();
  const { openAuth, showToast } = useUI();

  const purchase = () => {
    if (!isAuthenticated) {
      openAuth();
      return;
    }
    showToast(`Gift card €${amount} purchased for ${recipient || "recipient"}`, "success");
  };

  return (
    <section id="gift" className="section-padding bg-cream px-6 text-espresso md:px-10">
      <div className="mx-auto max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={VIEWPORT_REVEAL}>
          <h2 className="text-center font-display text-4xl">Give the Gift of Great Coffee</h2>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {AMOUNTS.map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => setAmount(a)}
                className={`min-h-[44px] min-w-[80px] px-6 font-display text-xl ${
                  amount === a ? "bg-gold text-espresso" : "border border-espresso/20"
                }`}
              >
                €{a}
              </button>
            ))}
          </div>
          <div
            className="mx-auto mt-10 max-w-sm rounded-lg bg-gradient-to-br from-espresso via-charcoal to-espresso p-8 text-center shadow-xl"
            style={{ aspectRatio: "1.6" }}
          >
            <p className="text-xs uppercase tracking-[0.3em] text-gold">Brew & Co</p>
            <p className="mt-4 font-display text-5xl text-cream">€{amount}</p>
            <p className="mt-2 text-sm text-cream/60">Gift Card</p>
          </div>
          <div className="mt-10 space-y-4">
            <input
              placeholder="Recipient name"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              className="w-full border border-espresso/20 bg-white p-3 input-glow"
            />
            <textarea
              placeholder="Personal message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={3}
              className="w-full border border-espresso/20 bg-white p-3 input-glow"
            />
            <div className="flex gap-4">
              {(["email", "print"] as const).map((d) => (
                <label key={d} className="flex items-center gap-2 text-sm">
                  <input type="radio" name="delivery" checked={delivery === d} onChange={() => setDelivery(d)} />
                  {d === "email" ? "Email" : "Print at home"}
                </label>
              ))}
            </div>
            <Button className="w-full" onClick={purchase}>Purchase</Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
