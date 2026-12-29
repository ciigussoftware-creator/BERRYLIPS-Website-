import { MapPin, Phone, Clock } from "lucide-react";
import { site } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { LocationMap } from "./location-map";
export function Visit({ full = false }: { full?: boolean }) {
  return (
    <section className={`visit-section section ${full ? "visit-full" : ""}`}>
      <div className="container visit-grid">
        <Reveal className="visit-copy">
          <p className="eyebrow">Your next sweet stop</p>
          <h2>
            A little closer to
            <br />
            <em>something sweet.</em>
          </h2>
          <p>
            Find your way to BERRYLIPS in Nugegoda.
            <br />
            We’ll leave the daydreaming to you.
          </p>
          <div className="contact-details">
            <div>
              <MapPin size={20} />
              <div>
                <h3>Come say hello</h3>
                <address>{site.address}</address>
              </div>
            </div>
            <div>
              <Phone size={19} />
              <div>
                <h3>Give us a ring</h3>
                <a href={site.phoneHref}>{site.phone}</a>
              </div>
            </div>
            <div>
              <Clock size={19} />
              <div>
                <h3>Opening hours</h3>
                <p>{site.openingHours || "Please call the café to confirm opening hours."}</p>
              </div>
            </div>
          </div>
          <Button href={site.mapsUrl} external>
            Get directions
          </Button>
        </Reveal>
        <Reveal>
          <LocationMap />
        </Reveal>
      </div>
    </section>
  );
}
