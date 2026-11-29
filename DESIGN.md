# dgputt web design system

How dgputt.app should look and feel, and the rules for building pages.

**Token values live in [`src/app/globals.css`](src/app/globals.css). Never copy a
value into this file or hardcode it in a component. Change it in the CSS.**

---

## 1. Philosophy

dgputt.app is a lean, elegant site for disc golfers who want to putt better.
Its personality is **crafted**: calm, Scandinavian restraint, quiet confidence.
It should feel like a well-made sports tool, not a template.

1. **Clarity first.** A visitor always knows where they are, what this page is
   for and where to go next. Structure beats decoration. If a choice makes the
   page harder to scan, it loses.
2. **Lean.** Every element earns its place. Few colours, two fonts, flat
   bordered cards, generous whitespace. Remove before you add.
3. **Alive through interaction.** Pages come alive when you use them: tabs,
   menus, accordions and filters respond with clear, smooth feedback. Motion is
   moderate (see section 7) and always carries meaning. It is never ambient
   noise.
4. **Not generic.** Avoid the default "AI landing page" look:
   - no purple-to-blue gradients, glassmorphism or glowing blobs
   - no centred hero + three identical icon cards + testimonial carousel
   - no stock emoji as icons, no sparkle icons, no "Unlock the power of..."
   - no drop shadows used to fake depth

   Instead: real app screenshots, real numbers, asymmetric layouts, the
   basket-and-chains motif, disc golf language, and the brand blue and yellow
   used with confidence.
5. **A regular, well-defined system.** Same spacing steps, same radii, same
   heading scale on every page. A new page should look like dgputt without
   anyone having to think about it.

### Who we design for

Three visitors, weighted equally. Every page makes the path for each obvious:

| Visitor | Wants | Main path |
|---|---|---|
| New player | Decide whether to download | Home, App features, Download |
| League player | Check scores and standings | Live scores, league pages |
| League organiser | Set up and run a league | League guide, Compete |

---

## 2. Voice

Write like a **coach**: direct, encouraging, practical.

- Lead with what the player gets: "Make more putts from 10 metres", not
  "Our innovative platform enables...".
- Short sentences, active voice, second person ("you").
- Use real disc golf terms (C1, C2, putts, league night) without explaining
  the obvious.
- Sentence case for all headings, buttons and labels.
- No hype words: revolutionary, ultimate, unlock, seamless, supercharge.

---

## 3. Colour

All colours are CSS variables, used through Tailwind (`bg-primary`,
`text-muted-foreground` and so on). **The site is light only.** There are no
site dark tokens; the `@custom-variant dark` line stays so shadcn's `dark:`
classes never follow the OS setting.

| Token | Role | Use for | Don't use for |
|---|---|---|---|
| `primary` (blue) | Brand action colour | Primary buttons, link hover, focus ring, selected tab, leading score bars | Body text, panels with white body text (only 4.3:1) |
| `primary-deep` | Deep brand blue | Key idea panels (`bg-primary-deep text-primary-deep-foreground`), start of the brand gradient | Small accents |
| `secondary-bright` | Light yellow | Hover on yellow buttons, yellow headline numbers on `primary-deep` | Large areas |
| `brand-green` | Brand gradient end | The blue-to-green gradient on PDGA pills (`primary-deep` to `brand-green`) | Status meaning (use `success`) |
| `success` | Gaining | "Up" movement, live pulse, live chips (`bg-success/14`) | Text on white (3.4:1) |
| `success-strong` | Gaining, as text | "Ahead" scores and live labels on light surfaces | |
| `live` | Live dot | The small dot next to "Live" | Anything else |
| `subtle-foreground` | Strong secondary text | Meta lines, "tied", final-status pills. Darker than `muted-foreground` and passes AA | |
| `track`, `track-strong` | Neutral fills | Score bar tracks and table header lines; losing bars and outlined pills | Text |
| `secondary` (yellow) | Brand highlight | Site header bar, highlight pills, soft tinted panels (`bg-secondary/15`), "winner" and "you" markers | Text on white (fails contrast), more than one big yellow area per screen besides the header |
| `foreground` | Text | Headings and body. Use `text-foreground/80` for long paragraphs | |
| `muted-foreground` | Secondary text | Captions, metadata, labels, helper text | Anything the user must read to act |
| `background` | Page | Page canvas (off-white) | |
| `card` | Surface | Bordered cards (white on off-white) | |
| `muted` | Quiet surface | Hover rows, skeletons, inactive tabs | |
| `border` | Lines | Card outlines and dividers. Prefer a border over a shadow | |
| `destructive` (red-orange) | Danger and loss | Errors, delete actions, "behind" or "down" in scores, dev-data banner | Decoration |
| `chart-1` to `chart-5` | Data | Charts and series only, in that order | UI chrome |

