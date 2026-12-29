"use client";

import { useRef, useState, type CSSProperties } from "react";
import Image from "@/components/ui/image";
import Link from "next/link";
import { useInView } from "motion/react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { gallery } from "@/data/gallery";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { GalleryLightbox } from "./gallery-lightbox";
import styles from "./gallery-ribbon.module.css";

const rows = [gallery.slice(0, 4), gallery.slice(4)];

export function GalleryRibbon() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: "100px" });
  const reduce = useReducedMotionPreference();
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const playing = inView && !reduce && !paused && !hovered && !focused && !touching && !selectedId;

  return (
    <section
      ref={ref}
      className={styles.section}
      aria-labelledby="home-gallery-heading"
      data-testid="home-gallery"
      data-playing={Boolean(playing)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      onTouchStart={() => setTouching(true)}
      onTouchEnd={() => setTouching(false)}
      onTouchCancel={() => setTouching(false)}
    >
      <h2 id="home-gallery-heading" className="sr-only">
        A little eye candy: the BERRYLIPS moodboard
      </h2>
      <div className={styles.rows}>
        {rows.map((items, row) => (
          <div key={row} className={styles.viewport} data-testid={`gallery-row-${row + 1}`}>
            <div
              className={`${styles.track} ${row === 1 ? styles.reverse : ""}`}
              style={{ "--items": items.length } as CSSProperties}
            >
              {[0, 1, 2].map((copy) => (
                <div
                  key={copy}
                  className={styles.group}
                  aria-hidden={copy > 0 ? true : undefined}
                  data-gallery-copy={copy}
                >
                  {items.map((item) => (
                    <button
                      key={item.id}
                      className={styles.photo}
                      aria-label={`Enlarge ${item.title}`}
                      tabIndex={copy > 0 ? -1 : 0}
                      onMouseDown={(event) => {
                        if (copy > 0) event.preventDefault();
                      }}
                      onClick={() => setSelectedId(item.id)}
                    >
                      <Image
                        src={item.src}
                        alt={copy > 0 ? "" : item.alt}
                        fill
                        sizes="(max-width: 805px) 280px, (max-width: 1440px) 35vw, 500px"
                      />
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className={styles.caption}>
        <p>Original concept imagery · Not photographs of the café or its products.</p>
        <div className={styles.actions}>
          {!reduce && (
            <button
              className={styles.pause}
              onClick={() => setPaused((value) => !value)}
              aria-pressed={paused}
            >
              {paused ? (
                <Play size={12} aria-hidden="true" />
              ) : (
                <Pause size={12} aria-hidden="true" />
              )}
              {paused ? "Play gallery" : "Pause gallery"}
            </button>
          )}
          <Link href="/gallery">
            Explore the gallery <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
      {selectedId && (
        <GalleryLightbox
          items={gallery}
          selectedId={selectedId}
          onSelect={setSelectedId}
          onClose={() => setSelectedId(null)}
        />
      )}
    </section>
  );
}
