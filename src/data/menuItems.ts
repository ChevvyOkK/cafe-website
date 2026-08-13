import { IMAGES } from "./images";

export type MenuCategory = "espresso" | "slow-bar" | "bakery" | "bites";
export type MenuTag = "decaf" | "dairy-free" | "vegan";

export interface MenuItem {
  id: string;
  name: string;
  price: number;
  shortDescription: string;
  category: MenuCategory;
  tags: MenuTag[];
  flavorNotes: string[];
  allergens: string[];
  calories: number;
  origin?: string;
  detailDescription: string;
  image: string;
}

export const MENU_CATEGORIES = [
  { id: "all", label: "All" },
  { id: "espresso", label: "Espresso Drinks" },
  { id: "slow-bar", label: "Slow Bar" },
  { id: "bakery", label: "Bakery" },
  { id: "bites", label: "Bites" },
] as const;

export type CategoryFilter = (typeof MENU_CATEGORIES)[number]["id"];

export const menuItems: MenuItem[] = [
  {
    id: "espresso",
    name: "Espresso",
    price: 2.8,
    shortDescription: "Double shot, rich and bold",
    category: "espresso",
    tags: ["decaf"],
    flavorNotes: ["Dark chocolate", "Hazelnut", "Bold finish"],
    allergens: [],
    calories: 5,
    detailDescription:
      "Our house blend pulled double — Brazilian and Colombian beans roasted for depth without bitterness. Decaf available on request.",
    image: IMAGES.espresso,
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    price: 3.5,
    shortDescription: "Velvety microfoam, perfect ratio",
    category: "espresso",
    tags: ["dairy-free"],
    flavorNotes: ["Creamy", "Balanced", "Subtle sweetness"],
    allergens: ["Milk"],
    calories: 120,
    detailDescription:
      "Classic 1:1:1 ratio of espresso, steamed milk, and foam. Oat and almond milk available.",
    image: IMAGES.cappuccino,
  },
  {
    id: "flat-white",
    name: "Flat White",
    price: 3.8,
    shortDescription: "Ristretto base, silky texture",
    category: "espresso",
    tags: ["dairy-free"],
    flavorNotes: ["Silky", "Rich", "Cocoa notes"],
    allergens: ["Milk"],
    calories: 140,
    detailDescription:
      "Ristretto shots with microfoam steamed to velvet. The benchmark for milk coffee done right.",
    image: IMAGES.latte,
  },
  {
    id: "oat-cortado",
    name: "Oat Cortado",
    price: 4.0,
    shortDescription: "Equal parts espresso and oat milk",
    category: "espresso",
    tags: ["vegan", "dairy-free"],
    flavorNotes: ["Nutty oat", "Espresso-forward", "Clean finish"],
    allergens: ["Oats"],
    calories: 90,
    detailDescription:
      "Equal parts double espresso and barista-grade oat milk — compact, balanced, and naturally sweet.",
    image: IMAGES.cortado,
  },
  {
    id: "v60-pour-over",
    name: "V60 Pour Over",
    price: 4.5,
    shortDescription: "Single origin, clarity in a cup",
    category: "slow-bar",
    tags: ["vegan"],
    flavorNotes: ["Stone fruit", "Jasmine", "Honey"],
    allergens: [],
    calories: 3,
    origin: "Ethiopia Yirgacheffe — weekly rotation",
    detailDescription:
      "Hand-poured V60 highlighting terroir. Ask your barista about this week's single origin.",
    image: IMAGES.filterCoffee,
  },
  {
    id: "cold-brew",
    name: "Cold Brew",
    price: 4.0,
    shortDescription: "18-hour steep, smooth and bold",
    category: "slow-bar",
    tags: ["vegan", "dairy-free"],
    flavorNotes: ["Chocolate", "Smooth", "Low acidity"],
    allergens: [],
    calories: 5,
    detailDescription:
      "Steeped 18 hours in filtered water. Naturally sweet, clean, and refreshing over ice.",
    image: IMAGES.coldBrew,
  },
  {
    id: "matcha-latte",
    name: "Matcha Latte",
    price: 4.2,
    shortDescription: "Ceremonial grade, oat or regular milk",
    category: "slow-bar",
    tags: ["vegan"],
    flavorNotes: ["Grassy", "Umami", "Gentle sweetness"],
    allergens: [],
    calories: 160,
    detailDescription:
      "Ceremonial-grade matcha whisked to order. Served with oat or whole milk.",
    image: IMAGES.matcha,
  },
  {
    id: "chai-latte",
    name: "Chai Latte",
    price: 3.9,
    shortDescription: "House-made spice blend",
    category: "slow-bar",
    tags: ["dairy-free"],
    flavorNotes: ["Cardamom", "Cinnamon", "Warm spice"],
    allergens: ["Milk"],
    calories: 180,
    detailDescription:
      "Our house chai simmered with whole spices, finished with steamed milk of your choice.",
    image: IMAGES.chai,
  },
  {
    id: "butter-croissant",
    name: "Butter Croissant",
    price: 3.2,
    shortDescription: "Laminated, baked fresh daily",
    category: "bakery",
    tags: [],
    flavorNotes: ["Butter", "Flaky", "Light sweetness"],
    allergens: ["Gluten", "Milk", "Eggs"],
    calories: 320,
    detailDescription:
      "Traditional French lamination, baked before dawn every morning. Best before noon.",
    image: IMAGES.croissant,
  },
  {
    id: "banana-bread",
    name: "Banana Bread",
    price: 4.0,
    shortDescription: "Walnut and dark chocolate",
    category: "bites",
    tags: ["vegan"],
    flavorNotes: ["Banana", "Walnut", "Dark chocolate"],
    allergens: ["Gluten", "Tree nuts"],
    calories: 340,
    detailDescription:
      "Moist vegan loaf with toasted walnuts and 70% dark chocolate chips. A guest favourite.",
    image: IMAGES.bananaBread,
  },
  {
    id: "avocado-toast",
    name: "Avocado Toast",
    price: 7.5,
    shortDescription: "Sourdough, chili flakes, lemon",
    category: "bites",
    tags: ["vegan"],
    flavorNotes: ["Citrus", "Creamy avocado", "Heat"],
    allergens: ["Gluten"],
    calories: 380,
    detailDescription:
      "Sourdough from our local bakery, smashed avocado, chili flakes, lemon, and flaky salt.",
    image: IMAGES.avocadoToast,
  },
  {
    id: "almond-cake",
    name: "Almond Cake",
    price: 4.5,
    shortDescription: "Flourless, served with cream",
    category: "bakery",
    tags: ["dairy-free"],
    flavorNotes: ["Almond", "Orange blossom", "Moist crumb"],
    allergens: ["Eggs", "Tree nuts"],
    calories: 290,
    detailDescription:
      "Flourless almond and orange blossom cake. Served with a dollop of crème fraîche.",
    image: IMAGES.cake,
  },
];

export function formatPrice(price: number): string {
  return `€${price.toFixed(2)}`;
}

export function itemHasTag(item: MenuItem, tag: MenuTag): boolean {
  return item.tags.includes(tag);
}

export function getCategoryLabel(category: MenuCategory): string {
  const labels: Record<MenuCategory, string> = {
    espresso: "Espresso Drinks",
    "slow-bar": "Slow Bar",
    bakery: "Bakery",
    bites: "Bites",
  };
  return labels[category];
}
