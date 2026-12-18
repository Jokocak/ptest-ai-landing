/**
 * All page wording lives in this file.
 * Edit text here; layout lives in App.tsx and styles.css.
 *
 * Product claims come from docs/mvp-design.md and from the proposed launch
 * terms in `pricing` below (free collection, paid analysis). ptest is
 * pre-launch: keep the wording honest about that, keep the pay-as-you-go
 * rate approximate, and do not publish prices, sizes or allowances for
 * Packs, Studio or free storage until they are decided.
 *
 * The report preview (`report`) is invented example data and is labelled
 * as an example on the page.
 */

export type MarkerKind = "confusion" | "frustration" | "delight" | "quit";

export const site = {
  name: "ptest",
  domain: "getptest.com",
  url: "https://getptest.com",
  // TODO: replace with the real contact address.
  contactEmail: "hello@getptest.com",
  // Published HubSpot form and standalone fallback for early access requests.
  formEmbed: {
    scriptUrl: "https://js-na2.hsforms.net/forms/embed/248425422.js",
    region: "na2",
    portalId: "248425422",
    formId: "9cf5a859-69f6-479e-b351-adc05225d572",
  },
  formUrl: "https://43wma6.share-na2.hsforms.com/2nPWoWWn2R56zUa3AUiXVcg",
};

export const nav = {
  skipLink: "Skip to content",
  cta: "Request early access",
};

export const hero = {
  status: "Pre-launch · early access",
  headline: "Collect playtests for free. Pay only for the recordings you analyze.",
  subline:
    "Gameplay, microphone audio and face cam recordings from your players, organized in one dashboard. You choose exactly which ones are worth analyzing.",
  terms: [
    { label: "Free", text: "Collecting and organizing recordings, up to a storage limit." },
    { label: "Paid", text: "Analysis of the recordings you select, about $15 per hour of footage." },
  ],
  cta: "Request early access",
  note: "ptest is not open yet. Prices are proposed launch pricing.",
  mascotAlt:
    "The ptest mascot, a small round character in a hood with a P on its chest, waving hello.",
};

export const how = {
  heading: "How it works",
  status: "ptest is pre-launch. This is how it will work when we open.",
  steps: [
    {
      title: "Players record from a link",
      body: "Post one link to your own players: your Discord, your Steam Playtest signups. They agree to a consent screen, then record gameplay, microphone and face cam in a desktop browser. No install, no account, no SDK in your game.",
    },
    {
      title: "Everything lands in one dashboard",
      body: "Every recording is collected and organized in one place. This part is free, up to a storage limit, and uploading never starts an analysis or a charge.",
    },
    {
      title: "You choose what to analyze",
      body: "Pick the recordings worth a closer look. You pay only for those, about $15 per hour of footage, and get a report of where players got stuck.",
    },
  ],
};

export const whatYouGet = {
  heading: "What analysis gives you",
  intro:
    "One page for the recordings you select. Themes at the top, then each session's video with clickable markers and the tester's survey answers.",
  points: [
    {
      title: "Themes across sessions",
      body: "Patterns that show up across the recordings you selected, each backed by the sessions and timestamps that support it.",
    },
    {
      title: "Session markers",
      body: "Timestamped moments tagged confusion, frustration, delight or quit, with a one-line note each.",
    },
    {
      title: "Survey answers",
      body: "A short survey opens when recording stops. Each tester's answers sit beside their video, and a summary of the ratings sits with the themes.",
    },
    {
      title: "Not only English",
      body: "Testers can speak Spanish, French, German, Portuguese or Japanese as well as English. The report is written in English, and each quote is shown in the original language with the English translation beside it.",
    },
  ],
  footnote:
    "The report links to timestamps in the session videos. It does not export clip files or highlight reels.",
};

