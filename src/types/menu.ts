export const categories = [
  "All",
  "Strawberry Specials",
  "Waffles",
  "Cheesecakes",
  "Ice Cream",
  "Beverages",
  "Savouries",
] as const;
export type Category = (typeof categories)[number];
export interface MenuItem {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: Exclude<Category, "All">;
  price: number;
  image: string;
  imageAlt: string;
  isAvailable: boolean;
  isFeatured: boolean;
  dietaryTags: string[];
}
