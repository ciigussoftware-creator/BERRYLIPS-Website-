export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: "Desserts" | "Drinks" | "Café";
  title: string;
  tall?: boolean;
}
export const gallery: GalleryImage[] = [
  {
    id: "waffle",
    src: "/images/hero/waffle.webp",
    alt: "Concept: golden strawberry waffles topped with whipped cream",
    category: "Desserts",
    title: "A little berry indulgence",
    tall: true,
  },
  {
    id: "milkshake",
    src: "/images/products/milkshake.webp",
    alt: "Concept: a creamy pink strawberry milkshake in a ribbed glass",
    category: "Drinks",
    title: "Sip something sweet",
  },
  {
    id: "cafe",
    src: "/images/about/cafe.webp",
    alt: "Concept interior with blush seating, cream tables and warm natural light; not the actual café",
    category: "Café",
    title: "Slow afternoons",
    tall: true,
  },
  {
    id: "cheesecake",
    src: "/images/products/cheesecake.webp",
    alt: "Concept: strawberry cheesecake with a golden biscuit crust",
    category: "Desserts",
    title: "One more little bite",
  },
  {
    id: "preparation",
    src: "/images/about/preparation.webp",
    alt: "Concept: hands adding strawberry compote to a cream-topped waffle",
    category: "Café",
    title: "The sweet little details",
  },
  {
    id: "icecream",
    src: "/images/products/icecream.webp",
    alt: "Concept: pink strawberry ice cream with fresh strawberry halves",
    category: "Desserts",
    title: "Scoops of happiness",
    tall: true,
  },
  {
    id: "strawberries",
    src: "/images/products/strawberries.webp",
    alt: "Concept: a bowl brimming with bright red strawberries",
    category: "Desserts",
    title: "Our kind of red",
  },
];
