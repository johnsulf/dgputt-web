// Copy for the JYLY reference page, English and Norwegian (bokmål).
// Both routes render JylyPage with one of these objects, so the two languages
// always have the same structure.

export type JylyLocale = "en" | "no";

// Metres to whole feet, as shown on the page.
export const FEET: Record<number, number> = { 5: 16, 6: 20, 7: 23, 8: 26, 9: 30, 10: 33 };

// "More than 24,000 rounds" in the copy: 24,364 JYLY rounds played in dgputt
// (made-putts analysis, 2026-08-05).

// dgputt's global monthly JYLY ranking, as posted on Instagram
// (AI/Scripts/outputs/leaderboard_jyly_YYYY_MM.png). Best score per player in
// the month; "tenth" is the score in 10th place. Use these as recent context
// for the score guidance, and update when adding a month.
export const MONTHLY_TOP10: { month: string; winner?: number; tenth: number }[] = [
  { month: "2026-05", winner: 812, tenth: 638 },
  { month: "2026-06", winner: 867, tenth: 674 },
  { month: "2026-07", winner: 854, tenth: 650 },
  { month: "2026-08", winner: 841, tenth: 656 },
  { month: "2026-09", winner: 886, tenth: 664 },
  { month: "2026-10", winner: 815, tenth: 697 },
  { month: "2026-11", winner: 839, tenth: 740 },
];

export const INSTAGRAM_URL = "https://www.instagram.com/dgputt/";

export const PATHS = { en: "/jyly", no: "/no/jyly" } as const;

type Faq = { q: string; a: string };

export type JylyCopy = {
  lang: string;
  meta: { title: string; description: string };
  breadcrumb: string;
  switchLabel: string;
  switchHref: string;
  switchLang: string;
  h1: string;
  quickFacts: { value: string; label: string }[];
  about: { heading: string; body: string[] };
  example: { text: string };
  why: {
    heading: string;
    items: { title: string; body: string }[];
  };
  rules: { heading: string; items: { label: string; value: string }[] };
  ladder: {
    heading: string;
    intro: string;
    hits: string;
    next: string;
    rowLabel: (hits: number) => string;
  };
  good: {
    heading: string;
    story: string[];
    instagram: string;
    leaderboardAlt: string;
    leaderboardCaption: string;
  };
  app: {
    heading: string;
    intro: string;
    // premium: needs a dgputt subscription (shows a badge next to the title).
    items: { title: string; body: string; premium?: boolean }[];
    subscription: string;
    caption: string;
    alt: string;
    statsCaption: string;
    statsAlt: string;
  };
  faqHeading: string;
  faqs: Faq[];
};

