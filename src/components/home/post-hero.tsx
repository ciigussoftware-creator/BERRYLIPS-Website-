import Image from "@/components/ui/image";
import { MapPin, Phone, Clock, Heart } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { Berry } from "@/components/shared/berry";
import { MenuExplorer } from "@/components/menu/menu-explorer";
import { GalleryRibbon } from "@/components/gallery/gallery-ribbon";
import { LocationMap } from "@/components/shared/location-map";
import { GoogleRating } from "@/components/shared/google-rating";
import { site, testimonials } from "@/config/site";
import { home } from "@/data/home";
import { Botanical } from "./botanical";
import { CafeSketch } from "./cafe-sketch";
import styles from "./post-hero.module.css";

export function PostHero() {
  return (
    <div className={styles.body} data-testid="home-sections">
      <section className={styles.welcome} aria-labelledby="welcome-heading">
        <div className="container">
          <Reveal className={styles.welcomeCopy}>
            <p className={styles.kicker}>{home.welcome.eyebrow}</p>
            <h2 id="welcome-heading">
              Welcome to your
              <br />
              <em>sweetest</em> little escape.
            </h2>
            <p>{home.welcome.body}</p>
            <Button href="/about">Our little story</Button>
            <span className={styles.handNote}>a little love, a lot of berries.</span>
          </Reveal>
          <Botanical className={styles.welcomeBotanical} />
          <div className={styles.welcomeStamp} aria-hidden="true">
            <Berry outline />
            <span>
              NUGEGODA
              <br />
              <strong>
                A LITTLE
                <br />
                BERRY
                <br />
                HAPPINESS
              </strong>
            </span>
          </div>
        </div>
      </section>

      <section className={styles.story} aria-labelledby="new-story-heading">
        <div className={`container ${styles.storyGrid}`}>
          <Reveal className={styles.postcards}>
            <figure className={`${styles.postcard} ${styles.postcardOne}`}>
              <div>
                <Image
                  src="/images/about/preparation.webp"
                  alt="Original concept photograph of hands finishing a strawberry waffle"
                  fill
                  sizes="(max-width: 760px) 65vw, 30vw"
                />
              </div>
              <figcaption>Little details.</figcaption>
            </figure>
            <figure className={`${styles.postcard} ${styles.postcardTwo}`}>
              <div>
                <Image
                  src="/images/about/cafe.webp"
                  alt="Imagined café interior with blush seating, not the actual BERRYLIPS café"
                  fill
                  sizes="(max-width: 760px) 60vw, 25vw"
                />
              </div>
              <figcaption>Your next sweet stop.</figcaption>
            </figure>
            <Berry className={styles.postcardBerry} outline />
          </Reveal>
          <Reveal className={styles.storyCopy}>
            <p className={styles.kicker}>Strawberry state of mind</p>
            <h2 id="new-story-heading">
              A little
              <br />
              <em>indulgence.</em>
              <br />A lot of
              <br />
              <em>happiness.</em>
            </h2>
            <p>{home.story.body}</p>
            <p>{home.story.second}</p>
            <div className={styles.actionRow}>
              <Button href="/menu">Explore our menu</Button>
              <Button href="/contact" secondary>
                Find us
              </Button>
            </div>
            <div className={styles.storySketchNote} aria-hidden="true">
              <CafeSketch kind="cake" />
              <span>a slice of happy.</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className={styles.favourites} id="favourites" aria-labelledby="favourites-heading">
        <div className="container">
          <Reveal className={styles.sectionTop}>
            <div>
              <p className={styles.kicker}>Make room for a little something</p>
              <h2 id="favourites-heading">
                See what’s <em>sweet!</em>
              </h2>
              <p>{home.favourites.description}</p>
            </div>
            <div className={styles.menuSketches} aria-hidden="true">
              <CafeSketch kind="waffle" />
              <CafeSketch kind="shake" />
              <span>pick your happy.</span>
            </div>
          </Reveal>
          <div className={styles.menuShowcase}>
            <MenuExplorer mode="preview" imageStyle="cutout" />
          </div>
          <div className={styles.menuBottom}>
            <p className={styles.disclosure}>{home.favourites.disclosure}</p>
            <Button href="/menu">Discover the full menu</Button>
          </div>
        </div>
      </section>

      <section className={styles.gather} aria-labelledby="gather-heading">
        <Reveal className={styles.centerHeading}>
          <p className={styles.kicker}>
            For catch-ups, celebrations & <span className={styles.nowrap}>just-becauses</span>
          </p>
          <h2 id="gather-heading">
            Gather ’round.
            <br />
            Life is <em>berry sweet.</em>
          </h2>
          <Button href="/contact">Make it a sweet little outing</Button>
        </Reveal>
        <div className={styles.gatherSketches} aria-hidden="true">
          <CafeSketch kind="cup" />
          <CafeSketch kind="cake" />
        </div>
        <div className={styles.sharingTable} aria-hidden="true">
          <Botanical className={styles.gatherBotanical} />
          <div className={styles.tableOval} />
          <Image
            src="/images/cutouts/waffle.webp"
            alt=""
            width={600}
            height={600}
            className={styles.sharingWaffle}
          />
          <Image
            src="/images/cutouts/milkshake.webp"
            alt=""
            width={500}
            height={500}
            className={styles.sharingShake}
          />
          <Image
            src="/images/cutouts/cheesecake.webp"
            alt=""
            width={550}
            height={550}
            className={styles.sharingCake}
          />
        </div>
      </section>

      <section className={styles.galleryHeading} aria-labelledby="gallery-intro-heading">
        <div className="container">
          <p className={styles.kicker}>A little collection of happy things</p>
          <h2 id="gallery-intro-heading">
            Taste. Sip. Smile.
            <br />
            <em>Repeat.</em>
          </h2>
          <CafeSketch kind="sundae" className={styles.gallerySketch} />
        </div>
      </section>
      <GalleryRibbon />

      <section className={styles.reviews}>
        <div className={`container ${styles.reviewsGrid}`}>
          <div>
            <p className={styles.kicker}>The sweetest word of mouth</p>
            <h2>
              Lovely treats.
              <br />
              <em>Real stories.</em>
            </h2>
            <CafeSketch kind="cup" className={styles.reviewSketch} />
          </div>
          <div>
            {testimonials.length ? (
              testimonials.map((review) => (
                <figure key={review.name}>
                  <blockquote>{review.quote}</blockquote>
                  <figcaption>
                    <a href={review.sourceUrl} target="_blank" rel="noopener noreferrer">
                      {review.name}
                    </a>
                  </figcaption>
                </figure>
              ))
            ) : (
              <>
                <GoogleRating large />
                <p>
                  The best stories come from the people who stop by. Read what they have to say.
                </p>
              </>
            )}
            <Button href={site.mapsUrl} external secondary>
              Read the reviews
            </Button>
          </div>
          <Heart className={styles.reviewHeart} size={34} strokeWidth={1.2} />
        </div>
      </section>

      <section className={styles.visit} aria-labelledby="home-visit-heading">
        <div className="container">
          <Reveal className={styles.centerHeading}>
            <p className={styles.kicker}>A little closer to something lovely</p>
            <h2 id="home-visit-heading">
              Your day deserves
              <br />
              <em>a strawberry moment.</em>
            </h2>
          </Reveal>
          <CafeSketch kind="cafe" className={styles.visitSketch} />
          <div className={styles.visitGrid}>
            <div className={styles.visitCopy}>
              <h3>We’d love to see you.</h3>
              <p>{home.visit.body}</p>
              <div className={styles.contactLine}>
                <MapPin size={19} />
                <address>{site.address}</address>
              </div>
              <div className={styles.contactLine}>
                <Phone size={18} />
                <a href={site.phoneHref}>{site.phone}</a>
              </div>
              <div className={styles.contactLine}>
                <Clock size={18} />
                <p>{site.openingHours || "Please call the café to confirm opening hours."}</p>
              </div>
              <Button href={site.mapsUrl} external>
                Get directions
              </Button>
            </div>
            <LocationMap />
          </div>
          <Botanical className={styles.visitBotanical} />
        </div>
      </section>
    </div>
  );
}
