/**
 * Every photo space on the site. The key is also the file name:
 * drop `home-hero.jpg` into public/images and it replaces the placeholder called "home-hero".
 * Run `npm run images` (or restart dev) to pick up new files. Full list: docs/PHOTO-LIST.md
 */
import { events } from "./events.ts";
import { people } from "./people.ts";
import { projects } from "./projects.ts";
import { services } from "./services.ts";

export type Slot = {
  page: string;
  /** What the photo should show. Also used as alt text until `alt` is set. */
  brief: string;
  width: number;
  height: number;
  alt?: string;
};

const slot = (page: string, brief: string, width: number, height: number, alt?: string): Slot => ({
  page,
  brief,
  width,
  height,
  alt,
});

const range = (n: number) => Array.from({ length: n }, (_, i) => i + 1);

const groupPhotoAlt = "Group photo of smiling participants, standing and sitting together in a meeting room";

/** In page order: what the photo should show, its height at 1600 wide, and alt text once the photo is in */
const galleryPhotos: [brief: string, height: number, alt?: string][] = [
  ["Community dialogue session", 1200, "Participants seated along one side of a circle, some taking notes and some smiling"],
  ["Participants listening in a circle", 1200, "A large circle of seated participants listening as one person speaks"],
  ["Outdoor seminar or hike", 1600],
  ["Training workshop", 1200, "Participants sitting in a half circle of chairs in a meeting room"],
  ["Youth activity", 1200],
  ["Facilitator at work", 2000],
  ["Group photo after a session", 1600, groupPhotoAlt],
  ["Nature and landscape from a retreat", 1200],
  ["People in conversation", 1200, "One person speaks with open hands to others standing in the middle of the room"],
  ["Diploma programme in class", 2000],
  ["Community members sharing a meal or break", 1600],
  ["Celebration or certificate ceremony", 1200],
];

export const imageSlots: Record<string, Slot> = {
  "home-hero": slot("Home", "Welcoming photo of people in dialogue", 1600, 1600),
  "home-hero-2": slot("Home", "Close-up of someone speaking or listening", 1000, 1000),
  "home-hero-3": slot("Home", "Community or outdoor activity", 1000, 1000),
  "home-about": slot("Home", "The institute's team or a session in progress", 1600, 1200, groupPhotoAlt),
  "home-services": slot("Home", "A facilitator leading a group", 1200, 1500),
  ...Object.fromEntries(
    ["A speaker", "A group circle", "Outdoors together", "Hands or detail shot", "Smiling participants"].map((b, i) => [
      `home-strip-${i + 1}`,
      slot("Home", b, 1000, 1250),
    ]),
  ),

  "about-hero": slot("About Us", "Wide photo of the whole institute community", 2400, 1200),
  "about-who": slot("About Us", "The team together", 1200, 1500),
  "about-history-1": slot("About Us", "Early days or founding moment", 1600, 1200),
  "about-history-2": slot("About Us", "An early workshop or event", 1200, 1200),
  "about-philosophy": slot("About Us", "People sitting in a circle, deep in discussion", 1600, 1200, "Participants sitting in a wide circle, listening to each other"),
  "about-values-1": slot("About Us", "Inclusion: a diverse group together", 1200, 1500),
  "about-values-2": slot("About Us", "Two people in conversation", 1200, 1500),

  "diplomates-hero": slot("Our Diplomates", "Group photo of the diplomates", 2400, 1200),
  "board-hero": slot("Board of Directors", "Group photo of the board", 2400, 1200),
  ...Object.fromEntries(
    people.map((p) => [`person-${p.slug}`, slot("People", `Portrait of ${p.name}`, 1200, 1500, p.name)]),
  ),

  ...Object.fromEntries(
    projects.flatMap((p) => [
      [`project-${p.slug}`, slot("Our Projects", `Cover photo: ${p.title}`, 1600, 1000)],
      ...["Activity in progress", "Participants", "Location or setting", "Outcome or group photo"].map((b, i) => [
        `project-${p.slug}-${i + 1}`,
        slot("Our Projects", `${b}: ${p.title}`, 1600, 1200),
      ]),
    ]),
  ),

  "services-hero": slot("Services", "Facilitation or training in progress", 2400, 1200),
  ...Object.fromEntries(services.map((s) => [`service-${s.slug}`, slot("Services", s.photo, 1500, 1000)])),

  "news-feature": slot("News & Events", "Main photo for the lead story", 1600, 1000),
  ...Object.fromEntries(range(3).map((n) => [`news-${n}`, slot("News & Events", `Photo for news story ${n}`, 1500, 1000)])),
  ...Object.fromEntries(range(2).map((n) => [`event-${n}`, slot("News & Events", `Photo or poster for upcoming event ${n}`, 1200, 1200)])),
  ...Object.fromEntries(
    events.flatMap((e) => [
      [`event-${e.slug}`, slot("News & Events", `Poster: ${e.title}`, e.poster.width, e.poster.height, e.poster.alt)],
      ...["People taking part", "The room, screen or facilitator"].map((b, i) => [
        `event-${e.slug}-${i + 1}`,
        slot("News & Events", `${b}: ${e.title}`, 1600, 1200),
      ]),
    ]),
  ),

  "resources-hero": slot("Resources", "Someone reading or studying, or training materials", 1600, 1200),
  ...Object.fromEntries(range(4).map((n) => [`resource-${n}`, slot("Resources", `Cover of publication ${n}`, 900, 1200)])),

  ...Object.fromEntries(
    galleryPhotos.map(([brief, height, alt], i) => [
      `gallery-${String(i + 1).padStart(2, "0")}`,
      slot("Gallery", brief, 1600, height, alt),
    ]),
  ),
  ...Object.fromEntries(range(2).map((n) => [`video-${n}`, slot("Gallery", `Still image for video ${n}`, 1600, 900)])),

  "contact-photo": slot("Contact Us", "The office, reception or a friendly team member", 1200, 1200),
  "contact-map": slot("Contact Us", "Map screenshot or photo of the building entrance", 2000, 800),

  "partnerships-hero": slot("Partnerships", "Working session with a partner organisation", 2400, 1200),
  ...Object.fromEntries(range(8).map((n) => [`partner-${n}`, slot("Partnerships", `Partner logo ${n}`, 600, 400)])),

  "involved-hero": slot("Get Involved", "Volunteers or participants arriving", 2400, 1200),
  "involved-participate": slot("Get Involved", "People taking part in a dialogue", 1500, 1000),
  "involved-volunteer": slot("Get Involved", "Volunteers at work", 1500, 1000),
  "involved-collaborate": slot("Get Involved", "Two organisations planning together", 1500, 1000),
  "involved-join": slot("Get Involved", "An outdoor or community activity", 1500, 1000),

  "support-hero": slot("Donate / Support", "People who benefit from the institute's work", 1200, 1500),
  "support-impact-1": slot("Donate / Support", "A supported activity in progress", 1600, 1200),
  "support-impact-2": slot("Donate / Support", "A participant whose story can be told", 1600, 1200),
};
