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

/** Project areas from section 6 of the plan, without Conquer the Mountain (removed on request). The client still has to confirm them. */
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
    slug: "youth-empowerment",
    title: "Youth and Community Empowerment",
    summary: "Promoting participation, awareness, dialogue and community-led transformation.",
  },
];
