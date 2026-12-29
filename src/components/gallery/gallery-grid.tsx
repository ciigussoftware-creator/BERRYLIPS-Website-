"use client";
import { useState } from "react";
import Image from "@/components/ui/image";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { ArrowUpRight } from "lucide-react";
import { gallery } from "@/data/gallery";
import { GalleryLightbox } from "./gallery-lightbox";

const filters = ["All", "Desserts", "Drinks", "Café"] as const;

export function GalleryGrid() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const reduce = useReducedMotionPreference();
  const items = gallery.filter((item) => filter === "All" || item.category === filter);

  return (
    <div className="gallery-component">
      <div className="category-list gallery-filters" role="group" aria-label="Filter gallery">
        {filters.map((category) => (
          <button
            key={category}
            className={filter === category ? "active" : ""}
            aria-pressed={filter === category}
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <motion.div layout={!reduce} className="gallery-grid gallery-masonry">
        <AnimatePresence mode="popLayout">
          {items.map((item) => (
            <motion.button
              layout={!reduce}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              key={item.id}
              className={`gallery-image ${item.tall ? "gallery-tall" : ""}`}
              onClick={() => setSelectedId(item.id)}
              aria-label={`Enlarge ${item.title}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 600px) 90vw, (max-width: 900px) 45vw, 33vw"
              />
              <span>
                {item.title}
                <ArrowUpRight size={20} />
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>
      <p className="image-disclosure">
        A visual moodboard. All images are original concept imagery, not photographs of BERRYLIPS or
        its products.
      </p>
      {selectedId && (
        <GalleryLightbox
          items={items}
          selectedId={selectedId}
          onSelect={setSelectedId}
          onClose={() => setSelectedId(null)}
        />
      )}
    </div>
  );
}
