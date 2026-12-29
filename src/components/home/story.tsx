import Image from "@/components/ui/image";
import { copy } from "@/data/content";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Berry } from "@/components/shared/berry";
export function Story() {
  return (
    <section className="story-section section">
      <div className="container story-grid">
        <Reveal className="story-image">
          <Image
            src="/images/about/preparation.webp"
            alt="Concept photograph of hands adding strawberry compote to a cream-topped waffle"
            fill
            sizes="(max-width: 760px) 90vw, 46vw"
          />
          <div className="story-image-caption">Little details. Lovely moments.</div>
        </Reveal>
        <Reveal className="story-copy">
          <p className="eyebrow">{copy.story.eyebrow}</p>
          <h2>
            A Little Love,
            <br />A Lot of
            <br />
            <em>Strawberries.</em>
          </h2>
          <p>{copy.story.body}</p>
          <p>{copy.story.second}</p>
          <Button href="/about" secondary>
            Our little story
          </Button>
          <Berry className="story-berry" outline />
        </Reveal>
      </div>
    </section>
  );
}
