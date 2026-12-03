import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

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

// Pages with a Norwegian twin. Both URLs list the same alternates (hreflang).
const languageAlternates: Record<string, Record<string, string>> = {
  "/jyly": { en: "/jyly", nb: "/no/jyly" },
  "/no/jyly": { en: "/jyly", nb: "/no/jyly" },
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
