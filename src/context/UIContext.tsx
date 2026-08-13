import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { MenuItem } from "../data/menuItems";

interface UIContextValue {
  authModalOpen: boolean;
  openAuth: () => void;
  closeAuth: () => void;
  bookingOpen: boolean;
  openBooking: () => void;
  closeBooking: () => void;
  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  customizeItem: MenuItem | null;
  openCustomize: (item: MenuItem) => void;
  closeCustomize: () => void;
  checkoutOpen: boolean;
  openCheckout: () => void;
  closeCheckout: () => void;
  searchOpen: boolean;
  setSearchOpen: (v: boolean) => void;
  shortcutsOpen: boolean;
  setShortcutsOpen: (v: boolean) => void;
  giftCardOpen: boolean;
  openGiftCard: () => void;
  closeGiftCard: () => void;
  highlightMenuId: string | null;
  setHighlightMenuId: (id: string | null) => void;
  toast: { message: string; type: "info" | "success" | "error" } | null;
  showToast: (message: string, type?: "info" | "success" | "error") => void;
  clearToast: () => void;
}

const UIContext = createContext<UIContextValue | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [customizeItem, setCustomizeItem] = useState<MenuItem | null>(null);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [giftCardOpen, setGiftCardOpen] = useState(false);
  const [highlightMenuId, setHighlightMenuId] = useState<string | null>(null);
  const [toast, setToast] = useState<UIContextValue["toast"]>(null);

  const showToast = useCallback(
    (message: string, type: "info" | "success" | "error" = "info") => {
      setToast({ message, type });
      setTimeout(() => setToast(null), 3000);
    },
    [],
  );

  const value = useMemo(
    () => ({
      authModalOpen,
      openAuth: () => setAuthModalOpen(true),
      closeAuth: () => setAuthModalOpen(false),
      bookingOpen,
      openBooking: () => setBookingOpen(true),
      closeBooking: () => setBookingOpen(false),
      cartOpen,
      openCart: () => setCartOpen(true),
      closeCart: () => setCartOpen(false),
      customizeItem,
      openCustomize: setCustomizeItem,
      closeCustomize: () => setCustomizeItem(null),
      checkoutOpen,
      openCheckout: () => setCheckoutOpen(true),
      closeCheckout: () => setCheckoutOpen(false),
      searchOpen,
      setSearchOpen,
      shortcutsOpen,
      setShortcutsOpen,
      giftCardOpen,
      openGiftCard: () => setGiftCardOpen(true),
      closeGiftCard: () => setGiftCardOpen(false),
      highlightMenuId,
      setHighlightMenuId,
      toast,
      showToast,
      clearToast: () => setToast(null),
    }),
    [
      authModalOpen,
      bookingOpen,
      cartOpen,
      customizeItem,
      checkoutOpen,
      searchOpen,
      shortcutsOpen,
      giftCardOpen,
      highlightMenuId,
      toast,
      showToast,
    ],
  );

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI(): UIContextValue {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI must be used within UIProvider");
  return ctx;
}
