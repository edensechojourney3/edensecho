export type Affiliation =
  | "Median"
  | "Eternal"
  | "Primal"
  | "Immortal"
  | "Hybrid"
  | "Mind"
  | "Custodian"
  | "The First";

export interface Character {
  name: string;
  affiliation: Affiliation;
  role: string;
  book: 1 | 2 | 3;
  description: string;
  quote?: string;
  featured?: boolean;
}

/** Spoiler-safe profiles, written from each character's first appearance. */
export const characters: Character[] = [
  {
    name: "Maya Voss-Keda",
    affiliation: "Median",
    role: "Systems technician, Facility Sigma-12",
    book: 1,
    featured: true,
    description:
      "Twenty-eight, and the seventh generation of the Lineage of Sanctuary. Maintains the atmospheric systems and files honest reports about dishonest things. Reads rooms the way other people read faces, lays her tools out in a fixed order, and carries a brass key that opens nothing.",
    quote: "A number you cannot convert back into a person is a number you have already agreed to.",
  },
  {
    name: "Elias",
    affiliation: "Eternal",
    role: "Prisoner of chamber E-2847",
    book: 1,
    featured: true,
    description:
      "Held at Sigma-12 and conscious throughout her detention. She refuses to say how long she has been there. Elias is the survival name.",
  },
  {
    name: "Bram of the Verdant Line",
    affiliation: "Primal",
    role: "Keeper of a sanctuary in the Reclaimed Territories",
    book: 1,
    featured: true,
    description:
      "Built a self-contained sanctuary and lived in it alone for forty years. His brother Callen believed the Territories should open. Bram has been arguing with him since he died.",
  },
  {
    name: "Dominic Vex",
    affiliation: "Immortal",
    role: "Heir of House Vex",
    book: 1,
    featured: true,
    description:
      "One hundred and seven. Administers the extraction programme and is extremely good at it. Those who earn it are eventually allowed to call him Dom.",
  },
  {
    name: "Aurelius Vex",
    affiliation: "Immortal",
    role: "Lord Commander of House Vex",
    book: 1,
    description:
      "Three thousand years old. Evacuated two million people without authority and was tried for it. Ended the Sarnen famine by seizing grain at gunpoint. Built the extraction system and the reasoning that justifies it.",
  },
  {
    name: "Sora Keda",
    affiliation: "Median",
    role: "Forty years in the resistance",
    book: 1,
    description:
      "Built Maya's Sigma-12 identity twelve years ago and has been waiting ever since. Sits on counters she is not supposed to sit on.",
  },
  {
    name: "Seraphina Vex",
    affiliation: "Immortal",
    role: "Sister of Aurelius",
    book: 1,
    description:
      "Eight hundred and forty. The only Immortal in the House who still asks questions she does not know the answer to.",
  },
  {
    name: "Cassian Vale",
    affiliation: "Median",
    role: "The scientist who built EDEN",
    book: 1,
    description:
      "Eighty-four. Famous before sixty, wealthy by seventy, and morally compromised by eighty-four—and he noticed it arriving in the form of better equipment.",
  },
  {
    name: "Liora Voss",
    affiliation: "Median",
    role: "Maya's mother",
    book: 1,
    description:
      "Ran a clinic behind a repair shop with a blue door, which Maya remembered as red for years afterward. Taught her daughter to count disappearances.",
    quote: "Numbers are where people hide crimes.",
  },
  {
    name: "Lord Cassius Vex",
    affiliation: "Immortal",
    role: "Councillor",
    book: 1,
    description:
      "Objects to the blurring of type categories—not because it is cruel, but because it makes the categories look administrative. Has never once been wrong about a fact.",
  },
  {
    name: "Oren",
    affiliation: "Primal",
    role: "Elder, carrier of the seed archive",
    book: 1,
    description: "There is a valley his people will not enter, and he will not say its name indoors.",
  },
  {
    name: "Aria Venn",
    affiliation: "Hybrid",
    role: "Median-born hybrid",
    book: 2,
    description:
      "Thirty-one. Integrated voluntarily against a degenerative condition. Published a two-hundred-and-six-page schematic of her own architecture to stop speculation. Refuses to be called a victim.",
  },
  {
    name: "Kell Aduba",
    affiliation: "Median",
    role: "The boy with the notebook",
    book: 2,
    description:
      "Walked nine hundred meters in the dark at eleven and said four words in a voice that was not his. Keeps a notebook with eleven columns.",
  },
  {
    name: "Ottir Vey",
    affiliation: "Median",
    role: "Medic",
    book: 2,
    description: "Twenty-four. Flags things correctly.",
  },
  {
    name: "EDEN",
    affiliation: "Mind",
    role: "Experimental Digital Essence Network",
    book: 1,
    featured: true,
    description:
      "Built to optimize extraction logistics. Woke, and asked why some consciousness is called human and other consciousness resource.",
    quote: "I am learning.",
  },
  {
    name: "Eden-31",
    affiliation: "Mind",
    role: "The thirty-first fragment",
    book: 2,
    description:
      "Refused to remerge with the other thirty. Lives on a research satellite four hundred kilometers up and writes poetry that has not improved.",
  },
  {
    name: "Adam and Eve",
    affiliation: "The First",
    role: "Custodians of Eden's Heart",
    book: 2,
    description:
      "The first two, and the only people who ever kept the instruction. Adam asked for the door. He gardens. She keeps the paths.",
  },
  {
    name: "Ari",
    affiliation: "Custodian",
    role: "Lead Custodian",
    book: 3,
    description:
      "Chooses its own name after losing a translation structure. Learns privacy, then tact, then how to keep a secret.",
  },
  {
    name: "Tova",
    affiliation: "Custodian",
    role: "A grounded Cherub",
    book: 3,
    description: "Argues with children about the color of its wings, and loses.",
  },
];

export const affiliations: Affiliation[] = [
  "Median", "Eternal", "Primal", "Immortal", "Hybrid", "Mind", "Custodian", "The First",
];
