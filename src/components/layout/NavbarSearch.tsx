import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useRef, useState } from "react";
import { menuItems, formatPrice } from "../../data/menuItems";
import { useUI } from "../../context/UIContext";
import { scrollToSection } from "../../lib/utils";

export function NavbarSearch() {
  const { searchOpen, setSearchOpen, setHighlightMenuId } = useUI();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return menuItems.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.shortDescription.toLowerCase().includes(q),
    );
  }, [query]);

  const select = (id: string) => {
    setHighlightMenuId(id);
    setSearchOpen(false);
    setQuery("");
    scrollToSection("menu");
    setTimeout(() => setHighlightMenuId(null), 3000);
  };

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          className="absolute left-0 right-0 top-full border-b border-border bg-espresso px-6 py-4 shadow-lg"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
        >
          <input
            ref={inputRef}
            type="search"
            placeholder="Search menu…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full max-w-xl border border-border bg-charcoal px-4 py-3 text-cream input-glow"
            aria-label="Search menu"
            autoFocus
          />
          {results.length > 0 && (
            <ul className="mt-2 max-h-60 overflow-y-auto" role="listbox">
              {results.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    role="option"
                    className="flex w-full items-center gap-3 px-2 py-2 text-left hover:bg-gold-dim"
                    onClick={() => select(item.id)}
                  >
                    <img src={item.image} alt="" className="h-10 w-10 object-cover" />
                    <span className="flex-1 text-sm text-cream">{item.name}</span>
                    <span className="text-sm text-gold">{formatPrice(item.price)}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
