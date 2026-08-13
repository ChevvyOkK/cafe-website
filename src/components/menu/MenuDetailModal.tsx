import type { MenuItem } from "../../data/menuItems";
import { formatPrice } from "../../data/menuItems";
import { useWishlist } from "../../context/WishlistContext";
import { Button } from "../ui/Button";
import { Modal } from "../ui/Modal";
import { MenuTagPill } from "./MenuTagPill";
import { RatingBadge } from "./RatingBadge";

interface MenuDetailModalProps {
  item: MenuItem | null;
  onClose: () => void;
}

export function MenuDetailModal({ item, onClose }: MenuDetailModalProps) {
  const { hasItem, toggleItem } = useWishlist();

  if (!item) return null;

  const inWishlist = hasItem(item.id);

  return (
    <Modal isOpen={!!item} onClose={onClose} title={item.name}>
      <img
        src={item.image}
        alt={item.name}
        className="mb-5 aspect-video w-full object-cover"
        loading="lazy"
        width={800}
        height={450}
      />
      <div className="mb-4 flex items-center justify-between">
        <p className="font-display text-2xl text-gold">
          {formatPrice(item.price)}
        </p>
        <RatingBadge menuItemId={item.id} />
      </div>
      <p className="mb-6 text-muted">{item.detailDescription}</p>
      <p className="mb-6 text-xs uppercase tracking-[0.2em] text-muted">
        ~{item.calories} kcal
      </p>

      {item.origin && (
        <div className="mb-5">
          <h3 className="mb-1 text-xs uppercase tracking-[0.2em] text-gold">
            Origin
          </h3>
          <p className="text-sm text-cream">{item.origin}</p>
        </div>
      )}

      <div className="mb-5">
        <h3 className="mb-2 text-xs uppercase tracking-[0.2em] text-gold">
          Flavor Notes
        </h3>
        <ul className="flex flex-wrap gap-2" role="list">
          {item.flavorNotes.map((note) => (
            <li
              key={note}
              className="border border-border bg-gold-dim px-3 py-1 text-xs text-gold-light"
            >
              {note}
            </li>
          ))}
        </ul>
      </div>

      {item.tags.length > 0 && (
        <div className="mb-5 flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <MenuTagPill key={tag} tag={tag} />
          ))}
        </div>
      )}

      {item.allergens.length > 0 && (
        <div className="mb-6 rounded border border-amber-500/30 bg-amber-500/5 px-4 py-3">
          <h3 className="mb-1 text-xs uppercase tracking-[0.2em] text-amber-400">
            Allergens
          </h3>
          <p className="text-sm text-muted">
            Contains: {item.allergens.join(", ")}
          </p>
        </div>
      )}

      <Button
        variant={inWishlist ? "outline" : "primary"}
        className="w-full"
        onClick={() => toggleItem(item.id)}
        aria-pressed={inWishlist}
      >
        {inWishlist ? "♥ Remove from Wishlist" : "♥ Add to Wishlist"}
      </Button>
    </Modal>
  );
}
