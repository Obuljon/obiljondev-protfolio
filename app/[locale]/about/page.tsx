import type { JSX } from "react";
import type { Metadata } from "next";
import { Experience } from "@/components/Experience";

export const metadata: Metadata = {
  title: "Obiljon Portfolio",
  description: "FullStack Developer Portfolio",
};

export default function Page(): JSX.Element {
  return (
    <main>
      <div id="experience">
        <Experience />
      </div>
    </main>
  );
}
