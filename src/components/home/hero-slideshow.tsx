"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "@/components/ui/image";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import type { HeroSlide } from "@/data/hero";
import styles from "./hero.module.css";

const SLIDE_DURATION = 7_000;
const PAGINATION_TICKS = 10;

export function HeroSlideshow({
  slides,
  children,
}: {
  slides: HeroSlide[];
  children: React.ReactNode;
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(true);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const reducedMotion = useReducedMotionPreference();
  const playing = reducedMotion === false && !paused && !hovered && !focused && visible;

  useEffect(() => {
    const onVisibilityChange = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(
      () => setActive((i) => (i + 1) % slides.length),
      SLIDE_DURATION,
    );
    return () => window.clearTimeout(timer);
  }, [active, playing, slides.length]);

  const move = (direction: number) => {
    setActive((i) => (i + direction + slides.length) % slides.length);
  };

  return (
    <div
      className={styles.scene}
      role="region"
      aria-roledescription="carousel"
      aria-label="Strawberry photo slideshow"
      data-playing={playing}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      onTouchStart={(event) => {
        const touch = event.touches[0];
        touchStart.current = { x: touch.clientX, y: touch.clientY };
      }}
      onTouchEnd={(event) => {
        if (!touchStart.current) return;
        const touch = event.changedTouches[0];
        const x = touchStart.current.x - touch.clientX;
        const y = touchStart.current.y - touch.clientY;
        if (Math.abs(x) > 50 && Math.abs(x) > Math.abs(y)) move(x > 0 ? 1 : -1);
        touchStart.current = null;
      }}
      onTouchCancel={() => {
        touchStart.current = null;
      }}
    >
      <div className={styles.photos}>
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={styles.slide}
            data-active={active === index}
            aria-hidden={active !== index}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slides.length}: ${slide.title}`}
            style={
              {
                "--image-position": slide.position,
                "--mobile-image-position": slide.mobilePosition,
              } as CSSProperties
            }
          >
            <Image
              src={slide.image}
              alt={slide.imageAlt}
              fill
              preload={index === 0}
              loading={index === 0 ? undefined : "lazy"}
              sizes="100vw"
            />
          </div>
        ))}
      </div>
      <div className={styles.shade} aria-hidden="true" />
      {children}
      <div
        className={styles.controls}
        role="group"
        aria-label="Photo slideshow controls"
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowRight" ? 1 : -1);
          }
        }}
      >
        <div className={styles.pagination}>
          {slides.map((slide, index) => {
            const tickCount =
              Math.floor(((index + 1) * PAGINATION_TICKS) / slides.length) -
              Math.floor((index * PAGINATION_TICKS) / slides.length);
            return (
              <button
                key={slide.id}
                type="button"
                className={styles.indicator}
                aria-label={`Show photo ${index + 1}: ${slide.title}`}
                aria-pressed={active === index}
                data-complete={index < active}
                onClick={() => setActive(index)}
                style={{ "--tick-duration": `${SLIDE_DURATION / tickCount}ms` } as CSSProperties}
              >
                {Array.from({ length: tickCount }, (_, tick) => (
                  <span
                    key={`${active}-${playing}-${tick}`}
                    className={styles.tick}
                    aria-hidden="true"
                    data-hero-tick
                    style={{ "--tick-order": tick } as CSSProperties}
                  />
                ))}
              </button>
            );
          })}
        </div>
        {reducedMotion !== true && (
          <button
            type="button"
            className={styles.pauseControl}
            onClick={() => setPaused((value) => !value)}
            aria-label={paused ? "Play photo slideshow" : "Pause photo slideshow"}
          >
            {paused ? "Play photo slideshow" : "Pause photo slideshow"}
          </button>
        )}
      </div>
      <p className="sr-only" role="status" aria-live={playing ? "off" : "polite"}>
        {slides[active].title}. Photo {active + 1} of {slides.length}.
      </p>
    </div>
  );
}
