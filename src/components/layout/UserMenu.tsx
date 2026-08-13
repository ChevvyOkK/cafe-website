import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { scrollToSection } from "../../lib/utils";

export function UserMenu() {
  const { currentUser, logout } = useAuth();
  const [open, setOpen] = useState(false);

  if (!currentUser) return null;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-gold font-semibold text-espresso"
        aria-expanded={open}
        aria-haspopup="true"
        aria-label="Account menu"
      >
        {currentUser.photoDataUrl ? (
          <img src={currentUser.photoDataUrl} alt="" className="h-full w-full object-cover" />
        ) : (
          currentUser.avatar
        )}
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute right-0 top-full z-50 mt-2 min-w-[180px] border border-border bg-charcoal py-2 shadow-xl"
            role="menu"
          >
            {[
              { label: "My Profile", to: "/profile" },
              { label: "My Orders", to: "/profile", hash: "orders" },
              { label: "Loyalty Points", to: "/profile", hash: "loyalty" },
              { label: "Wishlist", action: () => scrollToSection("menu") },
            ].map((item) => (
              <li key={item.label} role="none">
                {item.to ? (
                  <Link
                    to={item.to}
                    className="block px-4 py-2 text-sm text-cream hover:bg-gold-dim hover:text-gold"
                    role="menuitem"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <button
                    type="button"
                    className="w-full px-4 py-2 text-left text-sm text-cream hover:bg-gold-dim"
                    role="menuitem"
                    onClick={() => {
                      item.action?.();
                      setOpen(false);
                    }}
                  >
                    {item.label}
                  </button>
                )}
              </li>
            ))}
            <li role="none">
              <button
                type="button"
                className="w-full px-4 py-2 text-left text-sm text-red-400"
                role="menuitem"
                onClick={() => {
                  logout();
                  setOpen(false);
                }}
              >
                Sign Out
              </button>
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
