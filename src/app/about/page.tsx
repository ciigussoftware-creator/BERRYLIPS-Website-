import { pageMetadata } from "@/lib/metadata";
import Image from "@/components/ui/image";
import { PageHeading } from "@/components/shared/page-heading";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { BerryRibbon, Signature } from "@/components/home/sections";
import { copy } from "@/data/content";
import { Berry } from "@/components/shared/berry";
export const metadata = pageMetadata(
  "Our Little Story",
  "A strawberry-inspired café vision: lovely desserts, slow afternoons and sweet little moments in Nugegoda. Unofficial BERRYLIPS concept.",
  "/about",
);
export default function AboutPage() {
  return (
    <>
      <PageHeading
        eyebrow="Sweet at heart"
        description="A little love. A lot of strawberries. A place in your day for something lovely."
      >
        Some things are
        <br />
        <em>better with berries.</em>
      </PageHeading>
      <section className="container about-intro">
        <Reveal className="about-wide-image">
          <Image
            src="/images/about/cafe.webp"
            alt="An original imagined café interior with blush seating and cream tables, not the actual BERRYLIPS café"
            fill
            priority
            sizes="90vw"
          />
          <span>A space imagined for sweet little moments · Concept imagery</span>
        </Reveal>
        <div className="about-manifesto">
          <p className="eyebrow">The feeling behind the concept</p>
          <Reveal>
            <h2>{copy.about.intro}</h2>
            <p>{copy.about.body}</p>
            <p className="small-copy">
              This is an independent creative vision, not a verified account of the café’s history,
              interior or practices.
            </p>
          </Reveal>
        </div>
      </section>
      <BerryRibbon />
      <section className="section container about-experience">
        <Reveal className="about-experience-copy">
          <p className="eyebrow">Pause. Indulge. Enjoy.</p>
          <h2>
            Good company.
            <br />
            Lovely treats.
            <br />
            <em>No occasion needed.</em>
          </h2>
          <p>{copy.about.experience}</p>
          <p>
            There’s no grand occasion required. Sometimes, a strawberry moment is reason enough.
          </p>
          <Button href="/contact" secondary>
            Come find us
          </Button>
          <Berry className="about-berry" outline />
        </Reveal>
        <Reveal className="about-product-image">
          <Image
            src="/images/products/cheesecake.webp"
            alt="Concept photograph of a strawberry cheesecake slice with fresh berries"
            fill
            sizes="(max-width:760px) 90vw, 45vw"
          />
        </Reveal>
      </section>
      <Signature />
    </>
  );
}
