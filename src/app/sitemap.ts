import type { MetadataRoute } from "next";
import { alternates, languages } from "@/i18n/languages";
import { SITE_URL, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...languages.map((l) => ({
      url: `${SITE_URL}${l.path}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 1,
      images: [`${SITE_URL}${site.image}`],
      alternates: { languages: alternates(SITE_URL) },
    })),
    { url: `${SITE_URL}${site.cv}`, lastModified: now, changeFrequency: "yearly", priority: 0.6 },
  ];
}
