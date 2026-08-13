import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Notification } from "../types";
import { KEYS, generateId, loadJson, saveJson } from "../lib/storage";
import { useAuth } from "./AuthContext";

interface NotificationsContextValue {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (message: string) => void;
  markAllRead: () => void;
  markRead: (id: string) => void;
}

const NotificationsContext = createContext<NotificationsContextValue | null>(
  null,
);

export function NotificationsProvider({ children }: { children: ReactNode }) {
  const { currentUser } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>(() =>
    loadJson(KEYS.notifications, []),
  );

  useEffect(() => {
    saveJson(KEYS.notifications, notifications);
  }, [notifications]);

  useEffect(() => {
    if (currentUser && notifications.length === 0) {
      const seed: Notification[] = [
        {
          id: generateId("n"),
          message: "Welcome to Brew & Co! You earned 50 welcome points.",
          read: false,
          createdAt: new Date().toISOString(),
        },
        {
          id: generateId("n"),
          message: "New seasonal drink available — try our V60 Pour Over.",
          read: false,
          createdAt: new Date().toISOString(),
        },
      ];
      setNotifications(seed);
    }
  }, [currentUser]);

  const addNotification = useCallback((message: string) => {
    setNotifications((prev) => [
      {
        id: generateId("n"),
        message,
        read: false,
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
  }, []);

  const markAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const markRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const value = useMemo(
    () => ({
      notifications,
      unreadCount,
      addNotification,
      markAllRead,
      markRead,
    }),
    [notifications, unreadCount, addNotification, markAllRead, markRead],
  );

  return (
    <NotificationsContext.Provider value={value}>
      {children}
    </NotificationsContext.Provider>
  );
}

export function useNotifications(): NotificationsContextValue {
  const ctx = useContext(NotificationsContext);
  if (!ctx) {
    throw new Error("useNotifications must be used within NotificationsProvider");
  }
  return ctx;
}
