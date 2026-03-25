import type { JSX } from "react";
import type { Metadata } from "next";
import { Contact } from "@/components/Contact";

export const metadata: Metadata = {
  title: "Obiljon Portfolio",
  description: "FullStack Developer Portfolio",
};

export default function Page(): JSX.Element {
  return (
    <main>
      <div id="contact">
        <Contact />
      </div>{" "}
    </main>
  );
}
