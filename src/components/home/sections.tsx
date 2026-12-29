import Image from "@/components/ui/image";
import Link from "next/link";
import { ArrowUpRight, Sparkles, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { MenuExplorer } from "@/components/menu/menu-explorer";
import { GalleryRibbon } from "@/components/gallery/gallery-ribbon";
import { site, testimonials } from "@/config/site";
import { Berry } from "@/components/shared/berry";
export function BerryRibbon() {
  return (
    <div className="berry-ribbon" aria-label="Strawberry daydreams and sweet little moments">
      <div>
        {[0, 1, 2].map((i) => (
          <span key={i} aria-hidden={i > 0 ? true : undefined}>
            Strawberry daydreams <Berry /> Sweet little moments <Sparkles size={22} />
          </span>
        ))}
      </div>
    </div>
  );
}
export function Favourites() {
  return (
    <section className="section favourites-section container" id="favourites">
      <Reveal>
        <div className="section-heading">
          <div>
            <p className="eyebrow">Meet your next little obsession</p>
            <h2>
              Our Sweetest <em>Favourites.</em>
            </h2>
          </div>
          <Link href="/menu" className="text-link">
            View full menu <ArrowUpRight size={17} />
          </Link>
        </div>
        <p className="section-note">
          Four sweet stars from our sample menu. Imagined for your next happy moment.
        </p>
      </Reveal>
      <MenuExplorer mode="featured" />
      <p className="sample-note">
        Sample creations & illustrative prices. Actual café offerings may differ.
      </p>
    </section>
  );
}
export function MenuPreview() {
  return (
    <section className="section menu-preview-section">
      <div className="container">
        <Reveal className="center-heading">
          <p className="eyebrow">A little something for every craving</p>
          <h2>
            Find your <em>sweet spot.</em>
          </h2>
          <p>From the first sip to the very last crumb.</p>
        </Reveal>
        <MenuExplorer mode="preview" />
        <div className="section-bottom">
          <p className="sample-note">
            A sample menu, imagined with love. All prices are illustrative.
          </p>
          <Button href="/menu" secondary>
            Explore the full menu
          </Button>
        </div>
      </div>
    </section>
  );
}
export function Signature() {
  return (
    <section className="signature-section">
      <div className="signature-photo">
        <Image
          src="/images/products/strawberries.webp"
          alt="Original concept photograph of bright fresh strawberries spilling from a ceramic bowl"
          fill
          sizes="(max-width: 760px) 100vw, 50vw"
        />
      </div>
      <Reveal className="signature-copy">
        <p className="eyebrow">Life’s little delicious pauses</p>
        <h2>
          Made for Your
          <br />
          <em>Sweetest</em>
          <br />
          Moments.
        </h2>
        <p>
          For the catch-ups, the celebrations,
          <br />
          and the lovely little just-becauses.
        </p>
        <Button href="/menu" light>
          Explore desserts
        </Button>
        <Berry className="signature-berry" outline />
      </Reveal>
    </section>
  );
}
export function Reviews() {
  return (
    <section className="reviews-section section container">
      <Reveal>
        <MessageCircle className="review-icon" size={30} strokeWidth={1.3} />
        <p className="eyebrow">A little word of mouth</p>
        <h2>
          Sweet treats.
          <br />
          <em>Real conversations.</em>
        </h2>
        {testimonials.length > 0 ? (
          <div className="verified-testimonials">
            {testimonials.map((t) => (
              <figure key={t.name}>
                <blockquote>{t.quote}</blockquote>
                <figcaption>
                  <a href={t.sourceUrl} target="_blank" rel="noopener noreferrer">
                    {t.name}
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : (
          <p>
            The best stories come from the people who stop by.
            <br />
            See what customers say on Google Maps.
          </p>
        )}
        <Button href={site.mapsUrl} external secondary>
          See what our customers say
        </Button>
      </Reveal>
    </section>
  );
}
export function HomeGallery() {
  return <GalleryRibbon />;
}
