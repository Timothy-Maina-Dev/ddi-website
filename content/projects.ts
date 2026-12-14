export type Project = {
  slug: string;
  title: string;
  summary: string;
  description?: string;
  objectives?: string[];
  activities?: string[];
  outcomes?: string[];
  updates?: { date: string; text: string }[];
};

/** Proposed project areas from section 6 of the plan. The client still has to confirm them. */
export const projects: Project[] = [
  {
    slug: "community-dialogue",
    title: "Community Dialogue and Engagement",
    summary: "Creating spaces for communities to discuss challenges, differences and opportunities.",
  },
  {
    slug: "leadership-development",
    title: "Leadership and Personal Development",
    summary: "Supporting individuals and groups to develop inclusive leadership and conflict transformation skills.",
  },
  {
    slug: "conquer-the-mountain",
    title: "Conquer the Mountain",
    summary:
      "A nature-oriented process work seminar combining outdoor experiences, self-discovery, reconnection with nature and personal transformation.",
  },
  {
    slug: "youth-empowerment",
    title: "Youth and Community Empowerment",
    summary: "Promoting participation, awareness, dialogue and community-led transformation.",
  },
];
