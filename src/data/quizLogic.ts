import type { MenuItem } from "./menuItems";

export type CoffeeStyle = "black" | "milk" | "sweet" | "exploring";
export type Vibe = "energised" | "calm" | "creative" | "cozy";
export type Strength = "gentle" | "medium" | "bold" | "rocket";
export type DairyPref = "dairy" | "oat" | "any" | "none";
export type Temperature = "hot" | "iced" | "either";

export interface QuizAnswers {
  style: CoffeeStyle | null;
  vibe: Vibe | null;
  strength: Strength | null;
  dairy: DairyPref | null;
  temperature: Temperature | null;
}

export const QUIZ_QUESTIONS = [
  {
    id: "style" as const,
    question: "How do you take your coffee?",
    options: [
      { value: "black" as const, label: "Black" },
      { value: "milk" as const, label: "With milk" },
      { value: "sweet" as const, label: "Sweet" },
      { value: "exploring" as const, label: "I'm exploring" },
    ],
  },
  {
    id: "vibe" as const,
    question: "What's your vibe today?",
    options: [
      { value: "energised" as const, label: "Energised" },
      { value: "calm" as const, label: "Calm" },
      { value: "creative" as const, label: "Creative" },
      { value: "cozy" as const, label: "Cozy" },
    ],
  },
  {
    id: "strength" as const,
    question: "How strong do you like it?",
    options: [
      { value: "gentle" as const, label: "Gentle" },
      { value: "medium" as const, label: "Medium" },
      { value: "bold" as const, label: "Bold" },
      { value: "rocket" as const, label: "Rocket fuel" },
    ],
  },
  {
    id: "dairy" as const,
    question: "Dairy or plant-based?",
    options: [
      { value: "dairy" as const, label: "Dairy" },
      { value: "oat" as const, label: "Oat" },
      { value: "any" as const, label: "Any" },
      { value: "none" as const, label: "None" },
    ],
  },
  {
    id: "temperature" as const,
    question: "Hot or cold?",
    options: [
      { value: "hot" as const, label: "Hot" },
      { value: "iced" as const, label: "Iced" },
      { value: "either" as const, label: "Either" },
    ],
  },
];

export function getQuizRecommendation(answers: QuizAnswers): string {
  const { style, vibe, strength, dairy, temperature } = answers;

  if (temperature === "iced") return "cold-brew";
  if (style === "sweet") return "chai-latte";
  if (dairy === "oat" || dairy === "none") return "oat-cortado";
  if (style === "black" && strength === "rocket") return "espresso";
  if (style === "black" && strength === "bold") return "espresso";
  if (vibe === "calm" || vibe === "creative") return "v60-pour-over";
  if (vibe === "cozy" && style === "milk") return "cappuccino";
  if (strength === "gentle") return "matcha-latte";
  if (style === "milk") return "flat-white";
  if (style === "exploring") return "v60-pour-over";

  return "flat-white";
}

export function findMenuItemById(
  items: MenuItem[],
  id: string,
): MenuItem | undefined {
  return items.find((item) => item.id === id);
}
