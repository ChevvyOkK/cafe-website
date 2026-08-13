import type { MenuTag } from "../../data/menuItems";
import { cn } from "../../lib/utils";

const TAG_STYLES: Record<MenuTag, string> = {
  vegan: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  "dairy-free": "bg-blue-500/15 text-blue-300 border-blue-500/30",
  decaf: "bg-purple-500/15 text-purple-300 border-purple-500/30",
};

const TAG_LABELS: Record<MenuTag, string> = {
  vegan: "Vegan",
  "dairy-free": "Dairy-Free",
  decaf: "Decaf",
};

export function MenuTagPill({ tag }: { tag: MenuTag }) {
  return (
    <span
      className={cn(
        "rounded-full border px-2.5 py-0.5 text-[0.65rem] font-medium uppercase tracking-wider",
        TAG_STYLES[tag],
      )}
    >
      {TAG_LABELS[tag]}
    </span>
  );
}
