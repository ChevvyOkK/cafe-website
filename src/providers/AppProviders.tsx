import type { ReactNode } from "react";
import { AuthProvider } from "../context/AuthContext";
import { CartProvider } from "../context/CartContext";
import { NotificationsProvider } from "../context/NotificationsContext";
import { ThemeProvider } from "../context/ThemeContext";
import { UIProvider } from "../context/UIContext";
import { WishlistProvider } from "../context/WishlistContext";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <AuthProvider>
        <UIProvider>
          <WishlistProvider>
            <CartProvider>
              <NotificationsProvider>{children}</NotificationsProvider>
            </CartProvider>
          </WishlistProvider>
        </UIProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
