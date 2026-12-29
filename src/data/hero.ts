export interface HeroSlide {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
  position: string;
  mobilePosition: string;
}

export const heroSlides: HeroSlide[] = [
  {
    id: "strawberry-waffle",
    title: "Golden waffles, berry dreams",
    image: "/images/hero/cinematic-waffle.webp",
    imageAlt:
      "Original concept photograph of golden strawberry waffles and vanilla cream on an ivory plate, lit by warm window light on a dark wooden table",
    position: "center 55%",
    mobilePosition: "65% 45%",
  },
  {
    id: "strawberry-cheesecake",
    title: "A little slice of happiness",
    image: "/images/hero/cinematic-cheesecake.webp",
    imageAlt:
      "Original concept photograph of a strawberry cheesecake slice on an ivory plate with warm highlights and soft shadows",
    position: "center 55%",
    mobilePosition: "65% 45%",
  },
  {
    id: "strawberry-moments",
    title: "The sweetest little details",
    image: "/images/hero/cinematic-preparation.webp",
    imageAlt:
      "Original concept photograph of hands finishing a strawberry and cream waffle with a spoon of berry compote; not the actual café or its staff",
    position: "center 50%",
    mobilePosition: "60% 42%",
  },
];
