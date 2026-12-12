import type { MetadataRoute } from "next";
import { profileEn } from "@/data/profile.en";
import { getSiteUrl, locales } from "@/lib/i18n";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const lastModified = new Date();

  const entries: MetadataRoute.Sitemap = [
    {
      url: `${siteUrl}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];

  for (const lang of locales) {
    entries.push({
      url: `${siteUrl}/${lang}/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    });
    entries.push({
      url: `${siteUrl}/${lang}/resume/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    });

    for (const study of profileEn.caseStudies) {
      entries.push({
        url: `${siteUrl}/${lang}/projects/${study.slug}/`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.8,
      });
    }
  }

  return entries;
}
