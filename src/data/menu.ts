import type { MenuItem } from "@/types/menu";
type ItemInput = [string, MenuItem["category"], number, string, string, string[]?];
// One dish per photograph, so every picture on the menu matches its dish.
const rows: ItemInput[] = [
  [
    "Strawberry Cheesecake",
    "Desserts",
    1450,
    "cheesecake",
    "A creamy vanilla cheesecake, golden biscuit base and a generous ribbon of strawberry compote.",
    ["Contains dairy"],
  ],
  [
    "Strawberry Waffle",
    "Desserts",
    1650,
    "waffle",
    "Golden Belgian waffle, juicy strawberries, softly whipped cream and a little berry magic.",
    ["Contains dairy"],
  ],
  [
    "Strawberry Milkshake",
    "Drinks",
    1150,
    "milkshake",
    "A dreamy strawberry and vanilla shake, finished with whipped cream.",
    ["Contains dairy"],
  ],
  [
    "Strawberry Ice Cream",
    "Desserts",
    850,
    "icecream",
    "Three pretty pink scoops, strawberry pieces and a light berry drizzle.",
    ["Contains dairy"],
  ],
  [
    "Chocolate-dipped Strawberries",
    "Desserts",
    1250,
    "dipped",
    "Ripe strawberries dipped in glossy dark chocolate.",
  ],
  [
    "Strawberries & Cream",
    "Desserts",
    950,
    "strawberries",
    "A generous bowl of strawberries with softly whipped vanilla cream on the side.",
    ["Contains dairy"],
  ],
  [
    "Strawberry Cooler",
    "Drinks",
    850,
    "cooler",
    "A refreshing strawberry and lime drink over ice.",
  ],
  [
    "Savoury Cheese Waffle",
    "Savouries",
    1450,
    "savoury",
    "A golden savoury waffle with melted cheese, herbs and a side salad.",
    ["Contains dairy"],
  ],
  [
    "Café Toastie",
    "Savouries",
    1100,
    "toastie",
    "A toasted cheese and tomato sandwich with a little green salad.",
    ["Contains dairy"],
  ],
];
const alt: Record<string, string> = {
  cheesecake: "Concept photograph of a strawberry cheesecake slice on an ivory plate",
  waffle: "Concept photograph of golden waffles with strawberries and whipped cream",
  milkshake: "Concept photograph of a strawberry milkshake with whipped cream",
  icecream: "Concept photograph of strawberry ice cream in a ceramic bowl",
  strawberries: "Concept photograph of ripe red strawberries in a cream bowl",
  dipped: "Concept photograph of chocolate-dipped strawberries on an ivory plate",
  cooler: "Concept photograph of an iced strawberry and lime cooler",
  savoury: "Concept photograph of a savoury cheese waffle with a green side salad",
  toastie: "Concept photograph of a toasted cheese and tomato sandwich",
};
export const menu: MenuItem[] = rows.map(
  ([name, category, price, image, description, dietaryTags = []], i) => ({
    id: `berry-${i + 1}`,
    name,
    slug: name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/-$/, ""),
    category,
    price,
    description,
    image: `/images/${image === "waffle" ? "hero/waffle" : `products/${image}`}.webp`,
    imageAlt: alt[image],
    isAvailable: true,
    isFeatured: i < 4,
    dietaryTags,
  }),
);
