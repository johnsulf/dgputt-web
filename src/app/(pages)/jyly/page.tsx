import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { copy, LANGUAGES, PATHS } from "./content";
import { JylyPage } from "./jyly-page";

export const metadata: Metadata = {
  ...pageMetadata({
    path: PATHS.en,
    title: copy.en.meta.title,
    description: copy.en.meta.description,
    languages: LANGUAGES,
  }),
  keywords: [
    "jyly",
    "jyly putting game",
    "jyly rules",
    "disc golf putting drill",
    "disc golf putting game",
  ],
};

export default function Page() {
  return <JylyPage locale="en" />;
}