**Key idea panels** use the deep primary blue
(`bg-primary-deep text-primary-deep-foreground`), at most one per page section.
It replaced the old navy `#092b46`. Plain `primary` is too light for white body
text.

**Third-party colours** (`--instagram-1` to `--instagram-3`) are only for that
brand's own link. Use them through `var()`, never as hex.

**Rules**

- Meaning stays fixed: green = gaining, red = losing, yellow = highlight or
  winner, blue = act here.
- Never rely on colour alone. Pair it with an arrow, sign, label or position.
- Text must meet WCAG AA contrast (4.5:1 body, 3:1 large text).

Live scores and the TV board have their own colour rules, including the only
dark surface on the site. See section 11.

---

## 4. Typography

Two fonts, loaded in [`src/app/layout.tsx`](src/app/layout.tsx) with
`next/font`.

| Font | Variable | Tailwind | Use for |
|---|---|---|---|
| **Bricolage Grotesque** | `--font-bricolage` | `font-display` | All headings (h1 to h6 get it automatically), big numbers, scores, stat values |
| **Inter** | `--font-inter` | default body | Body text, UI, buttons, tables, forms |

No other fonts. The one exception is `font-mono` (the system monospace stack,
nothing loaded) for formulas such as the rating calculation.

**Scale** (set in `globals.css`; only the homepage hero overrides it):

| Level | Size | Use |
|---|---|---|
| h1 | 2.25rem, hero up to 3.25rem | One per page |
| h2 | 1.875rem | Page sections |
| h3 | 1.5rem | Cards and sub-sections |
| body | 1rem, `sm:text-lg` for intro paragraphs | |
| small | `text-sm` | Metadata, helper text |

**Rules**

- Headings are bold (700), `tracking-tight`, `text-balance`.
- Paragraphs use `text-pretty` and stay under about 65 characters wide
  (`max-w-[44ch]` to `max-w-prose`).
- Numbers in scores and tables use `tabular-nums` so columns don't jump.

---

## 5. Page anatomy

Every page follows the same skeleton so visitors learn it once.

1. **Header.** Full-width yellow bar with `logo_plain.png` left and nav next to
   it. Desktop shows inline links; mobile uses the hamburger `Sheet` (current
   pattern, keep it).
2. **Hero.** h1 and a short coach-voice intro on the left, a real app
   screenshot in a phone frame on the right. Every page that describes a
   feature leads with its screenshot. The homepage is the reference.
3. **Section tabs (long pages only).** Guides and feature pages with more than
   three sections get a sticky tab bar under the header. It highlights the
   current section on scroll and jumps on click. Section ids use `scroll-mt-*`
   so headings land below the bar.
4. **Content sections.** h2 per section, bordered cards for grouped content,
   one primary-blue key idea panel at most per section.
5. **Page call to action.** One primary action, chosen by page:
   - marketing pages (home, features, compete, team): download the app
     (`AppStoreLinks`)
   - league and event pages: view scores or standings
   - guide pages: start or join a league
6. **Footer.** Minimal: logo mark, a few links, socials, legal. No sitemap
   columns, no big CTA block.

### Layout and spacing

