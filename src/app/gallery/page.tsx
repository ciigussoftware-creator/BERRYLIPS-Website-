import { pageMetadata } from "@/lib/metadata";
import { PageHeading } from "@/components/shared/page-heading";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { Button } from "@/components/ui/button";
export const metadata = pageMetadata(
  "The Berry Moodboard",
  "A strawberry-inspired visual moodboard of dessert, drink and café concept photography. Explore the BERRYLIPS gallery.",
  "/gallery",
);
export default function GalleryPage() {
  return (
    <>
      <PageHeading
        eyebrow="Looks good. Feels lovely."
        description="A little collection of strawberry daydreams. Click a photograph and stay a little longer."
      >
        Life through
        <br />
        <em>berry-tinted glasses.</em>
      </PageHeading>
      <section className="container gallery-page-section" aria-label="Concept photography gallery">
        <GalleryGrid />
      </section>
      <section className="gallery-end section container">
        <p className="eyebrow">Craving a little more?</p>
        <h2>
          From eye candy
          <br />
          <em>to something sweet.</em>
        </h2>
        <Button href="/menu">Explore our menu</Button>
      </section>
    </>
  );
}
