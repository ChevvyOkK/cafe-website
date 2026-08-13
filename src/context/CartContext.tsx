import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CartCustomizations, CartItem, Order, OrderType } from "../types";
import { KEYS, generateId, loadJson, saveJson } from "../lib/storage";
import { useAuth } from "./AuthContext";

const SIZE_ADJUST: Record<string, number> = {
  Small: -0.3,
  Regular: 0,
  Large: 0.5,
};

const EXTRA_PRICES: Record<string, number> = {
  "Extra shot": 0.8,
  "Vanilla syrup": 0.5,
  "Caramel drizzle": 0.5,
  "Whipped cream": 0.6,
};

const MILK_PRICES: Record<string, number> = {
  Regular: 0,
  Oat: 0.4,
  Almond: 0.4,
  Soy: 0.4,
  Coconut: 0.4,
};

export const DELIVERY_FEE = 2.5;
export const FREE_DELIVERY_THRESHOLD = 25;

export function calcLinePrice(
  basePrice: number,
  customizations: CartCustomizations,
  quantity: number,
): number {
  let unit =
    basePrice +
    (SIZE_ADJUST[customizations.size] ?? 0) +
    (MILK_PRICES[customizations.milk] ?? 0);
  customizations.extras.forEach((e) => {
    unit += EXTRA_PRICES[e] ?? 0;
  });
  return Math.round(unit * quantity * 100) / 100;
}

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  pointsDiscount: number;
  deliveryFee: number;
  applyPoints: boolean;
  setApplyPoints: (v: boolean) => void;
  orderType: OrderType;
  setOrderType: (t: OrderType) => void;
  deliveryAddress: string;
  setDeliveryAddress: (a: string) => void;
  cartBounce: boolean;
  addItem: (
    menuItemId: string,
    name: string,
    basePrice: number,
    customizations: CartCustomizations,
    quantity: number,
  ) => void;
  updateQuantity: (cartId: string, quantity: number) => void;
  removeItem: (cartId: string) => void;
  clearCart: () => void;
  total: number;
  placeOrder: () => Order | null;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const { currentUser, addLoyaltyPoints } = useAuth();
  const [items, setItems] = useState<CartItem[]>(() =>
    loadJson(KEYS.cart, []),
  );
  const [applyPoints, setApplyPoints] = useState(false);
  const [orderType, setOrderType] = useState<OrderType>("dine_in");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [cartBounce, setCartBounce] = useState(false);

  useEffect(() => {
    saveJson(KEYS.cart, items);
  }, [items]);

  const subtotal = useMemo(
    () =>
      items.reduce(
        (sum, i) => sum + calcLinePrice(i.price, i.customizations, i.quantity),
        0,
      ),
    [items],
  );

  const pointsDiscount = useMemo(() => {
    if (!applyPoints || !currentUser) return 0;
    const maxDiscount = Math.floor(currentUser.loyaltyPoints / 100);
    return Math.min(maxDiscount, subtotal);
  }, [applyPoints, currentUser, subtotal]);

  const deliveryFee = useMemo(() => {
    if (orderType !== "delivery" || items.length === 0) return 0;
    return subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  }, [orderType, items.length, subtotal]);

  const total = Math.max(0, subtotal - pointsDiscount + deliveryFee);
  const itemCount = items.reduce((s, i) => s + i.quantity, 0);

  const triggerBounce = () => {
    setCartBounce(true);
    setTimeout(() => setCartBounce(false), 600);
  };

  const addItem = useCallback(
    (
      menuItemId: string,
      name: string,
      basePrice: number,
      customizations: CartCustomizations,
      quantity: number,
    ) => {
      const cartId = generateId("cart");
      setItems((prev) => [
        ...prev,
        {
          cartId,
          menuItemId,
          name,
          price: basePrice,
          quantity,
          customizations,
        },
      ]);
      triggerBounce();
    },
    [],
  );

  const updateQuantity = useCallback((cartId: string, quantity: number) => {
    if (quantity < 1) {
      setItems((prev) => prev.filter((i) => i.cartId !== cartId));
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.cartId === cartId ? { ...i, quantity } : i)),
    );
  }, []);

  const removeItem = useCallback((cartId: string) => {
    setItems((prev) => prev.filter((i) => i.cartId !== cartId));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const placeOrder = useCallback((): Order | null => {
    if (items.length === 0) return null;
    const order: Order = {
      id: generateId("BC"),
      userId: currentUser?.id,
      items: [...items],
      subtotal,
      discount: pointsDiscount,
      total,
      orderType,
      status: "in_progress",
      createdAt: new Date().toISOString(),
      deliveryAddress: orderType === "delivery" ? deliveryAddress : undefined,
      deliveryFee: orderType === "delivery" ? deliveryFee : undefined,
      pointsEarned: 50,
      trackingStage: 0,
    };
    const orders = loadJson<Order[]>(KEYS.orders, []);
    orders.unshift(order);
    saveJson(KEYS.orders, orders);

    if (currentUser) {
      const usedPts = applyPoints ? Math.floor(pointsDiscount) * 100 : 0;
      addLoyaltyPoints(50 - usedPts);
    }

    clearCart();
    setApplyPoints(false);
    return order;
  }, [
    items,
    subtotal,
    pointsDiscount,
    total,
    orderType,
    deliveryAddress,
    deliveryFee,
    currentUser,
    applyPoints,
    addLoyaltyPoints,
    clearCart,
  ]);

  const value = useMemo(
    () => ({
      items,
      itemCount,
      subtotal,
      pointsDiscount,
      deliveryFee,
      applyPoints,
      setApplyPoints,
      orderType,
      setOrderType,
      deliveryAddress,
      setDeliveryAddress,
      cartBounce,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      total,
      placeOrder,
    }),
    [
      items,
      itemCount,
      subtotal,
      pointsDiscount,
      deliveryFee,
      applyPoints,
      orderType,
      deliveryAddress,
      cartBounce,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      total,
      placeOrder,
    ],
  );

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
