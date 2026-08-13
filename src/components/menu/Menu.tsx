import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import {
  MENU_CATEGORIES,
  menuItems,
  formatPrice,
  getCategoryLabel,
  itemHasTag,
  type CategoryFilter,
  type MenuItem,
} from "../../data/menuItems";
import { useUI } from "../../context/UIContext";
import { cn } from "../../lib/utils";
import { staggerItem } from "../../lib/motion";
import { SectionHeader } from "../ui/SectionHeader";
import { MenuDetailModal } from "./MenuDetailModal";
import { MenuTagPill } from "./MenuTagPill";
import { RatingBadge } from "./RatingBadge";
import { Button } from "../ui/Button";

interface TagFilters {
  dairyFree: boolean;
  vegan: boolean;
  decaf: boolean;
}

export function Menu() {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [tags, setTags] = useState<TagFilters>({
    dairyFree: false,
    vegan: false,
    decaf: false,
  });
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const { openCustomize, highlightMenuId } = useUI();

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (tags.dairyFree && !itemHasTag(item, "dairy-free")) return false;
      if (tags.vegan && !itemHasTag(item, "vegan")) return false;
      if (tags.decaf && !itemHasTag(item, "decaf")) return false;
      return true;
    });
  }, [category, tags]);

  const toggleTag = (key: keyof TagFilters) => {
    setTags((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section
      id="menu"
      className="section-padding bg-espresso px-6 md:px-10"
      aria-labelledby="menu-heading"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          label="The Menu"
          title="Signature drinks & bites"
          description="Twelve handcrafted favourites. All prices include VAT."
        />

        <div
          className="mb-6 flex gap-2 overflow-x-auto pb-2"
          role="tablist"
          aria-label="Menu categories"
        >
          {MENU_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={category === cat.id}
              onClick={() => setCategory(cat.id)}
              className={cn(
                "min-h-[44px] shrink-0 whitespace-nowrap px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold",
                category === cat.id
                  ? "bg-gold text-espresso"
                  : "border border-border text-muted hover:border-gold hover:text-gold",
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <fieldset className="mb-10 border-none">
          <legend className="sr-only">Dietary filters</legend>
          <div className="flex flex-wrap gap-6">
            {(
              [
                ["dairyFree", "Dairy-Free"],
                ["vegan", "Vegan"],
                ["decaf", "Decaf"],
              ] as const
            ).map(([key, label]) => (
              <label
                key={key}
                className="flex min-h-[44px] cursor-pointer items-center gap-2 text-sm"
              >
                <input
                  type="checkbox"
                  checked={tags[key]}
                  onChange={() => toggleTag(key)}
                  className="h-4 w-4 accent-gold"
                />
                <span className={tags[key] ? "text-gold" : "text-muted"}>
                  {label}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredItems.length === 0 ? (
              <motion.p
                key="empty"
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="col-span-full py-16 text-center text-muted"
              >
                No items match your filters.
              </motion.p>
            ) : (
              filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  variants={staggerItem}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                >
                  <MenuCard
                    item={item}
                    highlighted={highlightMenuId === item.id}
                    onSelect={() => setSelectedItem(item)}
                    onAddToCart={() => openCustomize(item)}
                  />
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>
      </div>

      <MenuDetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </section>
  );
}

function MenuCard({
  item,
  highlighted,
  onSelect,
  onAddToCart,
}: {
  item: MenuItem;
  highlighted: boolean;
  onSelect: () => void;
  onAddToCart: () => void;
}) {
  return (
    <article
      className={cn(
        "group flex h-full flex-col overflow-hidden bg-charcoal/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]",
        highlighted && "ring-2 ring-gold",
      )}
    >
      <button
        type="button"
        className="relative h-[280px] w-full overflow-hidden text-left sm:h-[320px] lg:h-[400px]"
        onClick={onSelect}
        aria-label={`View details for ${item.name}`}
      >
        <img
          src={item.image}
          alt={item.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
          width={600}
          height={400}
        />
        <span className="absolute left-4 top-4 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold">
          {getCategoryLabel(item.category)}
        </span>
        <span className="absolute bottom-4 right-4 bg-gold px-3 py-1 text-sm font-semibold text-espresso">
          {formatPrice(item.price)}
        </span>
      </button>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-2xl text-cream">{item.name}</h3>
          <RatingBadge menuItemId={item.id} />
        </div>
        <p className="mt-2 flex-1 text-sm font-light text-muted">
          {item.shortDescription}
        </p>
        {item.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <MenuTagPill key={tag} tag={tag} />
            ))}
          </div>
        )}
        <Button
          className="mt-4 w-full"
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart();
          }}
        >
          Add to Cart
        </Button>
      </div>
    </article>
  );
}
