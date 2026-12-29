"use client";

import { useCallback, useEffect, useRef } from "react";
import Image from "@/components/ui/image";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { GalleryImage } from "@/data/gallery";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { Modal } from "@/components/ui/modal";

export function GalleryLightbox({
  items,
  selectedId,
  onSelect,
  onClose,
}: {
  items: GalleryImage[];
  selectedId: string;
  onSelect: (id: string) => void;
  onClose: () => void;
}) {
  const reduce = useReducedMotionPreference();
  const touchStart = useRef<number | null>(null);
  const index = items.findIndex((item) => item.id === selectedId);
  const selected = items[index];
  const move = useCallback(
    (direction: number) => {
      const next = items[(index + direction + items.length) % items.length];
      if (next) onSelect(next.id);
    },
    [index, items, onSelect],
  );

  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        move(event.key === "ArrowRight" ? 1 : -1);
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [move]);

  if (!selected) return null;
  return (
    <Modal label="Concept photo gallery" onClose={onClose} className="lightbox">
      <div
        className="lightbox-image"
        onTouchStart={(event) => {
          touchStart.current = event.touches[0].clientX;
        }}
        onTouchEnd={(event) => {
          if (touchStart.current !== null) {
            const diff = touchStart.current - event.changedTouches[0].clientX;
            if (Math.abs(diff) > 45) move(diff > 0 ? 1 : -1);
            touchStart.current = null;
          }
        }}
        onTouchCancel={() => {
          touchStart.current = null;
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            className="lightbox-photo"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <Image
              src={selected.src}
              alt={selected.alt}
              fill
              sizes="90vw"
              style={{ objectFit: "contain" }}
            />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="lightbox-bottom">
        <div aria-live="polite">
          <h2>{selected.title}</h2>
          <p>
            Concept imagery · {index + 1} / {items.length}
          </p>
        </div>
        <div className="lightbox-controls">
          <button className="icon-button" onClick={() => move(-1)} aria-label="Previous image">
            <ChevronLeft />
          </button>
          <button className="icon-button" onClick={() => move(1)} aria-label="Next image">
            <ChevronRight />
          </button>
        </div>
      </div>
    </Modal>
  );
}
