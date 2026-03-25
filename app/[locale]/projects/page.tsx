import type { JSX } from "react";
import type { Metadata } from "next";
import { Projects } from "@/components/Projects";

export const metadata: Metadata = {
  title: "Obiljon Portfolio",
  description: "FullStack Developer Portfolio",
};
export default function Page(): JSX.Element {
  return (
    <main className="mt-20">
      <div id="projects">
        <Projects />
      </div>{" "}
    </main>
  );
}
