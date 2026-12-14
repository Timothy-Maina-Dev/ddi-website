export type Person = {
  slug: string;
  name: string;
  /** Position on the board, exactly as given in the layout plan */
  role?: string;
  diplomate: boolean;
  bio?: string;
  background?: string;
  interests?: string;
  involvement?: string;
  responsibilities?: string;
};

/** One record per person, used on both the Diplomates and Board pages. */
export const people: Person[] = [
  { slug: "smith-mboya", name: "Smith Mboya", role: "Chairman", diplomate: true },
  { slug: "daisy-nduku", name: "Daisy Nduku", role: "Chairlady", diplomate: true },
  { slug: "patricia-mwangangi", name: "Patricia Mwangangi", role: "IT Department", diplomate: true },
  { slug: "christine-kuria", name: "Christine Kuria", role: "Organiser", diplomate: true },
  { slug: "mildred-opondo", name: "Mildred Opondo", role: "Treasurer", diplomate: true },
  { slug: "flavia-wanja", name: "Flavia Wanja", diplomate: true },
  { slug: "jenifer-mwikali", name: "Jenifer Mwikali", diplomate: true },
  { slug: "emanuel-karisa-baya", name: "Emanuel Karisa Baya", role: "Board Member", diplomate: true },
  // Missing from the plan's diplomates list, added on Nesture-X's instruction
  { slug: "timothy-mwangi", name: "Timothy Mwangi", diplomate: true },
  { slug: "maryam-khamisi", name: "Maryam Khamisi", role: "Secretary", diplomate: false },
  // The plan's board table says "Maina". Confirm whether this is the same person as Timothy Mwangi.
  { slug: "timothy-maina", name: "Timothy Maina", role: "Board Member", diplomate: false },
];

const boardOrder = [
  "smith-mboya",
  "daisy-nduku",
  "mildred-opondo",
  "christine-kuria",
  "maryam-khamisi",
  "emanuel-karisa-baya",
  "timothy-maina",
  "patricia-mwangangi",
];

export const diplomates = people.filter((p) => p.diplomate);
export const board = boardOrder.flatMap((slug) => people.filter((p) => p.slug === slug));
