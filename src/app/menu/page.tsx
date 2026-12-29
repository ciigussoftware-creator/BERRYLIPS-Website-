import { pageMetadata } from "@/lib/metadata";
import { PageHeading } from "@/components/shared/page-heading";
import { MenuExplorer } from "@/components/menu/menu-explorer";
import { site } from "@/config/site";
export const metadata = pageMetadata(
  "The Sweet Menu",
  "Explore a sample menu of strawberry desserts, waffles, cheesecakes, ice cream and drinks. Illustrative menu and prices in Sri Lankan Rupees.",
  "/menu",
);
export default function MenuPage() {
  return (
    <>
      <PageHeading
        eyebrow="Something lovely is on the menu"
        description="A little sweet, a little indulgent, a whole lot of strawberry. Take your time. Find your favourite."
      >
        Follow your
        <br />
        <em>sweet tooth.</em>
      </PageHeading>
      <section className="container menu-page-section" aria-label="Digital sample menu">
        <div className="demo-notice">
          <span className="notice-dot" />
          <p>
            <strong>A taste of the concept.</strong> {site.menuDisclosure}
          </p>
        </div>
        <MenuExplorer />
        <div className="menu-footnote">
          <p>
            Please ask the café about actual offerings, prices, ingredients and allergens. No orders
            are accepted on this concept site.
          </p>
          <a href={site.phoneHref}>Questions? {site.phone}</a>
        </div>
      </section>
    </>
  );
}