export const copy: Record<JylyLocale, JylyCopy> = {
  en: {
    lang: "en",
    meta: {
      title: "JYLY Putting Game: Rules, Distances and Good Scores | dgputt",
      description:
        "How to play JYLY, the disc golf putting drill: 20 sets of 5 putts from 5 to 10 m (16 to 33 ft). Rules, distance table, what a good score looks like, and how to play it free in dgputt.",
    },
    breadcrumb: "JYLY",
    switchLabel: "Les på norsk",
    switchHref: PATHS.no,
    switchLang: "nb",
    h1: "The JYLY putting game",
    quickFacts: [
      { value: "100", label: "putts" },
      { value: "20 × 5", label: "sets" },
      { value: "5–10 m", label: "distances" },
    ],
    about: {
      heading: "What is JYLY?",
      body: [
        "JYLY is one of the most popular ways to practice putting in disc golf. Instead of throwing putt after putt from the same spot, you play a short game against yourself: 20 sets of five putts, where every set decides how far from the basket you stand next.",
        "Make most of your putts and you work your way back towards 10 metres, where each make is worth the most points. Miss a few and you slide closer, where it's easier to score but every make is worth less. The game keeps adjusting to how you putt, so it stays challenging whether you're new to disc golf or putting at a high level.",
        "It's simple enough to explain in a minute and hard enough that you'll want another go. Players use it as a warm-up, a full practice session or a contest with friends at club night. Every round ends in one score out of 1000, so you can see whether you're improving, week after week.",
        "JYLY was created by Markus “JYLY” Lindqvist, who shared the first version as an Excel sheet on a disc golf forum in February 2015. It spread from Finland to apps and putting groups around the world. In dgputt alone, players have logged more than 24,000 rounds.",
      ],
    },
    example: {
      text: "Here's an example of how a round of JYLY may start. You begin at 10 m. Make 3 of 5 and move to 8 m. Make 4 there and move out to 9 m. Your makes set the next distance.",
    },
    why: {
      heading: "Why players love it",
      items: [
        { title: "Lots of reps", body: "100 putts make a solid, structured session." },
        { title: "Every distance", body: "You putt from 5 to 10 m instead of standing in one spot all session." },
        { title: "A bit of pressure", body: "Chasing your best or trying to beat a friend makes every putt count." },
        { title: "A score to chase", body: "One score out of 1000 makes it easy to track progress, set a target and come back for another round." },
      ],
    },
    rules: {
      heading: "Rules",
      items: [
        { label: "You need", value: "A basket, 5 putters and markers at 5, 6, 7, 8, 9 and 10 m" },
        { label: "Putts", value: "20 sets of 5 putts, 100 putts in all" },
        { label: "Distances", value: "5 to 10 m (16 to 33 ft), in 1 m steps" },
        { label: "Start", value: "10 m (33 ft)" },
        { label: "Next distance", value: "5 m + your hits in the set" },
        { label: "Points", value: "Hits × distance in metres, added up over 20 sets" },
        { label: "Best score", value: "1000 (all 100 putts made from 10 m)" },
      ],
    },
    ladder: {
      heading: "Distance table",
      intro: "Hits in a set decide the distance for the next set.",
      hits: "Hits",
      next: "Next distance",
      rowLabel: (h) => (h === 1 ? "1 hit" : `${h} hits`),
    },
    good: {
      heading: "What's a good JYLY score?",
      story: [
        "Every month dgputt posts the top 10 JYLY scores on Instagram, from players all over the world. Around 700 points is generally what it takes to make the list.",
        "The same post also shows who's putting in the work: the players with the most practice days and the most putts that month. So even if your JYLY score isn't there yet, your effort can be.",
      ],
      instagram: "See the monthly top 10 on Instagram",
      leaderboardAlt: "dgputt's Instagram top 10 for October 2026: Juspe90 won with 815 points and 697 took 10th place.",
      leaderboardCaption: "The October 2026 top 10, as posted on Instagram.",
    },
    app: {
      heading: "JYLY in dgputt",
      intro: "Everything you need to play JYLY, track it and compete with it, in one app.",
      subscription: "Subscription",
      items: [
        {
          title: "The game",
          body: "Tap your hits after each set. dgputt moves you to the right distance, keeps the score and saves every putt. JYLY is free, and you can score it from your wrist on Apple Watch or Wear OS.",
        },
        {
          title: "JYLY Long",
          body: "Ready for more? JYLY Long moves the whole ladder back to 10 to 15 metres.",
        },
        {
          title: "JYLY rating and global leaderboard",
          body: "Your live JYLY rating moves with every round. The global table shows how you rank among 500+ players who play JYLY in dgputt.",
          premium: true,
        },
        {
          title: "JYLY stats",
          body: "See your putts and hit rate at every distance, compare C1 with C2, and check your JYLY hit rate against your other games, all time or over the last 12 months.",
          premium: true,
        },
        {
          title: "JYLY duels",
          body: "Challenge a friend to a JYLY match in Compete. Play Normal or Long, or use a handicap so players of different levels can meet on even terms. Setting up a match needs a subscription, but anyone can join one for free.",
        },
      ],
      caption: "JYLY in dgputt with hit rates for every distance.",
      alt: "JYLY putting game in dgputt, entering makes from 10 m with hit rates for each distance from 5 to 10 m",
      statsCaption: "Live rating, global table and hit rate at every distance.",
      statsAlt: "JYLY stats in dgputt: live rating 610, the monthly global table, and a chart of putts and hit rate from 4 to 10 m",
    },
    faqHeading: "FAQ",
    faqs: [
      {
        q: "Where can I play JYLY?",
        a: "Anywhere you can put up a basket: at home, at the practice basket, in a club hall or on an outdoor putting green. You don't need a full course. Some putting parks in Finland even have the distances marked out.",
      },
      {
        q: "What if I don't own 5 putters?",
        a: "Putt the discs you have, then walk to the basket, collect them and finish the set. A set is still 5 putts. Your count and score work the same way, it just takes a little longer.",
      },
      {
        q: "Can I play JYLY indoors?",
        a: "Yes. You need about 11 metres (36 ft) of floor so you can putt from 10 m with room behind you.",
      },
      {
        q: "Can I play JYLY with friends?",
        a: "Yes. Everyone keeps their own distance and score, and you take turns set by set. It works well at club night, and in dgputt you can challenge a friend to a JYLY duel.",
      },
      {
        q: "How do I get a better JYLY score?",
        a: "Practice from 7 to 9 metres. In dgputt, most players spend most of their round there, so that's where a JYLY score is won or lost. Making more from 8 m keeps you further out, where every make is worth more.",
      },
      {
        q: "Do I count feet or metres?",
        a: "Points always use the distance in metres (5 to 10), even if you mark your spots in feet. That way every JYLY score compares with every other, and the best score stays 1000.",
      },
    ],
  },
  no: {
    lang: "nb",
    meta: {
      title: "JYLY puttespill: regler, avstander og gode poengsummer | dgputt",
      description:
        "Slik spiller du JYLY, putteøvelsen for discgolf: 20 sett med 5 putter fra 5 til 10 meter. Regler, avstandstabell, hva som er en god poengsum, og hvordan du spiller gratis i dgputt.",
    },
    breadcrumb: "JYLY",
    switchLabel: "Read in English",
    switchHref: PATHS.en,
    switchLang: "en",
    h1: "JYLY-puttespillet",
    quickFacts: [
      { value: "100", label: "putter" },
      { value: "20 × 5", label: "sett" },
      { value: "5–10 m", label: "avstander" },
    ],
    about: {
      heading: "Hva er JYLY?",
      body: [
        "JYLY er en av de mest populære måtene å trene putting på i discgolf. I stedet for å putte gang på gang fra samme sted, spiller du et lite spill mot deg selv: 20 sett med fem putter, der hvert sett bestemmer hvor langt fra kurven du står neste gang.",
        "Setter du de fleste puttene, jobber du deg bakover mot 10 meter, der hvert treff gir mest poeng. Bommer du noen, flytter du deg nærmere, der det er lettere å treffe, men hvert treff gir færre poeng. Spillet tilpasser seg puttingen din hele veien, så det er like utfordrende enten du er ny i discgolf eller putter på høyt nivå.",
        "Det er enkelt nok til å forklare på et minutt, og vanskelig nok til at du vil prøve én gang til. Spillere bruker det som oppvarming, som en hel treningsøkt eller som en konkurranse med venner på klubbkvelden. Hver runde ender i én poengsum av 1000, så du ser om du blir bedre, uke etter uke.",
        "JYLY ble laget av Markus «JYLY» Lindqvist, som delte den første versjonen som et Excel-ark på et discgolf-forum i februar 2015. Spillet spredte seg fra Finland til apper og puttingmiljøer over hele verden. Bare i dgputt har spillere logget over 24 000 runder.",
      ],
    },
    example: {
      text: "Her er et eksempel på hvordan en JYLY-runde kan starte. Du begynner på 10 m. Sett 3 av 5 og gå inn til 8 m. Setter du 4 derfra, flytter du deg ut til 9 m. Treffene dine bestemmer neste avstand.",
    },
    why: {
      heading: "Derfor elsker spillere det",
      items: [
        { title: "Mange repetisjoner", body: "100 putter gir en solid, strukturert økt." },
        { title: "Alle avstander", body: "Du putter fra 5 til 10 m i stedet for å stå på samme sted hele økta." },
        { title: "Litt press", body: "Når du jakter rekorden eller prøver å slå en venn, teller hver putt." },
        { title: "En poengsum å jakte på", body: "Én poengsum av 1000 gjør det enkelt å følge utviklingen, sette seg et mål og komme tilbake for en ny runde." },
      ],
    },
    rules: {
      heading: "Regler",
      items: [
        { label: "Du trenger", value: "En kurv, 5 puttere og merker på 5, 6, 7, 8, 9 og 10 m" },
        { label: "Putter", value: "20 sett med 5 putter, 100 putter totalt" },
        { label: "Avstander", value: "5 til 10 m, med 1 meter mellom" },
        { label: "Start", value: "10 m" },
        { label: "Neste avstand", value: "5 m + antall treff i settet" },
        { label: "Poeng", value: "Treff × avstand i meter, lagt sammen over 20 sett" },
        { label: "Beste poengsum", value: "1000 (alle 100 putter satt fra 10 m)" },
      ],
    },
    ladder: {
      heading: "Avstandstabell",
      intro: "Treff i et sett bestemmer avstanden i neste sett.",
      hits: "Treff",
      next: "Neste avstand",
      rowLabel: (h) => `${h} treff`,
    },
    good: {
      heading: "Hva er en god JYLY-poengsum?",
      story: [
        "Hver måned legger dgputt ut topp 10 JYLY-poengsummer på Instagram, fra spillere over hele verden. Rundt 700 poeng er som regel det som skal til for å komme med på lista.",
        "Den samme posten viser også hvem som legger inn innsatsen: spillerne med flest treningsdager og flest putter den måneden. Så selv om JYLY-poengsummen din ikke er der ennå, kan innsatsen din være det.",
      ],
      instagram: "Se månedens topp 10 på Instagram",
      leaderboardAlt: "dgputts topp 10 på Instagram for oktober 2026: Juspe90 vant med 815 poeng, og 697 holdt til 10. plass.",
      leaderboardCaption: "Topp 10 for oktober 2026, slik den ble lagt ut på Instagram.",
    },
    app: {
      heading: "JYLY i dgputt",
      intro: "Alt du trenger for å spille JYLY, følge utviklingen og konkurrere, i én app.",
      subscription: "Abonnement",
      items: [
        {
          title: "Spillet",
          body: "Trykk inn treffene etter hvert sett. dgputt flytter deg til riktig avstand, holder styr på poengene og lagrer hver putt. JYLY er gratis, og du kan føre poeng fra klokka med Apple Watch eller Wear OS.",
        },
        {
          title: "JYLY Long",
          body: "Klar for mer? JYLY Long flytter hele stigen bakover til 10 til 15 meter.",
        },
        {
          title: "JYLY-rating og global toppliste",
          body: "Den levende JYLY-ratingen din endrer seg for hver runde. Den globale tabellen viser hvor du ligger blant over 500 spillere som spiller JYLY i dgputt.",
          premium: true,
        },
        {
          title: "JYLY-statistikk",
          body: "Se putter og treffprosent på hver avstand, sammenlign C1 med C2, og sjekk treffprosenten i JYLY mot de andre spillene dine, totalt eller de siste 12 månedene.",
          premium: true,
        },
        {
          title: "JYLY-dueller",
          body: "Utfordre en venn til en JYLY-match under Compete. Spill Normal eller Long, eller bruk handicap så spillere på ulikt nivå kan møtes på like vilkår. Du trenger abonnement for å sette opp en match, men alle kan bli med gratis.",
        },
      ],
      caption: "JYLY i dgputt med treffprosent for hver avstand.",
      alt: "JYLY i dgputt: registrering av treff fra 10 m med treffprosent for hver avstand fra 5 til 10 m",
      statsCaption: "Levende rating, global tabell og treffprosent på hver avstand.",
      statsAlt: "JYLY-statistikk i dgputt: levende rating 610, den månedlige globale tabellen og en graf over putter og treffprosent fra 4 til 10 m",
    },
    faqHeading: "Spørsmål og svar",
    faqs: [
      {
        q: "Hvor kan jeg spille JYLY?",
        a: "Overalt hvor du kan sette opp en kurv: hjemme, på treningsfeltet, i en klubbhall eller på en putting green ute. Du trenger ikke en hel bane. Noen puttingparker i Finland har til og med avstandene oppmerket.",
      },
      {
        q: "Hva om jeg ikke har 5 puttere?",
        a: "Putt med discene du har, gå og hent dem, og fullfør settet. Et sett er fortsatt 5 putter. Tellingen og poengene blir de samme, det tar bare litt lenger tid.",
      },
      {
        q: "Kan jeg spille JYLY innendørs?",
        a: "Ja. Du trenger rundt 11 meter gulv, så du kan putte fra 10 m med litt plass bak deg.",
      },
      {
        q: "Kan jeg spille JYLY med venner?",
        a: "Ja. Alle har sin egen avstand og poengsum, og dere bytter på sett for sett. Det passer fint på klubbkvelden, og i dgputt kan du utfordre en venn til en JYLY-duell.",
      },
      {
        q: "Hvordan får jeg en bedre JYLY-poengsum?",
        a: "Tren fra 7 til 9 meter. I dgputt bruker de fleste spillerne mesteparten av runden der, så det er der JYLY-poengsummen avgjøres. Setter du flere fra 8 m, holder du deg lenger ute, der hvert treff gir mer.",
      },
    ],
  },
};
