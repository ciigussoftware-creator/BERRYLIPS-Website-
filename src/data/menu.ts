import type { MenuItem } from "@/types/menu";
type ItemInput = [string, MenuItem["category"], number, string, string, boolean?];
const rows: ItemInput[] = [
  [
    "Strawberry Cheesecake",
    "Cheesecakes",
    1450,
    "cheesecake",
    "A creamy vanilla cheesecake, golden biscuit base and a generous ribbon of strawberry compote.",
  ],
  [
    "Strawberry Waffle",
    "Waffles",
    1650,
    "waffle",
    "Golden Belgian waffle, juicy strawberries, softly whipped cream and a little berry magic.",
  ],
  [
    "Strawberry Milkshake",
    "Beverages",
    1150,
    "milkshake",
    "A dreamy strawberry and vanilla shake, finished with whipped cream.",
  ],
  [
    "Strawberry Ice Cream",
    "Ice Cream",
    850,
    "icecream",
    "Three pretty pink scoops, strawberry pieces and a light berry drizzle.",
  ],
  [
    "Berry Bliss Bowl",
    "Strawberry Specials",
    1350,
    "strawberries",
    "A bowl of strawberries with vanilla cream and a sprinkle of biscuit crumble.",
  ],
  [
    "Chocolate-dipped Strawberries",
    "Strawberry Specials",
    1250,
    "dipped",
    "A proposed chocolate-dipped variation of our strawberry bowl.",
  ],
  [
    "Strawberries & Cream",
    "Strawberry Specials",
    950,
    "strawberries",
    "Simply strawberries and a cloud of softly whipped vanilla cream.",
  ],
  [
    "Berry Crumble Cup",
    "Strawberry Specials",
    1100,
    "cheesecake",
    "Layers of strawberry compote, vanilla cream and golden biscuit crumble.",
  ],
  [
    "Chocolate Berry Waffle",
    "Waffles",
    1750,
    "waffle",
    "Our sample waffle with a proposed chocolate sauce finish.",
  ],
  [
    "Classic Cream Waffle",
    "Waffles",
    1250,
    "waffle",
    "A golden waffle with cream, strawberries and a dusting of icing sugar.",
  ],
  [
    "Berry Double Waffle",
    "Waffles",
    2150,
    "waffle",
    "An extra generous strawberry waffle stack, made for sharing.",
  ],
  [
    "Berry Swirl Cheesecake",
    "Cheesecakes",
    1550,
    "cheesecake",
    "Silky cheesecake with a strawberry swirl and a buttery crumb base.",
  ],
  [
    "Cheesecake for Two",
    "Cheesecakes",
    2450,
    "cheesecake",
    "Two slices of strawberry cheesecake for a sweet little catch-up.",
  ],
  [
    "Berry Sundae",
    "Ice Cream",
    1250,
    "icecream",
    "Strawberry ice cream, berry compote, cream and biscuit crumble.",
  ],
  [
    "Little Berry Scoop",
    "Ice Cream",
    450,
    "icecream",
    "One scoop of strawberry ice cream. A little treat for any kind of day.",
  ],
  [
    "Strawberry Float",
    "Beverages",
    1050,
    "milkshake",
    "A proposed strawberry soda float with a scoop of vanilla ice cream.",
  ],
  [
    "Berry Cream Shake",
    "Beverages",
    1250,
    "milkshake",
    "A richer strawberry shake topped with an extra swirl of cream.",
  ],
  [
    "Strawberry Cooler",
    "Beverages",
    850,
    "cooler",
    "A proposed refreshing strawberry and lime drink over ice.",
  ],
  [
    "Savoury Cheese Waffle",
    "Savouries",
    1450,
    "savoury",
    "A proposed savoury waffle with melted cheese and a side salad.",
    false,
  ],
  [
    "Café Toastie",
    "Savouries",
    1100,
    "toastie",
    "A proposed cheese and tomato toastie for a savoury pause.",
    false,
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
  ([name, category, price, image, description, available], i) => ({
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
    isAvailable: available !== false,
    isFeatured: i < 4,
    dietaryTags:
      category === "Savouries"
        ? ["Proposed recipe", "Dietary details pending"]
        : ["Sample: vegetarian", "Contains dairy", "Recipe to be confirmed"],
  }),
);
