export type SiteEvent = {
  slug: string;
  title: string;
  subtitle: string;
  kind: string;
  /** ISO times with the Kenyan offset. `end` decides whether the event shows as upcoming or past. */
  start: string;
  end: string;
  when: string;
  time: string;
  venue: string;
  cost?: string;
  registration?: string;
  host?: string;
  /** `boardSlug` links the name to the Board page */
  facilitators?: { name: string; boardSlug?: string }[];
  description: string[];
  poster: { width: number; height: number; alt: string };
};

/** Newest first. Shown on Home, Our Projects and News & Events, each with its own page under /projects. */
export const events: SiteEvent[] = [
  {
    slug: "dreamers-path",
    title: "Fulfilling Dreamer's Path",
    subtitle: "The core of our cultural authenticity and freedom",
    kind: "Two-day event",
    start: "2026-11-21T10:00:00+03:00",
    end: "2026-11-22T17:00:00+03:00",
    when: "Saturday 21 and Sunday 22 November 2026",
    time: "10:00 AM to 5:00 PM",
    venue: "Four Points by Sheraton",
    facilitators: [
      // Spelled as on the poster
      { name: "Ruth Weyermarn" },
      { name: "Smith Mboya", boardSlug: "smith-mboya" },
      { name: "Daisy Nduku", boardSlug: "daisy-nduku" },
    ],
    description: [],
    poster: {
      width: 862,
      height: 1280,
      alt: "Fulfilling Dreamer's Path poster: stone steps lead through wild flowers towards a bright sunrise over green hills",
    },
  },
  {
    slug: "sleeping-warriors",
    title: "Sleeping Warriors",
    subtitle: "How do we know when to open the eyes?",
    kind: "Open forum",
    start: "2026-09-12T17:30:00+03:00",
    end: "2026-09-12T19:00:00+03:00",
    when: "Saturday 12 September 2026",
    time: "5:30 PM to 7:00 PM, Kenyan time",
    venue: "Four Points by Sheraton, Hurlingham",
    cost: "No registration needed",
    host: "World Work Journalism",
    description: ["An open forum to explore together when it is time to open our eyes. Open to all."],
    poster: {
      width: 717,
      height: 1080,
      alt: "Sleeping Warriors open forum poster: a person in a red shuka lies asleep beside a seated lion at sunset",
    },
  },
  {
    slug: "humor-awareness",
    title: "Humor as a Path to Awareness",
    subtitle: "How humor opens the door to altered states",
    kind: "Online class",
    start: "2026-08-07T19:00:00+03:00",
    // The poster gives no end time, so the class counts as past from the next day
    end: "2026-08-07T23:59:00+03:00",
    when: "Friday 7 August 2026",
    time: "7:00 PM EAT (6:00 PM CEST)",
    venue: "Zoom",
    cost: "International: 20 euros. Kenya: any amount from KSh 100",
    registration: "Scholarships available",
    facilitators: [{ name: "Timothy Maina", boardSlug: "timothy-maina" }],
    description: [
      "Introducing our first online class, Humor as a Path to Awareness.",
      "Deepening awareness through humor, and how humor opens the door to altered states.",
    ],
    poster: {
      width: 1054,
      height: 1492,
      alt: "Humor as a Path to Awareness online class poster: four balanced stones with laughing and smiling faces",
    },
  },
];

export const isPast = (event: SiteEvent, now = Date.now()) => Date.parse(event.end) < now;
