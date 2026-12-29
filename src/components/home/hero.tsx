import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Berry } from "@/components/shared/berry";
import { copy } from "@/data/content";
import { heroSlides } from "@/data/hero";
import { GoogleRating } from "@/components/shared/google-rating";
import { HeroSlideshow } from "./hero-slideshow";
import styles from "./hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading" data-testid="home-hero">
      <HeroSlideshow slides={heroSlides}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>
            <Berry outline />
            {copy.hero.eyebrow}
          </p>
          <h1 id="hero-heading" className={styles.heading}>
            A Little Happiness
            <br />
            in Every <em>Strawberry.</em>
          </h1>
          <p className={styles.description}>{copy.hero.description}</p>
          <GoogleRating className={styles.rating} />
          <div className={styles.links}>
            <Link href="/menu" className="button">
              Explore Our Menu <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/contact" className={`button ${styles.outlineButton}`}>
              Find Us <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <a href="#favourites" className={styles.scrollLink}>
          A little more to love <ArrowDown size={13} aria-hidden="true" />
        </a>
      </HeroSlideshow>
    </section>
  );
}