- **Spacing** uses the 4px Tailwind scale. Section gap `space-y-10 sm:space-y-12`,
  card padding `p-6 sm:p-8`, page gutter `px-4 sm:px-8 lg:px-10`.
- **Radius** comes from `--radius` (1rem). Cards `rounded-3xl`, inner cards and
  images `rounded-2xl`, pills and avatars `rounded-full`, inputs and buttons
  follow the component defaults.
- **Depth** is flat. Cards are `rounded-3xl border bg-card` on
  `bg-background`. Shadows stay at the near-zero values in the CSS. Live
  scores are the one exception (section 11, "Cards").
- **Layouts are asymmetric** where it helps (text 60%, image 40%), not a grid
  of identical boxes.
- **Mobile first.** Every page works at 375px with no horizontal scroll. Tap
  targets are at least 44px (`min-h-11`).
- **One h1 per page**, then h2 sections in a clear order.

---

## 6. Components

Use [`src/components/ui/`](src/components/ui/) first. These are shadcn
components (`base-luma` style, see [`components.json`](components.json)).
Add new ones with the shadcn CLI so they pick up the tokens.

| Need | Use |
|---|---|
| Action | `Button` (`default` for the main action, `ghost` or `outline` for the rest). One primary button per view |
| Text link | Plain `Link` with `font-semibold underline underline-offset-4 hover:text-primary min-h-11` |
| Grouped content | `Card`, or a `rounded-3xl border bg-card` section |
| Status label | `Badge` |
| Switching views and section tabs | `Tabs` |
| Data | `Table` with `tabular-nums` |
| Overlay | `Dialog` on desktop, `Sheet` on mobile |
| Loading | `Skeleton` shaped like the real content |
| Forms | `Input`, `InputGroup`, `Select`, `Textarea`, `Label` |
| Collapsible help | `Accordion` |

Shared site components live in [`src/app/components/`](src/app/components/):
`layout/header`, `layout/footer`, `phone-frame`, `screenshot-preview`,
`app-store-links`, and the `league/` and `event/` views.

**Icons:** Hugeicons only (`@hugeicons/react` with `@hugeicons/core-free-icons`).
Stroke style, sized to the text next to them. Icons support a label; they don't
replace it.

---

## 7. Motion

Motion level is **moderate**, and most of it comes from interaction.

- **Interaction feedback (the main source of life).** Tabs slide their
  indicator, accordions expand smoothly, menus and sheets animate in, filters
  update lists with a short fade. Every click should visibly respond.
- **Entrance.** Sections and cards fade and rise slightly (about 8px) as they
  scroll into view, once only.
- **Numbers.** Stats and scores count up when they first appear, and animate
  when a live value changes.
- **Live.** `animate-dgpulse` on live indicators is the only looping animation.
- **Timing.** 150 to 300ms for UI feedback, up to 500ms for entrances,
  ease-out.
- **Accessibility.** Every animation has a `motion-reduce:` fallback that shows
  the end state without movement.

---

## 8. Imagery and motif

- **Screenshots** are the hero image of every feature page. Always real app
  screens (`public/images/screenshots/*.webp`) inside `PhoneFrame` or
  `ScreenshotPreview`, never mockups or stock phones.
- **Basket-and-chains motif.** The brand's signature graphic: a simple line
  drawing of a basket or a chain pattern. Use it sparingly, as a section
  divider, an empty-state image or a background detail in one hero. Single
  stroke weight, `currentColor` or `muted-foreground`, never filled or shaded.
- **Illustrations** follow the same line style as the motif. No photography;
  no 3D, no gradients, no stock illustration packs.
- **No text inside images**, so pages can be translated later.

---

## 9. Logo and brand assets

All in [`public/images/`](public/images/).