/** Invented example data for the report preview. Not a real result. */
export const report = {
  exampleLabel: "Example report. Invented data, not a real result.",
  title: "Playtest report",
  study: "Example game · demo build",
  meta: "9 recordings collected · 6 selected for analysis",
  themesHeading: "Themes",
  themes: [
    {
      title: "Players miss the crafting bench in the first room",
      summary:
        "Four testers left the first room without crafting and got stuck at the locked gate. Two said they did not know the bench could be used.",
      evidence: ["Session 1 · 03:10", "Session 2 · 04:12", "Session 4 · 02:47", "Session 5 · 05:30"],
    },
    {
      title: "The second boss feels unfair, not hard",
      summary:
        "Three testers died to the same attack and blamed the camera. One quit during the fight.",
      evidence: ["Session 2 · 31:05", "Session 3 · 28:40", "Session 6 · 33:18"],
    },
    {
      title: "The grappling hook is the highlight",
      summary:
        "Five testers reacted out loud the first time they used it, and it was the most common answer to the favorite-moment question.",
      evidence: ["Session 1 · 12:22", "Session 3 · 10:02", "Session 4 · 14:51"],
    },
  ],
  ratingsHeading: "Survey ratings",
  ratings: [
    { label: "Overall fun", value: "4.1 / 5" },
    { label: "Controls", value: "3.2 / 5" },
    { label: "Would play again", value: "5 of 6" },
  ],
  sessionHeading: "Session 2",
  sessionMeta: "Tester “mossy_kat” · 41 min",
  videoLabel: "Session video",
  sessionLength: 41 * 60,
  markersHeading: "Markers",
  markersHint: "Select a marker. In the real report, the video jumps to that moment.",
  sessionLengthLabel: "41:00",
  jumpedTo: "Video at",
  markers: [
    { at: "04:12", seconds: 252, kind: "confusion", note: "Walks past the crafting bench twice, then asks where to get a key." },
    { at: "11:48", seconds: 708, kind: "delight", note: "Laughs on the first grappling hook swing." },
    {
      at: "31:05",
      seconds: 1865,
      kind: "frustration",
      note: "Third death to the sweep attack; says the camera hid it.",
      quote: { original: "¡Otra vez! La cámara no me deja ver el ataque.", english: "Again! The camera won't let me see the attack." },
    },
    { at: "38:20", seconds: 2300, kind: "quit", note: "Stops playing during the boss fight." },
  ] as {
    at: string;
    seconds: number;
    kind: MarkerKind;
    note: string;
    quote?: { original: string; english: string };
  }[],
  surveyHeading: "Survey answers",
  survey: [
    { q: "What was the most confusing part?", a: "I didn't know I could craft the key." },
    { q: "What was your favorite moment?", a: "Swinging across the canyon." },
    { q: "Overall fun", a: "4 / 5" },
  ],
};

export const markerLabels: Record<MarkerKind, string> = {
  confusion: "Confusion",
  frustration: "Frustration",
  delight: "Delight",
  quit: "Quit",
};

export const fit = {
  heading: "Who it's for, and who it isn't",
  forHeading: "A good fit",
  forItems: [
    "You already have players: a Discord, Steam Playtest signups.",
    "Your build runs on desktop.",
    "Your testers can use a desktop browser: Chrome, Edge or Firefox.",
    "You want to keep every recording, and pay only for the ones worth analyzing.",
  ],
  notHeading: "Not a fit",
  notItems: [
    "You need testers found for you. ptest does not recruit or pay testers.",
    "Your game is on mobile or console. Browser recording is desktop only.",
    "You need downloadable clips or highlight reels. The report links to timestamps instead.",
    "You need it today. ptest is pre-launch, and we are taking early access requests.",
  ],
  limitsHeading: "Worth knowing before you start",
  limits: [
    "The microphone is always recorded. Game audio is captured reliably only on Windows with Chrome or Edge, when the tester shares their entire screen with system audio.",
    "Recording is 720p at 15 frames per second. On a low-end PC the game may run a little worse while recording.",
    "A tester who says nothing gives the analysis little to work with, so the recorder reminds them to think aloud.",
    "The recorder asks testers to wear headphones, because game sound picked up by the microphone makes the transcript less accurate.",
  ],
};

/**
 * Proposed launch terms. Only the pay-as-you-go rate has a number, and it is
 * an estimate. Leave Packs and Studio without prices, sizes, seat counts or
 * retention periods, and leave the free storage limit unstated.
 */
