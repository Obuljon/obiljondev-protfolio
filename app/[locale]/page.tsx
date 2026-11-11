import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import type { Metadata } from "next";
import {
  getAbsoluteUrl,
  getPageMetadata,
  profileImagePath,
  siteName,
} from "@/lib/seo";
import { socialProfiles } from "@/lib/social-profiles";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return getPageMetadata((await params).locale, "home");
}

export default async function Home({ params }: Props) {
  const { locale } = await params;
  const personUrl = getAbsoluteUrl(`/${locale}`);
  const imageUrl = getAbsoluteUrl(profileImagePath);
  const structuredData = personUrl
    ? {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "Person",
            "@id": `${personUrl}#person`,
            name: "Obiljon Rakhimov",
            alternateName: ["Obiljon", "Obiljon Dev", "OBUL dev"],
            url: personUrl,
            jobTitle: "FullStack Developer",
            ...(imageUrl ? { image: imageUrl } : {}),
            sameAs: [
              socialProfiles.instagram,
              socialProfiles.telegram,
              socialProfiles.hh,
            ],
          },
          {
            "@type": "WebSite",
            "@id": `${personUrl}#website`,
            url: personUrl,
            name: siteName,
            inLanguage: locale,
            about: { "@id": `${personUrl}#person` },
          },
          {
            "@type": "WebPage",
            "@id": `${personUrl}#webpage`,
            url: personUrl,
            name: siteName,
            inLanguage: locale,
            isPartOf: { "@id": `${personUrl}#website` },
            about: { "@id": `${personUrl}#person` },
          },
        ],
      }
    : undefined;

  return (
    <>
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      )}
      <main className="mt-20">
        <div id="home">
          <Hero />
        </div>
        <div id="skills">
          <Skills />
        </div>
        <div id="experience">
          <Experience />
        </div>
        <div id="projects">
          <Projects />
        </div>
        <div id="contact">
          <Contact />
        </div>
      </main>
    </>
  );
}
