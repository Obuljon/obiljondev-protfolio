import type { JSX } from "react";
import type { Metadata } from "next";
import { Skills } from "@/components/Skills";

export const metadata: Metadata = {
  title: "Obiljon Portfolio",
  description: "FullStack Developer Portfolio",
};

export default function Page(): JSX.Element {
  return (
    <main className="mt-20">
      <div id="skills">
        <Skills />
      </div>
    </main>
  );
}
