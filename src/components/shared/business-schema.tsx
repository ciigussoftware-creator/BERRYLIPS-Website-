import { site } from "@/config/site";
export function BusinessSchema() {
  if (!site.verifiedBusiness || !site.allowIndexing) return null;
  const data = {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    name: site.name,
    description: site.description,
    address: site.address,
    telephone: site.phone,
    url: site.url,
    hasMap: site.mapsUrl,
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
