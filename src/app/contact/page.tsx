import { pageMetadata } from "@/lib/metadata";
import { ArrowUpRight, Phone, ShoppingBag } from "lucide-react";
import { PageHeading } from "@/components/shared/page-heading";
import { Visit } from "@/components/shared/visit";
import { site } from "@/config/site";
export const metadata = pageMetadata(
  "Find Your Way to Something Sweet",
  "Find BERRYLIPS at No. 152C4, Stanley Thilakarathna Mawatha, Nugegoda, Sri Lanka. Call +94 11 280 9678 for current details.",
  "/contact",
);
export default function ContactPage() {
  return (
    <>
      <PageHeading
        eyebrow="Good things are just around the corner"
        description="Planning a sweet little detour? Here’s how to find BERRYLIPS in Nugegoda."
      >
        Your next
        <br />
        <em>happy place.</em>
      </PageHeading>
      <Visit full />
      <section className="container contact-extras section">
        <div>
          <ShoppingBag size={28} strokeWidth={1.4} />
          <h2>
            A little treat,
            <br />
            <em>your way.</em>
          </h2>
          {site.orderUrl ? (
            <a className="button" href={site.orderUrl} target="_blank" rel="noopener noreferrer">
              Order Online <ArrowUpRight size={16} />
            </a>
          ) : (
            <>
              <p>Fancy something to take away? Give the café a call to ask about ordering.</p>
              <a className="text-link" href={site.phoneHref}>
                <Phone size={16} />
                Call {site.phone}
                <ArrowUpRight size={16} />
              </a>
            </>
          )}
          {site.whatsappNumber && (
            <a
              className="text-link"
              href={`https://wa.me/${site.whatsappNumber.replace(/\D/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Chat on WhatsApp <ArrowUpRight size={16} />
            </a>
          )}
        </div>
        <div>
          <p className="eyebrow">Before you stop by</p>
          <h3>Make it a lovely visit.</h3>
          <p>
            Please call ahead to confirm opening hours, menu availability and any dietary needs.
          </p>
          {site.socials.length > 0 && (
            <div className="contact-socials">
              {site.socials.map((s) => (
                <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.name}
                  <ArrowUpRight size={16} />
                </a>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
