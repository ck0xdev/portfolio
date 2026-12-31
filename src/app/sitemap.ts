import type { MetadataRoute } from "next";
import { SITE_UPDATED_AT, SITE_URL } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: SITE_UPDATED_AT,
      changeFrequency: "monthly",
      priority: 1,
      images: [
        `${SITE_URL}/images/og.jpg`,
        `${SITE_URL}/images/hero.png`,
      ],
    },
  ];
}