| File | What it is | Use it for |
|---|---|---|
| `logo_plain.png` | Full logo | Site header on the yellow bar, 60px |
| `logo-mark.svg` | Logo mark, vector | Footer, TV board, live views, anywhere under 48px or on dark |
| `favicon.png` | Browser icon | Favicon only |
| `og.png` | Social share image | Open Graph and structured data (wired in `src/lib/seo.tsx`) |
| `app_store.png`, `play_store.png` | Store badges | Through `AppStoreLinks` only; don't place by hand |
| `ig.png`, `fb.png` | Social icons | Footer social links |
| `rund_k.png` | Kastkultur partner mark | Kastkultur partner block only |
| `screenshots/` | Real app screens (`.webp`) | See section 8 |

Don't recolour, stretch, outline or add effects to the logo. Give it clear space
of at least half its height.

---

## 10. Built for translation later

The site is English for now, but will go multi-language. Design for it today:

- Never hardcode widths around text; buttons and tabs must grow with longer
  words (Norwegian and German run 20 to 30% longer).
- Keep copy in components as plain strings, not baked into images or SVGs.
- Don't rely on word order in layouts (for example a number styled mid-sentence).

---

## 11. Live scores

Live scores are the data side of the site: league standings, event results
and the TV board at the venue. They have a different job from the marketing
and guide pages, so they have their own rules. Everything in sections 1 to 10
still applies unless this section says otherwise.

### Purpose

- **Glanceable.** A player should find their place, their score and whether
  they're gaining within two seconds, on a phone, standing at a basket.
- **Trustworthy.** The numbers are the content. Layout, colour and motion exist
  only to make the numbers easier to read and to show that they changed.
- **Readable at a distance.** The TV board is read from across a room, on a
  projector or a TV, often in bright light.

### How it's built now

**Four levels, each one a click deeper:**

| Level | Route | Built from | What it shows |
|---|---|---|---|
| League list | `/leagues` | `components/leagues/*`, data from `LeaguesProvider` | Featured, starred, search and filters, all leagues, archived |
| League | `/leagues/[id]` | `league/events-tab`, `league/leaderboard-tab`, `league/season-selector` | Hero (flag, title, season, badges), season filter, Events and Leaderboard tabs |
| Event | `/leagues/[id]/events/[eventId]` | `event/event-view` picks `stormputt-event`, `stations-event` or `cornhole-event` | Breadcrumb, header card, standings, round progress, registered players |
| TV board | `/leagues/[id]/events/[eventId]/live` | `(live)` layout, `event/live/live-*` boards in `tv-board` | Full-screen board for the venue |

**Navigation and titles.** The league page and event pages start with the
same `Breadcrumb` (Leagues › league › event; the last item is the current
page). No "Back" buttons, except on "not found" states. Each page sets its
browser title from its data with `useDocumentTitle`
(`src/lib/use-document-title.ts`): "League - dgputt", "Event · League -
dgputt" and "Event · Live board - dgputt".

**Access.** Every live score page requires a login. The TV board is for league
admins only. The event header shows an "Open TV view" button to admins while
the event is live, and it opens in a new tab.

**Data.** The league and event pages load the league once (`fetchLeagueDetails`).
The event pages and the TV board then subscribe to the event in Firebase
Realtime Database (`useLiveEvent` and `subscribeToEvent` in
`src/lib/live-event-service.ts`), so scores update without a reload. Scoring
logic lives per format in `src/lib/*-live.ts` and `src/lib/*-utils.ts`, never
in components.

**Format views.** StormPutt, Stations and Cornhole each have a full event view
and a TV board. Other formats fall back to a generic header with an "under
construction" notice.

**Shared parts** (`src/app/components/event/live-parts.tsx`) are used by both
the event pages (`tone="light"`) and the TV boards (`tone="dark"` or
`"light"`): `LiveDot`, `Movement`, `NowScore`, `GroupTag`, `StageCell`,
`MatchScoreGrid`, `MatchStatusPill`, `RoundProgressBar`, `heatColour`. The
header card, breadcrumb, round switcher, share button and settings menu live
in `live-event-header.tsx`.

**Viewer settings** (`src/lib/view-settings.ts`): distance units (m or ft) and,
for admins, the TV theme (dark or light). They are stored in the browser and
passed to the TV link as `?units=ft&theme=light`, so a TV opened on another
device shows the same choice.

