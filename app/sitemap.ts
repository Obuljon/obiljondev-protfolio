import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getAbsoluteUrl, getLocalizedPath } from "@/lib/seo";

const publicPages = [
  { path: "", priority: 1 },
  { path: "about", priority: 0.7 },
  { path: "skills", priority: 0.7 },
  { path: "projects", priority: 0.8 },
  { path: "contact", priority: 0.5 },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  if (!getAbsoluteUrl("/")) return [];

  return publicPages.flatMap(({ path, priority }) =>
    routing.locales.map((locale) => {
      const pathname = getLocalizedPath(locale, path);
      const languages = Object.fromEntries(
        routing.locales.map((language) => [
          language,
          getAbsoluteUrl(getLocalizedPath(language, path)),
        ]),
      ) as Record<string, string>;

      return {
        url: getAbsoluteUrl(pathname)!,
        alternates: { languages },
        changeFrequency: "monthly" as const,
        priority,
      };
    }),
  );
}
