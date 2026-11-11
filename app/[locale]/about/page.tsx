import type { JSX } from "react";
import type { Metadata } from "next";
import { Experience } from "@/components/Experience";
import { getPageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return getPageMetadata((await params).locale, "about");
}

export default function Page(): JSX.Element {
  return (
    <main>
      <div id="experience">
        <Experience />
      </div>
    </main>
  );
}
