import type { MetadataRoute } from "next";
import { site, navigation } from "@/config/site";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return site.allowIndexing
    ? navigation.map((n) => ({
        url: `${site.url}${n.href}`,
        changeFrequency: "monthly" as const,
        priority: n.href === "/" ? 1 : 0.7,
      }))
    : [];
}
