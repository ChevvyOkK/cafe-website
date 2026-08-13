import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { calcLinePrice, useCart } from "../../context/CartContext";
import { useUI } from "../../context/UIContext";
import type { CartCustomizations, CartSize } from "../../types";
import { formatPrice } from "../../data/menuItems";
import { Button } from "../ui/Button";

const SIZES: CartSize[] = ["Small", "Regular", "Large"];
const MILKS = ["Regular", "Oat", "Almond", "Soy", "Coconut"];
const SUGARS = ["None", "Low", "Medium", "Sweet"];
const EXTRAS = [
  "Extra shot",
  "Vanilla syrup",
  "Caramel drizzle",
  "Whipped cream",
];

export function CustomizeDrawer() {
  const { customizeItem, closeCustomize, openCart } = useUI();
  const { addItem } = useCart();
  const [size, setSize] = useState<CartSize>("Regular");
  const [milk, setMilk] = useState("Regular");
  const [sugar, setSugar] = useState("Low");
  const [extras, setExtras] = useState<string[]>([]);
  const [notes, setNotes] = useState("");
  const [qty, setQty] = useState(1);

  const customizations: CartCustomizations = useMemo(
    () => ({ size, milk, sugar, extras, notes }),
    [size, milk, sugar, extras, notes],
  );

  const lineTotal = customizeItem
    ? calcLinePrice(customizeItem.price, customizations, qty)
    : 0;

  const handleAdd = () => {
    if (!customizeItem) return;
    addItem(
      customizeItem.id,
      customizeItem.name,
      customizeItem.price,
      customizations,
      qty,
    );
    closeCustomize();
    openCart();
  };

  const toggleExtra = (e: string) => {
    setExtras((prev) =>
      prev.includes(e) ? prev.filter((x) => x !== e) : [...prev, e],
    );
  };

  return (
    <AnimatePresence>
      {customizeItem && (
        <>
          <motion.div
            className="fixed inset-0 z-[220] bg-espresso/70"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCustomize}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="customize-title"
            className="fixed bottom-0 left-0 right-0 z-[221] max-h-[85vh] overflow-y-auto border-t border-gold bg-charcoal p-6 shadow-2xl md:left-auto md:right-0 md:max-w-lg md:border-l"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
          >
            <h2 id="customize-title" className="font-display text-2xl text-cream">
              {customizeItem.name}
            </h2>
            <img
              src={customizeItem.image}
              alt=""
              className="mt-4 h-32 w-full object-cover"
            />

            <fieldset className="mt-6 border-none">
              <legend className="mb-2 text-xs uppercase tracking-wider text-gold">
                Size
              </legend>
              <div className="flex flex-wrap gap-2">
                {SIZES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`min-h-[44px] px-4 text-sm ${
                      size === s
                        ? "bg-gold text-espresso"
                        : "border border-border text-muted"
                    }`}
                  >
                    {s}
                    {s === "Small" && " −€0.30"}
                    {s === "Large" && " +€0.50"}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-4 border-none">
              <legend className="mb-2 text-xs uppercase tracking-wider text-gold">
                Milk
              </legend>
              <div className="flex flex-wrap gap-2">
                {MILKS.map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMilk(m)}
                    className={`min-h-[44px] px-3 text-sm ${
                      milk === m ? "bg-gold text-espresso" : "border border-border text-muted"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-4 border-none">
              <legend className="mb-2 text-xs uppercase tracking-wider text-gold">
                Sugar
              </legend>
              <div className="flex flex-wrap gap-2">
                {SUGARS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSugar(s)}
                    className={`min-h-[44px] px-3 text-sm ${
                      sugar === s ? "bg-gold text-espresso" : "border border-border text-muted"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-4 border-none">
              <legend className="mb-2 text-xs uppercase tracking-wider text-gold">
                Extras
              </legend>
              {EXTRAS.map((e) => (
                <label key={e} className="mb-2 flex min-h-[44px] items-center gap-2 text-sm text-muted">
                  <input
                    type="checkbox"
                    checked={extras.includes(e)}
                    onChange={() => toggleExtra(e)}
                    className="accent-gold"
                  />
                  {e}
                </label>
              ))}
            </fieldset>

            <label className="mt-4 block text-xs uppercase tracking-wider text-gold">
              Special notes
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="mt-2 w-full border border-border bg-espresso/50 p-3 text-sm text-cream input-glow"
                rows={2}
              />
            </label>

            <div className="mt-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  className="flex h-11 w-11 items-center justify-center border border-border text-gold"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="text-lg text-cream">{qty}</span>
                <button
                  type="button"
                  className="flex h-11 w-11 items-center justify-center border border-border text-gold"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
              <p className="font-display text-2xl text-gold">
                {formatPrice(lineTotal)}
              </p>
            </div>

            <Button className="mt-6 w-full" onClick={handleAdd}>
              Add to Cart
            </Button>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