export const pricing = {
  heading: "Pricing",
  status: "Proposed launch pricing. ptest is pre-launch, so these terms may change before we open.",
  lead: "Collecting is free. You pay for analysis, and only for the recordings you select.",
  plans: [
    {
      name: "Free",
      price: "$0",
      unit: "to collect and organize",
      body: "Gameplay, microphone audio and face cam recordings in one dashboard, up to a storage limit.",
      note: "The storage limit is not set yet.",
      highlight: true,
    },
    {
      name: "Pay as you go",
      price: "About $15",
      unit: "per hour of footage analyzed",
      body: "Pay only for the recordings you select. Uploading footage never triggers an analysis charge.",
      note: "An estimate, not a final rate.",
      highlight: false,
    },
    {
      name: "Packs",
      price: "",
      unit: "Price to be announced",
      body: "Prepay for analysis hours at a lower hourly rate than pay as you go. No subscription.",
      note: "",
      highlight: false,
    },
    {
      name: "Studio",
      price: "",
      unit: "Price to be announced",
      body: "An optional monthly plan: included analysis hours at the lowest hourly rate, more seats and longer recording retention.",
      note: "",
      highlight: false,
    },
  ],
  exampleLabel: "Example",
  example:
    "You collect five hours of recordings and select one hour for analysis. You pay about $15, and you are not charged for the other four hours.",
  cta: "Request early access",
};

export const privacy = {
  heading: "Privacy",
  intro: "A recording of someone's screen, voice and face is personal data. We treat it that way.",
  items: [
    {
      title: "Consent first",
      body: "A consent screen tells each tester what is recorded and who sees it. Recording starts only after they agree.",
    },
    {
      title: "No tester accounts",
      body: "Testers type a nickname. They do not sign up for anything.",
    },
    {
      title: "Private by default",
      body: "Reports open by a private link. Video is kept in private storage and played through short-lived links.",
    },
    {
      title: "You choose what is analyzed",
      body: "Uploading a recording does not send it for analysis. Only the recordings you select are analyzed.",
    },
  ],
};

export const faq = {
  heading: "Questions",
  items: [
    {
      q: "What is free?",
      a: "Collecting and organizing your playtest recordings: gameplay, microphone audio and face cam, in one dashboard, up to a storage limit. The limit is not set yet.",
    },
    {
      q: "When do I pay?",
      a: "Only when you select a recording for analysis. The estimated pay-as-you-go rate is about $15 per hour of footage analyzed.",
    },
    {
      q: "Am I charged when players upload footage?",
      a: "No. Uploading never starts an analysis or a charge. Nothing is analyzed until you select it.",
    },
    {
      q: "Do I need a subscription?",
      a: "No. Pay as you go and Packs have no subscription. Studio is an optional monthly plan for teams that want included analysis hours, more seats and longer recording retention.",
    },
    {
      q: "What will Packs and Studio cost?",
      a: "Not announced yet. Packs will have a lower hourly rate than pay as you go, and Studio the lowest.",
    },
    {
      q: "How long are recordings kept?",
      a: "Storage and retention limits are not final. The Studio plan will keep recordings longer.",
    },
    {
      q: "Can I use ptest today?",
      a: "Not yet. ptest is pre-launch and these are proposed launch terms. Request early access and we will reply by email.",
    },
  ],
};

export const form = {
  heading: "Request early access",
  intro:
    "ptest is pre-launch. Tell us about your studio and your next playtest, and we will reply by email.",
  recapHeading: "The offer, in short",
  recap: [
    "Free to collect and organize recordings, up to a storage limit",
    "Pay only for the recordings you select for analysis",
    "About $15 per hour of footage analyzed",
    "Packs and an optional Studio plan for lower hourly rates",
  ],
  fallback: "Form not loading?",
  fallbackLink: "Open it in a new tab",
  mascotAlt: "",
};

export const footer = {
  contactLabel: "Contact",
  bookingUrl: "https://meetings-na2.hubspot.com/james-kocak",
  bookingLabel: "Book a 15-minute intro call",
  rights: "ptest",
};
