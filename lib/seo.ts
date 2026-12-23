import { routing } from "@/i18n/routing";

/** Every page of the site, as the path after the locale prefix. */
export const pagePaths = ["", "/about", "/skills", "/projects", "/contact"] as const;
export type PagePath = (typeof pagePaths)[number];

/**
 * Canonical URL plus hreflang links to the same page in every locale.
 * Paths are relative; Next resolves them against `metadataBase`.
 */
export function alternatesFor(locale: string, path: PagePath) {
  const languages: Record<string, string> = {};
  for (const l of routing.locales) languages[l] = `/${l}${path}`;
  languages["x-default"] = `/${routing.defaultLocale}${path}`;

  return { canonical: `/${locale}${path}`, languages };
}

/** Share-preview image for a locale (rendered 1200×630 PNGs in /public). */
export function ogImageFor(locale: string, alt: string) {
  return {
    url: `/og-${locale === "ar" ? "ar" : "en"}.png`,
    width: 1200,
    height: 630,
    alt,
  };
}
