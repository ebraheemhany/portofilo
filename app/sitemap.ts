import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { pagePaths } from "@/lib/seo";
import { profile } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (locale: string, path: string) =>
    `${profile.siteUrl}/${locale}${path}`;

  return routing.locales.flatMap((locale) =>
    pagePaths.map((path) => ({
      url: url(locale, path),
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((l) => [l, url(l, path)]),
        ),
      },
    })),
  );
}
