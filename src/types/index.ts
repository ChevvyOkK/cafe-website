export interface UserPreferences {
  milkType: string;
  sugarLevel: string;
  favoriteCategory: string;
  emailPromotions?: boolean;
  birthdayOffer?: boolean;
  newMenuItems?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  avatar: string;
  joinedAt: string;
  loyaltyPoints: number;
  favoriteOrders: string[];
  preferences: UserPreferences;
  photoDataUrl?: string;
}

export type CartSize = "Small" | "Regular" | "Large";

export interface CartCustomizations {
  size: CartSize;
  milk: string;
  sugar: string;
  extras: string[];
  notes: string;
}

export interface CartItem {
  cartId: string;
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
  customizations: CartCustomizations;
}

export type OrderStatus = "completed" | "in_progress" | "cancelled";
export type OrderType = "dine_in" | "takeaway" | "delivery";

export interface Order {
  id: string;
  userId?: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  orderType: OrderType;
  status: OrderStatus;
  createdAt: string;
  deliveryAddress?: string;
  deliveryFee?: number;
  locationId?: string;
  pointsEarned: number;
  trackingStage: number;
  reviewed?: boolean;
}

export type ReservationStatus = "upcoming" | "completed" | "cancelled";

export interface Reservation {
  id: string;
  userId?: string;
  locationId: string;
  date: string;
  time: string;
  guests: number;
  seating: string;
  name: string;
  email: string;
  phone: string;
  occasion: string;
  requests: string;
  status: ReservationStatus;
  createdAt: string;
}

export interface Notification {
  id: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface Review {
  id: string;
  menuItemId: string;
  orderId: string;
  rating: number;
  comment: string;
  userName: string;
  createdAt: string;
}

export type LoyaltyTier = "bronze" | "silver" | "gold" | "diamond";
