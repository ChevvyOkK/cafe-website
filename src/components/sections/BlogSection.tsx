import { motion } from "framer-motion";
import { useState } from "react";
import { IMAGES } from "../../data/images";
import { VIEWPORT_REVEAL } from "../../lib/motion";
import { SectionHeader } from "../ui/SectionHeader";
import { Modal } from "../ui/Modal";

const POSTS = [
  {
    id: "1",
    category: "Coffee Education",
    title: "The Art of the Perfect Espresso",
    excerpt: "Pressure, temperature, and time — the holy trinity of extraction.",
    readTime: "5 min",
    date: "Mar 12, 2026",
    image: IMAGES.blog1,
    body: "Espresso is not just strong coffee — it is a concentrated expression of origin, roast, and technique. At Brew & Co, we dial in daily: 18–20g in, 36–40g out, 25–30 seconds. Watch the crema — hazelnut brown with tiger striping tells you the shot is balanced. Too fast? Grind finer. Too bitter? Shorten the yield. The machine is honest; your palate is the guide.",
  },
  {
    id: "2",
    category: "Our Story",
    title: "Why We Chose Ethiopian Yirgacheffe",
    excerpt: "A journey to Konga cooperative changed how we think about sourcing.",
    readTime: "7 min",
    date: "Feb 28, 2026",
    image: IMAGES.blog2,
    body: "Ethiopia is the birthplace of coffee. Yirgacheffe lots from Konga bring jasmine, bergamot, and honey in the cup — clarity that filter brewing celebrates. We pay above fair-trade minimums and visit annually. When you taste our V60, you taste a relationship, not a commodity.",
  },
  {
    id: "3",
    category: "Recipes",
    title: "A Guide to Alternative Milks",
    excerpt: "Oat, almond, soy — how each interacts with espresso and heat.",
    readTime: "4 min",
    date: "Feb 10, 2026",
    image: IMAGES.blog3,
    body: "Oat milk steams beautifully — microfoam with natural sweetness. Almond is lighter, best for cortados. Soy can split above 65°C; keep the pitcher cool. Coconut adds tropical notes in iced drinks. We train baristas to match milk to drink architecture: cappuccino wants structure, flat white wants silk.",
  },
];

const CATEGORIES = ["All", "Coffee Education", "Our Story", "Recipes"];

export function BlogSection() {
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState<(typeof POSTS)[0] | null>(null);

  const filtered =
    cat === "All" ? POSTS : POSTS.filter((p) => p.category === cat);

  return (
    <section className="section-padding bg-cream px-6 text-espresso md:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeader dark centered label="Journal" title="Barista Blog" />
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`min-h-[44px] px-4 text-xs uppercase tracking-wider ${
                cat === c ? "bg-espresso text-cream" : "border border-espresso/20"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="grid gap-8 md:grid-cols-3">
          {filtered.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_REVEAL}
              transition={{ delay: i * 0.05 }}
              className="border border-espresso/10 bg-white"
            >
              <img src={post.image} alt="" className="h-48 w-full object-cover" loading="lazy" />
              <div className="p-6">
                <span className="text-xs uppercase tracking-wider text-gold">{post.category}</span>
                <h3 className="mt-2 font-display text-xl">{post.title}</h3>
                <p className="mt-2 text-sm text-muted">{post.excerpt}</p>
                <p className="mt-4 text-xs text-muted">{post.readTime} · {post.date}</p>
                <button
                  type="button"
                  onClick={() => setOpen(post)}
                  className="mt-4 text-sm font-medium text-espresso hover:text-gold"
                >
                  Read More →
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
      <Modal isOpen={!!open} onClose={() => setOpen(null)} title={open?.title ?? ""}>
        {open && (
          <>
            <img src={open.image} alt="" className="mb-4 w-full object-cover" />
            <p className="text-sm text-muted">{open.date} · {open.readTime}</p>
            <p className="mt-4 leading-relaxed text-cream/90">{open.body}</p>
          </>
        )}
      </Modal>
    </section>
  );
}
