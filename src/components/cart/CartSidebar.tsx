import { AnimatePresence, motion } from "framer-motion";
import { useMemo } from "react";
import {
  calcLinePrice,
  useCart,
  DELIVERY_FEE,
  FREE_DELIVERY_THRESHOLD,
} from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { useUI } from "../../context/UIContext";
import { formatPrice } from "../../data/menuItems";
import { Button } from "../ui/Button";

/** Deterministic "zone lookup" so the same address always resolves the same way in a demo. */
function estimateDelivery(address: string): { etaMinutes: number; inZone: boolean } {
  const trimmed = address.trim();
  if (!trimmed) return { etaMinutes: 0, inZone: true };
  const hash = trimmed
    .toLowerCase()
    .split("")
    .reduce((a, c) => a + c.charCodeAt(0), 0);
  const inZone = hash % 11 !== 0;
  const etaMinutes = 20 + (hash % 21);
  return { etaMinutes, inZone };
}

export function CartSidebar() {
  const {
    cartOpen,
    closeCart,
    openCheckout,
  } = useUI();
  const {
    items,
    updateQuantity,
    removeItem,
    subtotal,
    pointsDiscount,
    deliveryFee,
    total,
    applyPoints,
    setApplyPoints,
    orderType,
    setOrderType,
    deliveryAddress,
    setDeliveryAddress,
  } = useCart();
  const { currentUser } = useAuth();
  const delivery = useMemo(
    () => estimateDelivery(deliveryAddress),
    [deliveryAddress],
  );

  return (
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[210] bg-espresso/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />
          <motion.aside
            role="dialog"
            aria-label="Shopping cart"
            className="fixed right-0 top-0 z-[211] flex h-full w-full max-w-md flex-col border-l border-border bg-charcoal shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
          >
            <header className="flex items-center justify-between border-b border-border p-6">
              <h2 className="font-display text-2xl text-cream">Your Cart</h2>
              <button
                type="button"
                onClick={closeCart}
                className="text-2xl text-muted hover:text-gold"
                aria-label="Close cart"
              >
                ×
              </button>
            </header>

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <p className="text-center text-muted">Your cart is empty</p>
              ) : (
                <ul className="space-y-6" role="list">
                  {items.map((item) => (
                    <li key={item.cartId} className="flex gap-4 border-b border-border pb-4">
                      <div className="flex-1">
                        <p className="font-display text-lg text-cream">{item.name}</p>
                        <p className="text-xs text-muted">
                          {item.customizations.size} · {item.customizations.milk} ·{" "}
                          {item.customizations.sugar}
                          {item.customizations.extras.length > 0 &&
                            ` · ${item.customizations.extras.join(", ")}`}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <button
                            type="button"
                            className="h-8 w-8 border border-border text-gold"
                            onClick={() =>
                              updateQuantity(item.cartId, item.quantity - 1)
                            }
                            aria-label="Decrease"
                          >
                            −
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            type="button"
                            className="h-8 w-8 border border-border text-gold"
                            onClick={() =>
                              updateQuantity(item.cartId, item.quantity + 1)
                            }
                            aria-label="Increase"
                          >
                            +
                          </button>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-gold">
                          {formatPrice(
                            calcLinePrice(
                              item.price,
                              item.customizations,
                              item.quantity,
                            ),
                          )}
                        </p>
                        <button
                          type="button"
                          className="mt-2 text-xs text-red-400"
                          onClick={() => removeItem(item.cartId)}
                        >
                          Remove
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <footer className="border-t border-border p-6">
                <div className="mb-4 flex gap-2">
                  {(["dine_in", "takeaway", "delivery"] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setOrderType(t)}
                      className={`flex-1 min-h-[44px] text-xs uppercase ${
                        orderType === t
                          ? "bg-gold text-espresso"
                          : "border border-border text-muted"
                      }`}
                    >
                      {t === "dine_in"
                        ? "Dine In"
                        : t === "takeaway"
                          ? "Takeaway"
                          : "Delivery"}
                    </button>
                  ))}
                </div>
                {orderType === "delivery" && (
                  <div className="mb-4">
                    <input
                      type="text"
                      placeholder="Delivery address or postcode"
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      className="w-full border border-border bg-espresso/50 p-3 text-sm text-cream input-glow"
                    />
                    {deliveryAddress.trim() && (
                      <p
                        className={`mt-2 text-xs ${
                          delivery.inZone ? "text-emerald-400" : "text-red-400"
                        }`}
                        role="status"
                      >
                        {delivery.inZone
                          ? `In delivery zone — arrives in ~${delivery.etaMinutes} min`
                          : "Outside our delivery zone — try Takeaway instead"}
                      </p>
                    )}
                    <p className="mt-1 text-xs text-muted">
                      {formatPrice(DELIVERY_FEE)} delivery fee · free over{" "}
                      {formatPrice(FREE_DELIVERY_THRESHOLD)}
                    </p>
                  </div>
                )}
                {currentUser && (
                  <label className="mb-4 flex items-center gap-2 text-sm text-muted">
                    <input
                      type="checkbox"
                      checked={applyPoints}
                      onChange={(e) => setApplyPoints(e.target.checked)}
                      className="accent-gold"
                    />
                    Apply points (100pts = €1 off)
                  </label>
                )}
                <div className="space-y-1 text-sm">
                  <div className="flex justify-between text-muted">
                    <span>Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  {pointsDiscount > 0 && (
                    <div className="flex justify-between text-emerald-400">
                      <span>Points discount</span>
                      <span>−{formatPrice(pointsDiscount)}</span>
                    </div>
                  )}
                  {orderType === "delivery" && (
                    <div className="flex justify-between text-muted">
                      <span>Delivery fee</span>
                      <span>{deliveryFee === 0 ? "Free" : formatPrice(deliveryFee)}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-display text-xl text-gold">
                    <span>Total</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>
                <Button
                  className="mt-4 w-full"
                  disabled={
                    orderType === "delivery" &&
                    (!deliveryAddress.trim() || !delivery.inZone)
                  }
                  onClick={() => {
                    closeCart();
                    openCheckout();
                  }}
                >
                  Proceed to Checkout
                </Button>
              </footer>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
