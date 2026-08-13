import { useEffect } from "react";
import { useUI } from "../context/UIContext";
import { scrollToSection } from "../lib/utils";

export function useKeyboardShortcuts(): void {
  const {
    closeAuth,
    closeBooking,
    closeCart,
    closeCheckout,
    closeCustomize,
    closeGiftCard,
    openBooking,
    setSearchOpen,
    setShortcutsOpen,
    authModalOpen,
    bookingOpen,
    cartOpen,
    checkoutOpen,
    customizeItem,
    giftCardOpen,
  } = useUI();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const typing =
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable;

      if (e.key === "Escape") {
        closeAuth();
        closeBooking();
        closeCart();
        closeCheckout();
        closeCustomize();
        closeGiftCard();
        setShortcutsOpen(false);
        setSearchOpen(false);
        return;
      }

      if (typing) return;

      if (e.key === "/") {
        e.preventDefault();
        setSearchOpen(true);
        return;
      }
      if (e.key === "?" || (e.shiftKey && e.key === "/")) {
        e.preventDefault();
        setShortcutsOpen(true);
        return;
      }
      if (e.key.toLowerCase() === "m") {
        scrollToSection("menu");
        return;
      }
      if (e.key.toLowerCase() === "b") {
        openBooking();
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [
    closeAuth,
    closeBooking,
    closeCart,
    closeCheckout,
    closeCustomize,
    closeGiftCard,
    openBooking,
    setSearchOpen,
    setShortcutsOpen,
    authModalOpen,
    bookingOpen,
    cartOpen,
    checkoutOpen,
    customizeItem,
    giftCardOpen,
  ]);
}
