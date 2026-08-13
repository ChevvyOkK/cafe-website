import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { User, UserPreferences } from "../types";
import {
  KEYS,
  generateId,
  getInitials,
  hashPassword,
  loadJson,
  saveJson,
  verifyPassword,
} from "../lib/storage";

interface AuthContextValue {
  currentUser: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  addLoyaltyPoints: (points: number) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function loadUsers(): User[] {
  return loadJson<User[]>(KEYS.users, []);
}

function saveUsers(users: User[]): void {
  saveJson(KEYS.users, users);
}

const defaultPreferences = (): UserPreferences => ({
  milkType: "Oat",
  sugarLevel: "Low",
  favoriteCategory: "Espresso",
  emailPromotions: true,
  birthdayOffer: true,
  newMenuItems: true,
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const sessionId = localStorage.getItem(KEYS.session);
    if (!sessionId) return null;
    const users = loadUsers();
    return users.find((u) => u.id === sessionId) ?? null;
  });

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(KEYS.session, currentUser.id);
      const users = loadUsers();
      const idx = users.findIndex((u) => u.id === currentUser.id);
      if (idx >= 0) {
        users[idx] = currentUser;
        saveUsers(users);
      }
    } else {
      localStorage.removeItem(KEYS.session);
    }
  }, [currentUser]);

  const login = useCallback(async (email: string, password: string) => {
    const users = loadUsers();
    const user = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase(),
    );
    if (!user || !verifyPassword(password, user.password)) return false;
    setCurrentUser(user);
    return true;
  }, []);

  const register = useCallback(
    async (name: string, email: string, password: string) => {
      const users = loadUsers();
      if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
        return false;
      }
      const user: User = {
        id: generateId("user"),
        name,
        email,
        password: hashPassword(password),
        avatar: getInitials(name),
        joinedAt: new Date().toISOString(),
        loyaltyPoints: 50,
        favoriteOrders: [],
        preferences: defaultPreferences(),
      };
      users.push(user);
      saveUsers(users);
      setCurrentUser(user);
      return true;
    },
    [],
  );

  const logout = useCallback(() => setCurrentUser(null), []);

  const updateProfile = useCallback((data: Partial<User>) => {
    setCurrentUser((prev) => (prev ? { ...prev, ...data } : null));
  }, []);

  const addLoyaltyPoints = useCallback((points: number) => {
    setCurrentUser((prev) =>
      prev
        ? {
            ...prev,
            loyaltyPoints: Math.max(0, prev.loyaltyPoints + points),
          }
        : null,
    );
  }, []);

  const value = useMemo(
    () => ({
      currentUser,
      isAuthenticated: !!currentUser,
      login,
      register,
      logout,
      updateProfile,
      addLoyaltyPoints,
    }),
    [
      currentUser,
      login,
      register,
      logout,
      updateProfile,
      addLoyaltyPoints,
    ],
  );

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
