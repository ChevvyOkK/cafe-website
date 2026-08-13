import { motion } from "framer-motion";
import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useUI } from "../context/UIContext";
import type { Order, Reservation } from "../types";
import { KEYS, loadJson, saveJson } from "../lib/storage";
import { LOCATIONS } from "../data/cafeInfo";
import { getTier, getNextTier, getTierProgress } from "../lib/loyalty";
import { formatPrice, menuItems } from "../data/menuItems";
import { VIEWPORT_REVEAL } from "../lib/motion";
import { Button } from "../components/ui/Button";
type Tab = "overview" | "orders" | "preferences" | "loyalty";

export function ProfilePage() {
  const { currentUser, isAuthenticated, updateProfile, logout } = useAuth();
  const { showToast } = useUI();
  const [tab, setTab] = useState<Tab>("overview");
  const [prefs, setPrefs] = useState(currentUser?.preferences);

  if (!isAuthenticated || !currentUser) {
    return <Navigate to="/" replace />;
  }

  const tier = getTier(currentUser.loyaltyPoints);
  const next = getNextTier(currentUser.loyaltyPoints);
  const progress = getTierProgress(currentUser.loyaltyPoints);
  const orders = loadJson<Order[]>(KEYS.orders, []).filter(
    (o) => o.userId === currentUser.id,
  );
  const reservations = loadJson<Reservation[]>(KEYS.reservations, []).filter(
    (r) => r.userId === currentUser.id,
  );

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  const favoriteItem =
    menuItems.find((m) => m.id === currentUser.favoriteOrders[0])?.name ??
    "Flat White";

  const savePrefs = () => {
    if (prefs) {
      updateProfile({ preferences: prefs });
      showToast("Preferences saved", "success");
    }
  };

  const redeem = (cost: number, label: string) => {
    if (currentUser.loyaltyPoints < cost) {
      showToast("Not enough points", "error");
      return;
    }
    updateProfile({
      loyaltyPoints: currentUser.loyaltyPoints - cost,
    });
    showToast(`Redeemed: ${label}`, "success");
  };

  const cancelReservation = (id: string) => {
    const all = loadJson<Reservation[]>(KEYS.reservations, []);
    saveJson(
      KEYS.reservations,
      all.map((r) =>
        r.id === id ? { ...r, status: "cancelled" as const } : r,
      ),
    );
    showToast("Reservation cancelled", "info");
  };

  const handlePhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      updateProfile({ photoDataUrl: reader.result as string });
    };
    reader.readAsDataURL(file);
  };

  const tabs: { id: Tab; label: string }[] = [
    { id: "overview", label: "Overview" },
    { id: "orders", label: "My Orders" },
    { id: "preferences", label: "Preferences" },
    { id: "loyalty", label: "Loyalty & Rewards" },
  ];

  return (
    <div className="min-h-screen bg-espresso pt-24 text-cream">
      <div className="mx-auto max-w-6xl px-6 pb-24">
        <Link to="/" className="text-sm text-gold hover:underline">← Home</Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-[280px_1fr]">
          <aside className="border border-border p-6 text-center">
            <div className="mx-auto flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-gold font-display text-3xl text-espresso">
              {currentUser.photoDataUrl ? (
                <img src={currentUser.photoDataUrl} alt="" className="h-full w-full object-cover" />
              ) : (
                currentUser.avatar
              )}
            </div>
            <label className="mt-3 block cursor-pointer text-xs text-gold underline">
              Upload photo
              <input type="file" accept="image/*" className="sr-only" onChange={handlePhoto} />
            </label>
            <h1 className="mt-4 font-display text-2xl">{currentUser.name}</h1>
            <p className="text-xs text-muted">
              Member since {new Date(currentUser.joinedAt).toLocaleDateString("en-US")}
            </p>
            <p className="mt-4 text-lg">
              {tier.emoji} {tier.label}
            </p>
            <div className="mt-2 h-2 overflow-hidden rounded bg-charcoal">
              <div className="h-full bg-gold transition-all" style={{ width: `${progress}%` }} />
            </div>
            {next && (
              <p className="mt-1 text-xs text-muted">
                {next.min - currentUser.loyaltyPoints} pts to {next.label}
              </p>
            )}
            <button
              type="button"
              onClick={logout}
              className="mt-6 text-xs text-red-400 hover:underline"
            >
              Sign Out
            </button>
          </aside>

          <div>
            <div className="flex flex-wrap gap-2 border-b border-border">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`min-h-[44px] px-4 text-sm uppercase tracking-wider ${
                    tab === t.id ? "border-b-2 border-gold text-gold" : "text-muted"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <motion.div
              className="mt-8"
              key={tab}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_REVEAL}
            >
              {tab === "overview" && (
                <>
                  <h2 className="font-display text-3xl">
                    {greeting}, {currentUser.name.split(" ")[0]} ☀️
                  </h2>
                  <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {[
                      { label: "Total Orders", value: String(orders.length) },
                      { label: "Loyalty Points", value: String(currentUser.loyaltyPoints) },
                      { label: "Favorite Item", value: favoriteItem },
                      {
                        label: "Member Since",
                        value: new Date(currentUser.joinedAt).getFullYear().toString(),
                      },
                    ].map((s) => (
                      <div key={s.label} className="border border-border p-4">
                        <p className="text-2xl font-display text-gold">{s.value}</p>
                        <p className="text-xs text-muted">{s.label}</p>
                      </div>
                    ))}
                  </div>
                  <h3 className="mt-10 text-xs uppercase tracking-wider text-gold">
                    Upcoming Reservations
                  </h3>
                  {reservations.filter((r) => r.status === "upcoming").length === 0 ? (
                    <p className="mt-2 text-muted">No upcoming bookings</p>
                  ) : (
                    reservations
                      .filter((r) => r.status === "upcoming")
                      .map((r) => (
                        <div key={r.id} className="mt-2 flex justify-between border border-border p-3 text-sm">
                          <span>
                            {LOCATIONS.find((l) => l.id === r.locationId)?.name ?? LOCATIONS[0].name} — {r.date} {r.time} · {r.guests} guests
                          </span>
                          <button type="button" className="text-red-400" onClick={() => cancelReservation(r.id)}>Cancel</button>
                        </div>
                      ))
                  )}
                </>
              )}

              {tab === "orders" && (
                <ul className="space-y-4" role="list">
                  {orders.length === 0 ? (
                    <p className="text-muted">No orders yet</p>
                  ) : (
                    orders.map((o) => (
                      <li key={o.id} className="flex flex-wrap items-center justify-between gap-4 border border-border p-4">
                        <div>
                          <p className="text-gold">#{o.id}</p>
                          <p className="text-sm text-muted">
                            {new Date(o.createdAt).toLocaleString("en-US")}
                          </p>
                          <p className="text-sm">{o.items.map((i) => i.name).join(", ")}</p>
                        </div>
                        <div className="text-right">
                          <span className={`text-xs uppercase ${
                            o.status === "completed" ? "text-emerald-400" : "text-amber-400"
                          }`}>
                            {o.status.replace("_", " ")}
                          </span>
                          <p className="font-display text-xl">{formatPrice(o.total)}</p>
                          <Link to={`/order/${o.id}`} className="text-xs text-gold">Track</Link>
                        </div>
                      </li>
                    ))
                  )}
                </ul>
              )}

              {tab === "preferences" && prefs && (
                <div className="max-w-md space-y-4">
                  <label className="block text-sm text-gold">Preferred milk
                    <select
                      value={prefs.milkType}
                      onChange={(e) => setPrefs({ ...prefs, milkType: e.target.value })}
                      className="mt-1 w-full border border-border bg-charcoal p-3"
                    >
                      {["Regular", "Oat", "Almond", "Soy", "Coconut"].map((m) => (
                        <option key={m}>{m}</option>
                      ))}
                    </select>
                  </label>
                  <label className="block text-sm text-gold">Sugar level
                    <select
                      value={prefs.sugarLevel}
                      onChange={(e) => setPrefs({ ...prefs, sugarLevel: e.target.value })}
                      className="mt-1 w-full border border-border bg-charcoal p-3"
                    >
                      {["None", "Low", "Medium", "Sweet"].map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </label>
                  <label className="block text-sm text-gold">Favorite category
                    <select
                      value={prefs.favoriteCategory}
                      onChange={(e) => setPrefs({ ...prefs, favoriteCategory: e.target.value })}
                      className="mt-1 w-full border border-border bg-charcoal p-3"
                    >
                      {["Espresso", "Slow Bar", "Bakery"].map((c) => (
                        <option key={c}>{c}</option>
                      ))}
                    </select>
                  </label>
                  {[
                    ["emailPromotions", "Email promotions"],
                    ["birthdayOffer", "Birthday offer"],
                    ["newMenuItems", "New menu items"],
                  ].map(([key, label]) => (
                    <label key={key} className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={!!prefs[key as keyof typeof prefs]}
                        onChange={(e) =>
                          setPrefs({ ...prefs, [key]: e.target.checked })
                        }
                        className="accent-gold"
                      />
                      {label}
                    </label>
                  ))}
                  <Button onClick={savePrefs}>Save Preferences</Button>
                </div>
              )}

              {tab === "loyalty" && (
                <>
                  <p className="font-display text-6xl text-gold">
                    {currentUser.loyaltyPoints}
                  </p>
                  <p className="text-muted">loyalty points</p>
                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    {[
                      { pts: 100, reward: "Free Coffee" },
                      { pts: 200, reward: "Free Pastry" },
                      { pts: 500, reward: "20% Off Your Order" },
                      { pts: 1000, reward: "Free Tasting Experience" },
                    ].map((r) => (
                      <div key={r.pts} className="border border-border p-4">
                        <p className="font-display text-gold">{r.pts} pts</p>
                        <p className="text-sm">{r.reward}</p>
                        <Button
                          variant="outline"
                          className="mt-3 w-full"
                          onClick={() => redeem(r.pts, r.reward)}
                        >
                          Redeem
                        </Button>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
