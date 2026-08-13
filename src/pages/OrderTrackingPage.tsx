import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { Order } from "../types";
import { KEYS, loadJson } from "../lib/storage";
import { VIEWPORT_REVEAL } from "../lib/motion";
import { useAuth } from "../context/AuthContext";
import { useNotifications } from "../context/NotificationsContext";
import { useUI } from "../context/UIContext";
import { addReview, hasReviewedOrder } from "../lib/reviews";
import { Button } from "../components/ui/Button";

const STAGES = [
  "Order Received",
  "Brewing",
  "Ready",
  "Collected",
];

function StarPicker({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex gap-1" role="radiogroup" aria-label="Rating">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          role="radio"
          aria-checked={value === n}
          aria-label={`${n} star${n > 1 ? "s" : ""}`}
          onClick={() => onChange(n)}
          className={`min-h-[36px] min-w-[36px] text-2xl leading-none ${
            n <= value ? "text-gold" : "text-border"
          }`}
        >
          ★
        </button>
      ))}
    </div>
  );
}

function ReviewForm({ order }: { order: Order }) {
  const { currentUser, addLoyaltyPoints } = useAuth();
  const { addNotification } = useNotifications();
  const { showToast } = useUI();
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(() => hasReviewedOrder(order.id));

  const uniqueItems = useMemo(() => {
    const seen = new Map<string, string>();
    order.items.forEach((i) => seen.set(i.menuItemId, i.name));
    return [...seen.entries()];
  }, [order.items]);

  if (submitted) {
    return (
      <div className="mt-10 border border-emerald-500/30 bg-emerald-500/5 p-6 text-center text-emerald-300">
        Thanks for rating your order! ☕
      </div>
    );
  }

  const canSubmit = uniqueItems.every(([id]) => (ratings[id] ?? 0) > 0);

  const submit = () => {
    uniqueItems.forEach(([id]) => {
      addReview(id, order.id, ratings[id], comment, currentUser?.name ?? "Guest");
    });
    if (currentUser) addLoyaltyPoints(10);
    addNotification("Thanks for your feedback — +10 loyalty points");
    showToast("Review submitted, thank you!", "success");
    setSubmitted(true);
  };

  return (
    <div className="mt-10 border border-border p-6">
      <h2 className="font-display text-xl text-gold">Rate your order</h2>
      <p className="mt-1 text-sm text-muted">
        Help other guests — and earn 10 loyalty points.
      </p>
      <div className="mt-6 space-y-4">
        {uniqueItems.map(([id, name]) => (
          <div key={id} className="flex items-center justify-between gap-4">
            <span className="text-sm text-cream">{name}</span>
            <StarPicker
              value={ratings[id] ?? 0}
              onChange={(v) => setRatings((r) => ({ ...r, [id]: v }))}
            />
          </div>
        ))}
      </div>
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Tell us more (optional)"
        rows={3}
        className="mt-4 w-full resize-none border border-border bg-espresso/50 p-3 text-sm text-cream input-glow"
      />
      <Button className="mt-4 w-full" disabled={!canSubmit} onClick={submit}>
        Submit Review
      </Button>
    </div>
  );
}

export function OrderTrackingPage() {
  const { orderId } = useParams();
  const [order, setOrder] = useState<Order | null>(null);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const orders = loadJson<Order[]>(KEYS.orders, []);
    const found = orders.find((o) => o.id === orderId);
    setOrder(found ?? null);
    setStage(found?.trackingStage ?? 0);
  }, [orderId]);

  useEffect(() => {
    if (!order || stage >= 3) return;
    const timers = [
      setTimeout(() => setStage(1), 8000),
      setTimeout(() => setStage(2), 18000),
      setTimeout(() => setStage(3), 28000),
    ];
    return () => timers.forEach(clearTimeout);
  }, [order, stage]);

  useEffect(() => {
    if (stage > 0 && order) {
      const orders = loadJson<Order[]>(KEYS.orders, []);
      const idx = orders.findIndex((o) => o.id === order.id);
      if (idx >= 0) {
        orders[idx] = { ...orders[idx], trackingStage: stage };
        localStorage.setItem(KEYS.orders, JSON.stringify(orders));
      }
    }
  }, [stage, order]);

  if (!order) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-espresso text-cream">
        <p>Order not found. <Link to="/" className="text-gold">Go home</Link></p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-espresso px-6 py-24 text-cream">
      <div className="mx-auto max-w-lg">
        <Link to="/" className="text-sm text-gold hover:underline">← Back</Link>
        <motion.h1
          className="mt-6 font-display text-4xl text-gold"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_REVEAL}
        >
          Track Order
        </motion.h1>
        <p className="mt-2 text-muted">#{order.id}</p>

        <ol className="mt-12 space-y-8" role="list">
          {STAGES.map((label, i) => (
            <li key={label} className="flex items-center gap-4">
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-full border-2 text-lg ${
                  i <= stage
                    ? "border-gold bg-gold text-espresso"
                    : "border-border text-muted"
                }`}
              >
                {i <= stage ? "✓" : i + 1}
              </span>
              <div className="flex-1">
                <p className={i <= stage ? "text-cream" : "text-muted"}>{label}</p>
                {i === stage && i < 3 && (
                  <motion.div
                    className="mt-2 h-1 overflow-hidden rounded bg-charcoal"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <motion.div
                      className="h-full bg-gold"
                      initial={{ width: "0%" }}
                      animate={{ width: "100%" }}
                      transition={{ duration: 8, ease: "linear" }}
                    />
                  </motion.div>
                )}
              </div>
            </li>
          ))}
        </ol>

        {stage >= 3 && <ReviewForm order={order} />}
      </div>
    </div>
  );
}
