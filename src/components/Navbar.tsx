import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";
import { useWishlist } from "../context/WishlistContext";
import { useUI } from "../context/UIContext";
import { useActiveSection } from "../hooks/useActiveSection";
import { cn, scrollToSection } from "../lib/utils";
import { NavbarSearch } from "./layout/NavbarSearch";
import { NotificationsBell } from "./layout/NotificationsBell";
import { UserMenu } from "./layout/UserMenu";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "menu", label: "Menu" },
  { id: "about", label: "About" },
  { id: "events", label: "Events" },
  { id: "quiz", label: "Quiz" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const active = useActiveSection();
  const { count: wishCount } = useWishlist();
  const { itemCount, cartBounce } = useCart();
  const { isAuthenticated } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { openAuth, openBooking, setSearchOpen, searchOpen, openCart } = useUI();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (id: string) => {
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <header
        className={cn(
          "fixed left-0 right-0 top-0 z-[100] transition-all duration-300",
          scrolled ? "bg-espresso shadow-[0_4px_24px_rgba(0,0,0,0.4)]" : "bg-transparent",
        )}
      >
        <nav
          className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10"
          aria-label="Main navigation"
        >
          <Link to="/" className="font-display text-2xl font-semibold text-gold">
            Brew & Co
          </Link>

          <ul className="hidden items-center gap-6 lg:flex" role="list">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => handleNav(link.id)}
                  className={cn(
                    "relative min-h-[44px] text-xs font-medium uppercase tracking-[0.14em] transition-colors",
                    active === link.id ? "text-gold" : "text-cream/80 hover:text-gold",
                  )}
                >
                  {link.label}
                  {active === link.id && (
                    <motion.span layoutId="nav-underline" className="absolute -bottom-1 left-0 right-0 h-px bg-gold" />
                  )}
                </button>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-2 lg:flex">
            <button
              type="button"
              onClick={() => setSearchOpen(!searchOpen)}
              className="flex h-11 w-11 items-center justify-center text-cream hover:text-gold"
              aria-label="Search"
            >
              🔍
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-11 w-11 items-center justify-center text-cream hover:text-gold"
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              {theme === "dark" ? "☀️" : "🌙"}
            </button>
            <NotificationsBell />
            {wishCount > 0 && (
              <span className="text-xs text-gold" aria-label={`${wishCount} wishlist items`}>
                ♥{wishCount}
              </span>
            )}
            <motion.button
              type="button"
              onClick={openCart}
              animate={cartBounce ? { scale: [1, 1.3, 1] } : {}}
              className="relative flex h-11 w-11 items-center justify-center text-cream hover:text-gold"
              aria-label={`Cart, ${itemCount} items`}
            >
              🛒
              {itemCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-gold text-[0.65rem] font-bold text-espresso">
                  {itemCount}
                </span>
              )}
            </motion.button>
            {isAuthenticated ? (
              <UserMenu />
            ) : (
              <button
                type="button"
                onClick={openAuth}
                className="min-h-[44px] px-4 text-xs uppercase tracking-wider text-cream hover:text-gold"
              >
                Sign In
              </button>
            )}
            <button
              type="button"
              onClick={openBooking}
              className="shimmer-hover btn-press min-h-[44px] border border-gold px-5 py-2 text-xs font-semibold uppercase tracking-wider text-gold hover:bg-gold hover:text-espresso"
            >
              Book a Table
            </button>
          </div>

          <button
            type="button"
            className="lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label="Menu"
          >
            <span className="text-2xl text-gold">☰</span>
          </button>
          <NavbarSearch />
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[90] bg-espresso pt-24 lg:hidden"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
          >
            <ul className="space-y-2 px-8">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleNav(link.id)}
                    className="min-h-[44px] w-full py-3 text-left font-display text-2xl text-cream"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-8 space-y-3 px-8">
              <button type="button" className="w-full min-h-[44px] border border-gold text-gold" onClick={openAuth}>
                {isAuthenticated ? "Account" : "Sign In"}
              </button>
              <button type="button" className="w-full min-h-[44px] bg-gold text-espresso" onClick={() => { openBooking(); setMobileOpen(false); }}>
                Book a Table
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
