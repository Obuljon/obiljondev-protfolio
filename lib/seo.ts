import type { Metadata } from "next";
import { routing } from "@/i18n/routing";

export const siteName = "Obiljon Dev";
const homepageTitle = "Obiljon Rakhimov — FullStack Developer | Obiljon Dev";
export const profileImagePath = "/photo_2023-12-01_01-04-19.jpg";
const identityKeywords = [
  "Obiljon Rakhimov",
  "Obiljon",
  "Obiljon dasturchi",
  "Obiljon dev",
  "OBUL dev",
  "Obiljon developer",
  "Obiljon FullStack Developer",
];

function getConfiguredSiteUrl(): URL | undefined {
  const value =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined);

  if (!value) return undefined;

  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.hostname === "localhost"
      ? url
      : undefined;
  } catch {
    return undefined;
  }
}

export const siteUrl = getConfiguredSiteUrl();

const metadataCopy = {
  uz: {
    home: "Obiljon Rakhimov — FullStack Developer. Obiljon Dev portfolio: React, Next.js, TypeScript va Node.js bilan zamonaviy web ilovalar.",
    about: "Obiljon Rakhimovning frontend, backend, ma’lumotlar bazalari va DevOps tajribasi haqida.",
    skills: "Obiljon Rakhimov ishlatadigan dasturlash tillari, frameworklar, ma’lumotlar bazalari va vositalar.",
    projects: "Obiljon Rakhimov yaratgan full-stack, frontend va backend loyihalari bilan tanishing.",
    contact: "Obiljon Rakhimov bilan loyiha yoki hamkorlik bo‘yicha bog‘laning.",
  },
  en: {
    home: "Obiljon Rakhimov — FullStack Developer. Obiljon Dev portfolio for modern web development with React, Next.js, TypeScript, and Node.js.",
    about: "Learn about Obiljon Rakhimov’s frontend, backend, database, and DevOps experience.",
    skills: "Programming languages, frameworks, databases, and tools used by Obiljon Rakhimov.",
    projects: "Explore full stack, frontend, and backend projects by Obiljon Rakhimov.",
    contact: "Contact Obiljon Rakhimov about a project or collaboration.",
  },
  ru: {
    home: "Обилжон Рахимов — FullStack-разработчик. Портфолио Obiljon Dev: веб-разработка на React, Next.js, TypeScript и Node.js.",
    about: "Опыт Обилжона Рахимова во frontend- и backend-разработке, базах данных и DevOps.",
    skills: "Языки программирования, фреймворки, базы данных и инструменты Обилжона Рахимова.",
    projects: "Full stack, frontend- и backend-проекты Обилжона Рахимова.",
    contact: "Свяжитесь с Обилжоном Рахимовым по вопросам проекта или сотрудничества.",
  },
} as const;

const pageTitles = {
  uz: {
    home: homepageTitle,
    about: "Men haqimda | Obiljon Dev",
    skills: "Texnik ko‘nikmalar | Obiljon Dev",
    projects: "Loyihalar | Obiljon Dev",
    contact: "Aloqa | Obiljon Dev",
  },
  en: {
    home: homepageTitle,
    about: "About | Obiljon Dev",
    skills: "Skills | Obiljon Dev",
    projects: "Projects | Obiljon Dev",
    contact: "Contact | Obiljon Dev",
  },
  ru: {
    home: "Обилжон Рахимов — FullStack-разработчик | Obiljon Dev",
    about: "Обо мне | Obiljon Dev",
    skills: "Навыки | Obiljon Dev",
    projects: "Проекты | Obiljon Dev",
    contact: "Контакты | Obiljon Dev",
  },
} as const;

export type SeoPage = keyof typeof pageTitles.en;

export function getPageMetadata(
  locale: string,
  page: SeoPage,
  pathname = page === "home" ? "" : `/${page}`,
): Metadata {
  const validLocale = routing.locales.includes(
    locale as (typeof routing.locales)[number],
  )
    ? (locale as keyof typeof pageTitles)
    : "en";
  const path = pathname.replace(/^\/+|\/+$/g, "");
  const localePath = (language: string) =>
    `/${language}${path ? `/${path}` : ""}`;
  const canonical = siteUrl ? localePath(validLocale) : undefined;
  const languages = siteUrl
    ? Object.fromEntries(
        routing.locales.map((language) => [language, localePath(language)]),
      )
    : undefined;
  const title = pageTitles[validLocale][page];
  const description = metadataCopy[validLocale][page];

  return {
    title,
    description,
    ...(page === "home" ? { keywords: identityKeywords } : {}),
    ...(siteUrl ? { metadataBase: siteUrl } : {}),
    alternates: {
      ...(canonical ? { canonical } : {}),
      ...(languages ? { languages } : {}),
    },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      siteName,
      title,
      description:
        page === "home"
          ? {
              uz: "Obiljon Rakhimov — FullStack Developer. Obiljon Dev portfolio.",
              en: "Obiljon Rakhimov — FullStack Developer. Obiljon Dev portfolio.",
              ru: "Обилжон Рахимов — FullStack-разработчик. Портфолио Obiljon Dev.",
            }[validLocale]
          : description,
      locale: { uz: "uz_UZ", en: "en_US", ru: "ru_RU" }[validLocale],
      ...(canonical ? { url: canonical } : {}),
      images: siteUrl
        ? [
            {
              url: profileImagePath,
              width: 600,
              height: 600,
              alt: "Obiljon Rakhimov, FullStack Developer",
            },
          ]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: siteUrl
        ? [{ url: profileImagePath, alt: "Obiljon Rakhimov, FullStack Developer" }]
        : [],
    },
  };
}

export function getLocalizedPath(locale: string, path = ""): string {
  return `/${locale}${path ? `/${path.replace(/^\/+|\/+$/g, "")}` : ""}`;
}

export function getAbsoluteUrl(path: string): string | undefined {
  return siteUrl ? new URL(path, siteUrl).toString() : undefined;
}
