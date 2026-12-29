"use client";
import { useState } from "react";
import Image from "@/components/ui/image";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { ArrowUpRight, Search, X, Leaf, UtensilsCrossed } from "lucide-react";
import { menu } from "@/data/menu";
import { homeCutouts } from "@/data/home";
import { categories, type Category, type MenuItem } from "@/types/menu";
import { site } from "@/config/site";
import { formatPrice } from "@/lib/utils";
import { Modal } from "@/components/ui/modal";
export function MenuExplorer({
  mode = "full",
  initialCategory = "All",
  imageStyle = "photograph",
}: {
  mode?: "full" | "preview" | "featured";
  initialCategory?: Category;
  imageStyle?: "photograph" | "cutout";
}) {
  const [category, setCategory] = useState<Category>(initialCategory);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<MenuItem | null>(null);
  const reduce = useReducedMotionPreference();
  const source = mode === "featured" ? menu.filter((i) => i.isFeatured) : menu;
  const filtered = source.filter(
    (i) =>
      (category === "All" || i.category === category) &&
      `${i.name} ${i.description} ${i.category}`
        .toLowerCase()
        .includes(search.toLowerCase().trim()),
  );
  const items = mode === "preview" ? filtered.slice(0, 4) : filtered;
  return (
    <div className={`menu-explorer menu-${mode} ${imageStyle === "cutout" ? "menu-cutout" : ""}`}>
      {mode !== "featured" && (
        <>
          <div className="menu-toolbar">
            <div className="category-list" role="group" aria-label="Filter menu by category">
              {categories.map((c) => (
                <button
                  key={c}
                  className={category === c ? "active" : ""}
                  onClick={() => setCategory(c)}
                  aria-pressed={category === c}
                >
                  {c}
                </button>
              ))}
            </div>
            {mode === "full" && (
              <div className="search-field">
                <Search size={19} aria-hidden="true" />
                <label className="sr-only" htmlFor="menu-search">
                  Search the menu
                </label>
                <input
                  id="menu-search"
                  type="search"
                  placeholder="Find your sweet spot…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                {search && (
                  <button aria-label="Clear search" onClick={() => setSearch("")}>
                    <X size={16} />
                  </button>
                )}
              </div>
            )}
          </div>
          {mode === "full" && (
            <div className="results-meta" role="status" aria-live="polite">
              <span>
                {filtered.length} little temptations{category !== "All" ? ` · ${category}` : ""}
              </span>
              <span>Sample menu · Prices in LKR</span>
            </div>
          )}
        </>
      )}
      <motion.div layout={!reduce} className="product-grid">
        <AnimatePresence mode="popLayout">
          {items.map((item, i) => (
            <motion.article
              key={item.id}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.25, delay: Math.min(i * 0.025, 0.1) }}
              className={`product-card ${imageStyle === "cutout" && homeCutouts[item.slug] ? "product-card-cutout" : ""}`}
            >
              <button
                className="product-image"
                onClick={() => setSelected(item)}
                aria-label={`View details of ${item.name}`}
              >
                <Image
                  src={
                    imageStyle === "cutout"
                      ? homeCutouts[item.slug]?.image || item.image
                      : item.image
                  }
                  alt={
                    imageStyle === "cutout"
                      ? homeCutouts[item.slug]?.alt || item.imageAlt
                      : item.imageAlt
                  }
                  fill
                  sizes="(max-width: 560px) 90vw, (max-width: 1000px) 45vw, 25vw"
                />
                <span className="image-label">
                  {!item.isAvailable
                    ? "Coming to the concept"
                    : item.isFeatured
                      ? "A berry favourite"
                      : "Sample creation"}
                </span>
                <span className="product-open">
                  <ArrowUpRight size={22} />
                </span>
              </button>
              <div className="product-meta">
                <span>{item.category}</span>
                <span>{formatPrice(item.price)}</span>
              </div>
              <h3>
                <button onClick={() => setSelected(item)}>{item.name}</button>
              </h3>
              <p>{item.description}</p>
              <button className="text-link product-details" onClick={() => setSelected(item)}>
                View details <ArrowUpRight size={14} />
              </button>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
      {items.length === 0 && (
        <div className="empty-state">
          <UtensilsCrossed size={32} />
          <h3>No bites found. Yet.</h3>
          <p>Try another word, or discover the whole sample menu.</p>
          <button
            className="button"
            onClick={() => {
              setSearch("");
              setCategory("All");
            }}
          >
            Explore everything <ArrowUpRight size={16} />
          </button>
        </div>
      )}
      {selected && (
        <Modal
          label={`${selected.name} details`}
          onClose={() => setSelected(null)}
          className="product-modal"
        >
          <div className="detail-image">
            <Image
              src={selected.image}
              alt={selected.imageAlt}
              fill
              sizes="(max-width: 700px) 90vw, 450px"
            />
          </div>
          <div className="detail-copy">
            <p className="eyebrow">{selected.category} · Sample creation</p>
            <h2>{selected.name}</h2>
            <p className="detail-price">
              {formatPrice(selected.price)}
              <span>Illustrative price</span>
            </p>
            <p>{selected.description}</p>
            <div className="dietary-tags">
              {selected.dietaryTags.map((tag) => (
                <span key={tag}>
                  <Leaf size={12} />
                  {tag}
                </span>
              ))}
            </div>
            <p className="availability">
              {selected.isAvailable
                ? "Available in this demonstration menu"
                : "Not available in this demonstration menu"}
            </p>
            <div className="detail-notice">
              <strong>Just a little taste of the concept.</strong>
              <p>
                {site.menuDisclosure} Photographs represent the concept and may show a related dish.
                Recipes and allergens must be confirmed with the café.
              </p>
            </div>
            <a className="text-link" href={site.phoneHref}>
              Ask the café a question <ArrowUpRight size={15} />
            </a>
          </div>
        </Modal>
      )}
    </div>
  );
}
