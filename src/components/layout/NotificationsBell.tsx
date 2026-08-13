import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNotifications } from "../../context/NotificationsContext";

export function NotificationsBell() {
  const { isAuthenticated } = useAuth();
  const { notifications, unreadCount, markAllRead, markRead } = useNotifications();
  const [open, setOpen] = useState(false);

  if (!isAuthenticated) return null;

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="relative flex h-11 w-11 items-center justify-center text-cream hover:text-gold"
        aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ""}`}
      >
        🔔
        {unreadCount > 0 && (
          <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-gold px-1 text-[0.6rem] font-bold text-espresso">
            {unreadCount}
          </span>
        )}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute right-0 top-full z-50 mt-2 w-80 border border-border bg-charcoal shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-2">
              <span className="text-xs uppercase tracking-wider text-gold">Notifications</span>
              <button type="button" className="text-xs text-muted hover:text-gold" onClick={markAllRead}>
                Mark all read
              </button>
            </div>
            <ul className="max-h-64 overflow-y-auto" role="list">
              {notifications.map((n, i) => (
                <motion.li
                  key={n.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`border-b border-border px-4 py-3 text-sm ${
                    n.read ? "text-muted" : "text-cream"
                  }`}
                >
                  <button type="button" className="text-left" onClick={() => markRead(n.id)}>
                    {n.message}
                  </button>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