**Dev data.** Super admins get a PROD / DEV switch in the header. While dev data
is on screen, a red banner shows under the header and a red corner badge on
the TV board.

### Event page layout

Order, top to bottom:

1. **Breadcrumb:** Leagues › league › event.
2. **Header card** (`HeaderCard`, `bg-secondary/10`, `rounded-3xl`):
   - status: LIVE pill (green), "Finished" badge (neutral: `bg-track
     text-subtle-foreground`) or "Not started" badge (outline). Green always
     means live or gaining, so finished events are never green.
   - event title as the h1, then date · location and the description
   - format chips; the first chip (the format) is yellow
   - while live: round label, "N playing", "N of M finished" and the round
     progress bar
   - actions: Open TV view (admins), Share, Settings
3. **Standings and round progress.** Side by side on wide screens when they fit,
   stacked otherwise. Each format picks its layout from the size of the data
   (number of stations, players or matches); the breakpoints are written as
   comments at the top of each component, and a new format must do the same.
4. **Registered players** (shadcn `Table`).

Event pages with these formats break out of the site's content column to
about 1280px wide on desktop, because standings need the width.

### Cards

Live score pages use **lifted cards** instead of the site's bordered cards:
`bg-card` with `shadow-card` (the `CARD_SHADOW` constant in
`live-event-header.tsx`) and no border. The soft lift separates dense data
blocks from the yellow-tinted header card and from each other better than a
hairline does.

- Big panels (standings, round sections): `rounded-3xl`.
- Small cards inside them (match cards, round cards, station tiles):
  `rounded-[14px]` to `rounded-[20px]`.
- Never `bg-white`; always `bg-card`.
- The header card stays flat: `bg-secondary/10`, no shadow, no border.
- Only on live score pages. Everywhere else, cards are bordered and flat.

### Tables and standings

- **Column order:** rank `#`, movement, name, detail cells (distances or
  stations), percentage, score. Rank and identity on the left, the number that
  decides the order on the far right.
- **Live standings are CSS grid rows**, not `<table>`, so rows can animate
  when the order changes. The grid template is a named constant next to the
  component (`STANDINGS_GRID`). Static lists (registered players, the league
  leaderboard) use the shadcn `Table`.
- **Names** take the flexible column (`minmax(0,1fr)`) and stay on one line:
  `min-w-0 truncate`, with the full name in `title` so it shows on hover.
  Never `break-words`: it splits names mid-word. Badges next to a name (PDGA
  number, DNS) are `shrink-0`, so the name gives way first. In doubles, the
  team name and the partners line each truncate on their own line.
- **Numbers** are right-aligned with `tabular-nums`. The deciding score uses
  `font-display` in bold, a step bigger than the row text.
- **Phones:** detail columns (per-station or per-distance cells, hit %) are
  hidden below `sm`. The league leaderboard keeps `#`, player, hit % and the
  column it ranks by, and hides the rest (`PHONE_COLUMNS` in
  `leaderboard-tab.tsx`). The page never scrolls sideways; only a strip of
  station tiles may scroll inside its own container.
- **Sort controls:** Hugeicons arrows (`ArrowUpDownIcon`, `ArrowUp01Icon`,
  `ArrowDown01Icon`), never text arrows or emoji. Medal columns are labelled
  "1st", "2nd", "3rd".
- **Header row:** small semibold `muted-foreground` labels on a `track`
  bottom border; row dividers are fainter (`border-muted`).
- **Empty and lost:** players who are out, or rows with no data yet, drop to
  `muted-foreground`; they don't disappear.
- **Big fields:** above a size set by the format, show who is playing now and
  who just finished, with a "Show all" button, instead of every row.

### Colour meaning in scores

The meaning never changes between formats, pages or themes:

