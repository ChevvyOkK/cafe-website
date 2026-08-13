import { Navbar } from "../Navbar";
import { CustomCursor } from "../CustomCursor";
import { AuthModal } from "../auth/AuthModal";
import { CartSidebar } from "../cart/CartSidebar";
import { CustomizeDrawer } from "../cart/CustomizeDrawer";
import { CheckoutModal } from "../cart/CheckoutModal";
import { ReservationModal } from "../reservation/ReservationModal";
import { Toast } from "../ui/Toast";
import { WaitTimeWidget } from "../widgets/WaitTimeWidget";
import { SoundPlayer } from "../widgets/SoundPlayer";
import { CookieBanner } from "../widgets/CookieBanner";
import { KeyboardShortcutsModal, ShortcutsHint } from "../widgets/KeyboardShortcuts";
import { useKeyboardShortcuts } from "../../hooks/useKeyboardShortcuts";
import { useLenis } from "../../hooks/useLenis";

export function AppShell({ children }: { children: React.ReactNode }) {
  useLenis();
  useKeyboardShortcuts();

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[9999] focus:bg-gold focus:px-4 focus:py-2 focus:text-espresso"
      >
        Skip to main content
      </a>
      <CustomCursor />
      <Navbar />
      <main id="main-content" className="page-enter">
        {children}
      </main>
      <AuthModal />
      <CartSidebar />
      <CustomizeDrawer />
      <CheckoutModal />
      <ReservationModal />
      <Toast />
      <WaitTimeWidget />
      <SoundPlayer />
      <CookieBanner />
      <KeyboardShortcutsModal />
      <ShortcutsHint />
    </>
  );
}
