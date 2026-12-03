import Image from "next/image";
import Link from "next/link";
import { JsonLd, SITE_URL } from "@/lib/seo";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { AppStoreLinks } from "@/app/components/app-store-links";
import { ScreenshotPreview } from "@/app/components/screenshot-preview";
import {
  copy,
  DATE_MODIFIED,
  FEET,
  INSTAGRAM_URL,
  PATHS,
  type JylyCopy,
  type JylyLocale,
} from "./content";

const SCREENSHOT = "/images/screenshots/jyly.webp";
const HITS = [0, 1, 2, 3, 4, 5];

function distance(m: number) {
  return `${m} m / ${FEET[m]} ft`;
}

function structuredData(locale: JylyLocale, t: JylyCopy) {
  const url = `${SITE_URL}${PATHS[locale]}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": url,
      url,
      name: t.about.heading,
      inLanguage: t.lang,
      description: t.meta.description,
      dateModified: DATE_MODIFIED,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "dgputt", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: t.breadcrumb, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: t.lang,
      mainEntity: t.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];
}

function About({ t }: { t: JylyCopy }) {
  return (
    <section
      id="what-is-jyly"
      className="!mt-4 scroll-mt-8 grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(12rem,16rem)] md:gap-10 lg:gap-16"
    >
      <div className="min-w-0 space-y-4">
        <h1 className="tracking-tight text-balance">{t.about.heading}</h1>
        {t.about.body.map((p) => (
          <p key={p} className="max-w-prose text-pretty text-foreground/80 sm:text-lg">{p}</p>
        ))}
        <dl className="grid max-w-xl grid-cols-3 divide-x rounded-2xl border bg-card py-3">
          {t.quickFacts.map(({ value, label }) => (
            <div key={label} className="px-3 text-center sm:px-5">
              <dt className="font-display text-xl font-bold tabular-nums sm:text-2xl">{value}</dt>
              <dd className="mt-0.5 text-xs text-subtle-foreground sm:text-sm">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
      <figure className="flex flex-col items-center gap-2.5 md:pt-16">
        <ScreenshotPreview src={SCREENSHOT} alt={t.app.alt} className="rounded-2xl">
          <Image
            src={SCREENSHOT}
            alt={t.app.alt}
            width={1320}
            height={2868}
            loading="eager"
            className="h-auto w-36 rounded-2xl border-2 border-foreground sm:w-40"
          />
        </ScreenshotPreview>
        <figcaption className="max-w-[24ch] text-center text-sm text-foreground/70">
          {t.app.caption}
        </figcaption>
      </figure>
    </section>
  );
}

function Example({ t }: { t: JylyCopy }) {
  return (
    <p id="example" className="max-w-prose scroll-mt-8 text-pretty text-foreground/80">
      {t.example.text}
    </p>
  );
}

function Why({ t }: { t: JylyCopy }) {
  return (
    <section id="why-play" className="scroll-mt-8 space-y-4">
      <h2>{t.why.heading}</h2>
      <ol className="grid gap-x-8 gap-y-5 rounded-3xl border bg-card p-6 sm:grid-cols-2 sm:p-8">
        {t.why.items.map(({ title, body }, i) => (
          <li key={title} className="flex gap-4">
            <span
              aria-hidden="true"
              className="grid size-8 shrink-0 place-items-center rounded-full bg-secondary text-sm font-bold text-secondary-foreground"
            >
              {i + 1}
            </span>
            <div>
              <p className="font-semibold">{title}</p>
              <p className="text-pretty text-foreground/80">{body}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Rules({ t }: { t: JylyCopy }) {
  return (
    <section id="rules" className="scroll-mt-8 space-y-4">
      <h2>{t.rules.heading}</h2>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="rounded-3xl border bg-card p-6 sm:p-8">
          <dl className="divide-y">
            {t.rules.items.map(({ label, value }) => (
              <div key={label} className="grid gap-1 py-3 first:pt-0 last:pb-0 sm:grid-cols-[9rem_1fr] sm:gap-4">
                <dt className="font-semibold">{label}</dt>
                <dd className="text-foreground/80 tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <Ladder t={t} />
      </div>
    </section>
  );
}

function Ladder({ t }: { t: JylyCopy }) {
  return (
    <div id="distance-table" className="scroll-mt-8 space-y-3 rounded-3xl border bg-card p-6 sm:p-8">
      <h3>{t.ladder.heading}</h3>
      <p className="text-sm text-foreground/80">{t.ladder.intro}</p>
      <Table className="text-base">
        <TableHeader>
          <TableRow className="border-track">
            <TableHead scope="col">{t.ladder.hits}</TableHead>
            <TableHead scope="col" className="text-right">{t.ladder.next}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {HITS.map((h) => (
            <TableRow key={h} className="border-muted">
              <th scope="row" className="p-2 text-left font-medium tabular-nums">
                {t.ladder.rowLabel(h)}
              </th>
              <TableCell className="text-right font-display font-bold tabular-nums">
                {distance(5 + h)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

const LEADERBOARD = "/images/screenshots/jyly_top10_2026_10.png";

function GoodScore({ t }: { t: JylyCopy }) {
  return (
    <section
      id="good-score"
      aria-labelledby="good-score-heading"
      className="scroll-mt-8 grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(14rem,20rem)] md:gap-10 lg:gap-16"
    >
      <div className="max-w-prose space-y-3">
        <h2 id="good-score-heading">{t.good.heading}</h2>
        {t.good.story.map((p) => (
          <p key={p} className="text-pretty text-foreground/80">{p}</p>
        ))}
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 hover:text-primary"
        >
          {t.good.instagram}
        </a>
      </div>
      <figure className="flex flex-col items-center gap-2.5">
        <ScreenshotPreview src={LEADERBOARD} alt={t.good.leaderboardAlt} className="rounded-2xl">
          <Image
            src={LEADERBOARD}
            alt={t.good.leaderboardAlt}
            width={1080}
            height={1080}
            className="h-auto w-64 rounded-2xl border sm:w-80"
          />
        </ScreenshotPreview>
        <figcaption className="max-w-[28ch] text-center text-sm text-foreground/70">
          {t.good.leaderboardCaption}
        </figcaption>
      </figure>
    </section>
  );
}

const STATS_SCREENSHOT = "/images/screenshots/jyly_progress.webp";

function InTheApp({ t }: { t: JylyCopy }) {
  return (
    <section id="app" className="scroll-mt-8 space-y-6 rounded-3xl border bg-card p-6 sm:p-8">
      <div className="space-y-2">
        <h2>{t.app.heading}</h2>
        <p className="max-w-prose text-pretty text-foreground/80">{t.app.intro}</p>
      </div>
      <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(10rem,13rem)] md:gap-10">
        <dl className="space-y-5">
          {t.app.items.map(({ title, body, premium }) => (
            <div key={title}>
              <dt className="flex flex-wrap items-center gap-2 font-semibold">
                {title}
                {premium && (
                  <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-semibold text-secondary-foreground">
                    {t.app.subscription}
                  </span>
                )}
              </dt>
              <dd className="max-w-prose text-pretty text-foreground/80">{body}</dd>
            </div>
          ))}
        </dl>
        <figure className="flex flex-col items-center gap-2.5">
          <ScreenshotPreview src={STATS_SCREENSHOT} alt={t.app.statsAlt} className="rounded-2xl">
            <Image
              src={STATS_SCREENSHOT}
              alt={t.app.statsAlt}
              width={1320}
              height={2868}
              className="h-auto w-36 rounded-2xl border-2 border-foreground sm:w-40"
            />
          </ScreenshotPreview>
          <figcaption className="max-w-[24ch] text-center text-sm text-foreground/70">
            {t.app.statsCaption}
          </figcaption>
        </figure>
      </div>
      <AppStoreLinks />
    </section>
  );
}

function Faq({ t }: { t: JylyCopy }) {
  return (
    <section id="faq" className="scroll-mt-8 space-y-4">
      <h2>{t.faqHeading}</h2>
      <Accordion className="rounded-3xl border bg-card px-2 sm:px-4 [&_[data-slot=accordion-content]]:text-base [&_[data-slot=accordion-trigger]]:text-base">
        {t.faqs.map((f) => (
          <AccordionItem key={f.q}>
            <AccordionTrigger>{f.q}</AccordionTrigger>
            <AccordionContent>
              <p className="max-w-prose text-pretty">{f.a}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

export function JylyPage({ locale }: { locale: JylyLocale }) {
  const t = copy[locale];
  return (
    // The root layout sets <html lang="en">; this marks the Norwegian page's
    // own content as nb so screen readers and search engines read it right.
    <div lang={t.lang} className="space-y-10 px-4 py-8 sm:space-y-12 sm:px-8 sm:py-12 lg:px-10">
      {structuredData(locale, t).map((d, i) => (
        <JsonLd key={i} data={d} />
      ))}

      <div className="flex flex-wrap items-center justify-between gap-2">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-foreground/70">
          <Link href="/" className="underline-offset-4 hover:underline">
            dgputt
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-foreground">{t.breadcrumb}</span>
        </nav>
        <Link
          href={t.switchHref}
          hrefLang={t.switchLang}
          lang={t.switchLang}
          className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4 hover:text-primary"
        >
          {t.switchLabel}
        </Link>
      </div>

      <About t={t} />
      <Rules t={t} />
      <Example t={t} />
      <Why t={t} />
      <GoodScore t={t} />
      <InTheApp t={t} />
      <Faq t={t} />
    </div>
  );
}