| Meaning | Event page (light) | TV board, dark |
|---|---|---|
| Up, ahead, gaining | `success-strong` text | `--tv-up` |
| Down, behind | `destructive` | `--tv-down` |
| Same, tied | `subtle-foreground` / `muted-foreground/50` | `--tv-muted` |
| Winner, champion, top points | `secondary` (yellow) | `secondary` |
| Leading bar | `primary` | `--tv-bar-leading` |
| Trailing bar | `primary/50` | `--tv-bar-trailing` |
| Losing bar | `track-strong` | `--tv-bar-loser` |
| Live | `bg-live` dot with `animate-dgpulse`, `bg-success/14` pill | `--tv-live-bg`, `--tv-live-ink` |
| Putting heat map | `primary`, stronger for better hit rates | `--tv-bar-leading` |

Colour is never the only signal: movement has an arrow and a number, the
winner has a "W" or position, and live has the word LIVE.

### Motion in live scores

Here motion means "the data changed", so it is allowed more than elsewhere:

- **Rows re-order** with a spring (`AnimatedRow` / `rowLayoutTransition` in
  `live-table.tsx`, using the `motion` library: stiffness 95, damping 26).
- **Bars, progress and cells** fill with `transition-[width]` or
  `transition-colors`, `duration-800 ease-in-out`.
- **The live dot** pulses (`animate-dgpulse`). It is the only loop.
- **Updates never blank the screen.** No spinner or skeleton after the first
  load; new data replaces old data in place.
- **Reduced motion:** event views and TV boards are wrapped in
  `<MotionConfig reducedMotion="user">`, so row springs jump straight to the
  new order. CSS transitions carry `motion-reduce:transition-none` and the
  live dot `motion-reduce:animate-none`. New live components must do the
  same.

### TV board

- **Fixed canvas.** The board is laid out on a 1280 × 720 canvas
  (`TvCanvas`) and scaled to fit the screen, so it looks the same on any TV.
  Inside the canvas, pixel sizes (`text-[13px]`, `rounded-[14px]`) are
  allowed because they scale with it; elsewhere on the site, use the type
  scale.
- **Frame:** `TvTopBar` (logo mark, event title, LIVE or FINISHED pill, round
  pill) at the top and `TvFooter` (legend, page marker, dgputt.app) at the
  bottom. No header, nav or footer from the site.
- **Theme:** dark by default, light as an option. Colours only from the
  `--tv-*` set in `globals.css` (`[data-tv-theme]`).
- **Layout by size,** documented in each board component:
  - StormPutt and Stations (`player-board.tsx`): a tile per player up to 16,
    a two-column table for 17 to 32, then paging. Fewer with multi-line
    station tracks.
  - Cornhole (`live-cornhole.tsx`): 2 × 4 match tiles up to 8, 3 × 4 up to 12,
    then paging.
- **Paging:** every 10 seconds (`usePaging`). On paged standings the top 3 stay
  pinned on every page.
- **Readable from a distance:** nothing under 11px on the canvas, scores in
  `font-display`, high contrast between `--tv-ink` and `--tv-panel`.
- **No interaction.** Nothing on the board needs a click; settings come from
  the URL.
- **Labels** match the event page and use sentence case: "Player", "Match",
  "Hit%", "Wins". No uppercase or letter-spaced labels; only the LIVE and
  FINISHED pills are capitals.

### Copy in live scores

- Sentence case for every label, tab, badge and heading: "Not started",
  "Registered players", "Upcoming events".
- Short status words: LIVE, Finished, Waiting, Done, Not started.
- Counts agree with their number: "1 round", "2 rounds", "1 putt".
- Numbers speak for themselves: "12 of 20 finished", not "12 players have
  finished out of 20 total players".

---

## 12. Known gaps (to clean up)

The site doesn't fully follow this file yet. Fix these when touching the code:

- **Live scores:** "Upcoming events" and "Incomplete events" headings render
  twice on the league page.
- **Contrast:** `muted-foreground` is 3.4:1 on white, below AA for body text.
  Use it only for large or non-essential text, or darken the token.
- **Not built yet:** sticky section tabs on long pages, scroll entrances,
  counting numbers, the basket-and-chains motif artwork, page-specific CTAs,
  minimal footer review.
