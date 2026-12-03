import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { LANGUAGES as JYLY_LANGUAGES, PATHS as JYLY_PATHS } from "./(pages)/jyly/content";

// Public, indexable pages only. /download (store redirect), /auth and the
// sign-in-gated /leagues routes are deliberately left out.
const paths = [
  "/",
  "/about",
  "/about/compete",
  "/guide",
  "/guide/players",
  "/jyly",
  "/no/jyly",
  "/team",
  "/contact",
  "/privacy-policy",
  "/delete-account",
];

// Pages with a Norwegian twin. Both URLs list the same alternates (hreflang)
// as the pages' own metadata.
const languageAlternates: Record<string, Record<string, string>> = {
  [JYLY_PATHS.en]: JYLY_LANGUAGES,
  [JYLY_PATHS.no]: JYLY_LANGUAGES,
};

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => {
    const languages = languageAlternates[path];
    return {
      url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
      ...(languages && {
        alternates: {
          languages: Object.fromEntries(
            Object.entries(languages).map(([lang, p]) => [lang, `${SITE_URL}${p}`]),
          ),
        },
      }),
    };
  });
}
