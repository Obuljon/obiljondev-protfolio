import type { JSX } from "react";
import type { Metadata } from "next";
import { Hero } from "@/components/Hero";
import { getPageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  return getPageMetadata((await params).locale, "home", "");
}

export default function Page(): JSX.Element {
  return (
    <main className="mt-20">
      <div id="home">
        <Hero />
      </div>{" "}
    </main>
  );
}
