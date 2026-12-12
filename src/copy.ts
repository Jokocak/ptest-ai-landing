/**
 * All page wording lives in this file.
 * Edit text here; layout lives in App.tsx and styles.css.
 *
 * Every product claim below comes from docs/mvp-design.md.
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
  // Tally form that receives pilot requests.
  formId: "X5eEJj",
  formUrl: "https://tally.so/r/X5eEJj",
};

export const nav = {
  skipLink: "Skip to content",
  cta: "Request a free pilot",
};

export const hero = {
  headline:
    "Send your players a link. Get a one-page report of where they got stuck, with the video moments to prove it.",
  subline:
    "ptest records playtest sessions in the browser and turns them into a report within 24 hours of the last session. You bring the players.",
  cta: "Request a free pilot",
  note: "Free for the first 5 studios. Then $149 per month.",
  mascotAlt:
    "The ptest mascot, a small round character in a hood with a P on its chest, waving hello.",
};

export const how = {
  heading: "How it works",
  steps: [
    {
      title: "Share a link",
      body: "We set up your playtest and send you one link. Post it to your own players: your Discord, your Steam Playtest signups.",
    },
    {
      title: "Players record in the browser",
      body: "Testers agree to a consent screen, then record their screen and microphone in a desktop browser. No install, no account, no SDK in your game. A prompt asks them to think aloud while they play.",
    },
    {
      title: "Report within 24 hours",
      body: "Within a day of the last session you get a private link to a one-page report. A person checks every report before it is sent.",
    },
  ],
};

export const whatYouGet = {
  heading: "What you get",
  intro:
    "One page. Themes at the top, then each session's video with clickable markers and the tester's survey answers.",
  points: [
    {
      title: "Themes across sessions",
      body: "Patterns that show up across testers, each backed by the sessions and timestamps that support it.",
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
  meta: "6 sessions · survey answered by 6 testers",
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
        "Five testers reacted out loud the first time they used it, and it was the most common answer to the favourite-moment question.",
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
    { q: "What was your favourite moment?", a: "Swinging across the canyon." },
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
    "You want to know where players got stuck without watching every hour of footage.",
  ],
  notHeading: "Not a fit",
  notItems: [
    "You need testers found for you. ptest does not recruit or pay testers.",
    "Your game is on mobile or console. Browser recording is desktop only.",
    "You need downloadable clips or highlight reels. The report links to timestamps instead.",
    "You want a self-serve dashboard or team logins. For now we set up each playtest for you.",
  ],
  limitsHeading: "Worth knowing before you start",
  limits: [
    "The microphone is always recorded. Game audio is captured reliably only on Windows with Chrome or Edge, when the tester shares their entire screen with system audio.",
    "Recording is 720p at 15 frames per second. On a low-end PC the game may run a little worse while recording.",
    "A tester who says nothing gives the analysis little to work with, so the recorder reminds them to think aloud.",
    "The recorder asks testers to wear headphones, because game sound picked up by the microphone makes the transcript less accurate.",
  ],
};

export const pilot = {
  heading: "The pilot offer",
  lead: "Free for the first 5 studios.",
  items: [
    { big: "10", label: "sessions, at most" },
    { big: "60 min", label: "per session, at most" },
    { big: "24 h", label: "from last session to report" },
    { big: "30 days", label: "after the report, raw video is deleted" },
  ],
  sessionNote: "One session is one tester's recording.",
  priceHeading: "After the pilot",
  price: "$149",
  pricePeriod: "per month",
  priceNote: "Stated here so it is not a surprise later.",
  cta: "Request a free pilot",
};

export const privacy = {
  heading: "Privacy",
  intro: "A recording of someone's screen and voice is personal data. We treat it that way.",
  items: [
    {
      title: "Consent first",
      body: "A consent screen tells each tester that their screen and voice are recorded and who sees them. Recording starts only after they agree.",
    },
    {
      title: "No tester accounts",
      body: "Testers type a nickname. They do not sign up for anything.",
    },
    {
      title: "Private report links",
      body: "Your report opens by a private link. Video is kept in private storage and played through short-lived links.",
    },
    {
      title: "30-day deletion",
      body: "Raw video is deleted 30 days after your report is delivered.",
    },
  ],
};

export const form = {
  heading: "Request a free pilot",
  intro:
    "Tell us about your studio and your next playtest. Five fields, and we will reply by email.",
  recapHeading: "The pilot, in short",
  recap: [
    "Free for the first 5 studios",
    "Up to 10 sessions of up to 60 minutes",
    "Report within 24 hours of the last session",
    "Raw video deleted 30 days after the report",
  ],
  iframeTitle: "Pilot request form",
  fallback: "Form not loading?",
  fallbackLink: "Open it in a new tab",
  mascotAlt: "",
};

export const footer = {
  contactLabel: "Contact",
  rights: "ptest",
};
