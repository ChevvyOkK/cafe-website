import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";
import { useNotifications } from "../../context/NotificationsContext";
import { useUI } from "../../context/UIContext";
import { formatPrice } from "../../data/menuItems";
import { FloatingInput } from "../ui/FloatingInput";
import { Button } from "../ui/Button";
import { CheckmarkSvg } from "../ui/CheckmarkSvg";

export function CheckoutModal() {
  const { checkoutOpen, closeCheckout, showToast } = useUI();
  const { items, total, placeOrder } = useCart();
  const { currentUser } = useAuth();
  const { addNotification } = useNotifications();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [name, setName] = useState(currentUser?.name ?? "");
  const [email, setEmail] = useState(currentUser?.email ?? "");
  const [phone, setPhone] = useState("");

  const handlePlace = () => {
    setLoading(true);
    setTimeout(() => {
      const order = placeOrder();
      if (order) {
        setOrderId(order.id);
        setStep(4);
        addNotification(`Your order ${order.id} is being prepared ☕`);
        showToast("+50 loyalty points earned!", "success");
      }
      setLoading(false);
    }, 800);
  };

  const handleClose = () => {
    closeCheckout();
    setStep(1);
    setOrderId("");
  };

  if (!checkoutOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[230] flex items-center justify-center p-4">
        <motion.div
          className="absolute inset-0 bg-espresso/80 backdrop-blur-sm"
          onClick={handleClose}
        />
        <motion.div
          role="dialog"
          aria-modal="true"
          className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto border border-border bg-charcoal p-6"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {step < 4 && (
            <p className="mb-4 text-xs uppercase tracking-wider text-gold">
              Step {step} of 3
            </p>
          )}

          {step === 1 && (
            <>
              <h2 className="font-display text-2xl text-cream">Order Summary</h2>
              <ul className="mt-4 space-y-2 text-sm text-muted">
                {items.map((i) => (
                  <li key={i.cartId}>
                    {i.quantity}× {i.name}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-gold">Total: {formatPrice(total)}</p>
              <Button className="mt-6 w-full" onClick={() => setStep(2)}>
                Continue
              </Button>
            </>
          )}

          {step === 2 && (
            <>
              <h2 className="font-display text-2xl text-cream">Your Details</h2>
              <div className="mt-4 space-y-3">
                <FloatingInput label="Name" value={name} onChange={(e) => setName(e.target.value)} required />
                <FloatingInput label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <FloatingInput label="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
              </div>
              <Button className="mt-6 w-full" onClick={() => setStep(3)}>
                Continue to Payment
              </Button>
            </>
          )}

          {step === 3 && (
            <>
              <h2 className="font-display text-2xl text-cream">Payment</h2>
              <p className="mt-2 text-xs text-muted">UI only — no real charges</p>
              <div className="mt-4 space-y-3">
                <FloatingInput label="Card number" placeholder="4242 4242 4242 4242" />
                <div className="grid grid-cols-2 gap-3">
                  <FloatingInput label="Expiry" placeholder="MM/YY" />
                  <FloatingInput label="CVV" placeholder="123" />
                </div>
                <FloatingInput label="Name on card" />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <button type="button" className="min-h-[44px] border border-border text-xs text-muted" onClick={() => showToast("Apple Pay — Coming soon", "info")}>
                  Apple Pay
                </button>
                <button type="button" className="min-h-[44px] border border-border text-xs text-muted" onClick={() => showToast("Google Pay — Coming soon", "info")}>
                  Google Pay
                </button>
              </div>
              <Button className="mt-6 w-full" disabled={loading} onClick={handlePlace}>
                {loading ? "Processing…" : `Pay ${formatPrice(total)}`}
              </Button>
            </>
          )}

          {step === 4 && (
            <div className="text-center">
              <CheckmarkSvg />
              <h2 className="mt-4 font-display text-3xl text-gold">Order Confirmed!</h2>
              <p className="mt-2 text-cream">#{orderId}</p>
              <p className="mt-2 text-muted">Estimated time: 12–15 minutes</p>
              <p className="mt-4 text-sm text-emerald-400">+50 loyalty points earned</p>
              <Button
                className="mt-6 w-full"
                onClick={() => {
                  handleClose();
                  navigate(`/order/${orderId}`);
                }}
              >
                Track Your Order
              </Button>
            </div>
          )}

          {step < 4 && (
            <button type="button" className="mt-4 w-full text-xs text-muted" onClick={handleClose}>
              Cancel
            </button>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
