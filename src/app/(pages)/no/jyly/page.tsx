import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { copy, PATHS } from "../../jyly/content";
import { JylyPage } from "../../jyly/jyly-page";

export const metadata: Metadata = {
  ...pageMetadata({
    path: PATHS.no,
    title: copy.no.meta.title,
    description: copy.no.meta.description,
    languages: { en: PATHS.en, nb: PATHS.no, "x-default": PATHS.en },
    locale: "nb_NO",
  }),
  keywords: [
    "jyly",
    "jyly regler",
    "puttespill discgolf",
    "putteøvelse discgolf",
  ],
};

export default function Page() {
  return <JylyPage locale="no" />;
}
