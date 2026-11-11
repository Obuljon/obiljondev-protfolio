import type { JSX } from "react";
import type { Metadata } from "next";
import { Skills } from "@/components/Skills";
import { getPageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return getPageMetadata((await params).locale, "skills");
}

export default function Page(): JSX.Element {
  return (
    <main className="mt-20">
      <div id="skills">
        <Skills />
      </div>
    </main>
  );
}
