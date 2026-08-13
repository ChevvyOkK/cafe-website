import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { KEYS } from "../../lib/storage";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem(KEYS.cookies)) setVisible(true);
  }, []);

  const save = (value: string) => {
    localStorage.setItem(KEYS.cookies, value);
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Cookie consent"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 40 }}
          className="fixed bottom-0 left-0 right-0 z-[200] border-t border-border bg-charcoal p-4 md:p-6"
        >
          <div className="mx-auto flex max-w-5xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="text-sm text-muted">
              We use cookies to enhance your experience.
            </p>
            <div className="flex flex-wrap gap-2">
              <button type="button" className="min-h-[44px] bg-gold px-6 text-xs font-semibold text-espresso" onClick={() => save("all")}>
                Accept All
              </button>
              <button type="button" className="min-h-[44px] border border-border px-6 text-xs text-cream" onClick={() => save("essential")}>
                Decline
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
