import type { Metadata } from "next";
import { site } from "@/config/site";
export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    ...(site.allowIndexing ? { alternates: { canonical: `${site.url}${path}` } } : {}),
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: `${site.url}${path}`,
      type: "website",
      images: [
        {
          url: `${site.url}/images/hero/waffle.webp`,
          width: 1536,
          height: 1024,
          alt: "Original BERRYLIPS strawberry waffle concept imagery",
        },
      ],
    },
  };
}
