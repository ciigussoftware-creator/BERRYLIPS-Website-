export const site = {
  name: "BERRYLIPS",
  tagline: "A LITTLE BERRY HAPPINESS",
  description:
    "A little happiness in every strawberry. Discover a strawberry-inspired dessert café concept in Nugegoda, Sri Lanka.",
  location: "Nugegoda, Sri Lanka",
  address: "No. 152C4, Stanley Thilakarathna Mawatha, Nugegoda, Sri Lanka.",
  phone: "+94 11 280 9678",
  phoneHref: "tel:+94112809678",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=BERRYLIPS+Nugegoda&query_place_id=ChIJXY6jSe9b4joRExupuK8ZN4U",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=BERRYLIPS%20Nugegoda&t=&z=15&ie=UTF8&iwloc=&output=embed",
  openingHours: null as string | null,
  orderUrl: null as string | null,
  whatsappNumber: null as string | null,
  socials: [] as { name: string; url: string }[],
  logo: null as string | null,
  developer: {
    name: "Ciigus Software",
    url: "https://www.ciigus.com/",
    logo: "/images/brand/ciigus.webp",
  },
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  verifiedBusiness: false,
  disclosure: "An unofficial website concept. Menu, prices and imagery are for demonstration only.",
  menuDisclosure:
    "A taste of what could be. All dishes, prices, availability and dietary details below are illustrative, awaiting café approval.",
};
export const navigation = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Our Story", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];
export interface Testimonial {
  name: string;
  quote: string;
  sourceUrl: string;
}
// Add only authorised, verified testimonials.
export const testimonials: Testimonial[] = [];
