export type Affiliation =
  | "Median"
  | "Eternal"
  | "Primal"
  | "Immortal"
  | "Hybrid"
  | "Mind"
  | "Custodian"
  | "The First"
  | "Synthetic";

export interface Character {
  name: string;
  affiliation: Affiliation;
  role: string;
  book: 1 | 2 | 3;
  description: string;
  quote?: string;
  featured?: boolean;
  /** Official showcase portrait. Characters with a portrait appear in the main five. */
  portrait?: string;
  showcase?: boolean;
}

/** Spoiler-safe profiles, written from each character's first appearance. */
export const characters: Character[] = [
  {
    name: "Maya",
    affiliation: "Median",
    role: "Engineer and technician, Facility Sigma-12",
    book: 1,
    featured: true,
    showcase: true,
    portrait: "/images/characters/maya.jpg",
    description:
      "A resourceful engineer and technician who keeps Facility Sigma-12 running. When she chooses compassion over the order she was given, she sets the escape in motion.",
    quote: "A number you cannot convert back into a person is a number you have already agreed to.",
  },
  {
    name: "Ellie",
    affiliation: "Eternal",
    role: "Lead protagonist",
    book: 1,
    featured: true,
    showcase: true,
    portrait: "/images/characters/ellie.jpg",
    description:
      "An Eternal held at Facility Sigma-12, conscious throughout her detention. She will not say how long she has been there. The name she answers to is Ellie.",
  },
  {
    name: "Bram",
    affiliation: "Primal",
    role: "Soldier and protector from the Reclaimed Territories",
    book: 1,
    featured: true,
    showcase: true,
    portrait: "/images/characters/bram.jpg",
    description:
      "A battle-hardened soldier and protector from the Reclaimed Territories. He keeps a sanctuary in the wild and stands between the people he guards and the world that hunts them.",
  },
  {
    name: "Dominic",
    affiliation: "Immortal",
    role: "Sharp-minded advocate",
    book: 1,
    featured: true,
    showcase: true,
    portrait: "/images/characters/dominic.jpg",
    description:
      "A sharp-minded advocate caught between the divided world and the awakening of EDEN. He knows the old order from the inside, and the questions it cannot answer.",
  },
  {
    name: "Areia",
    affiliation: "Synthetic",
    role: "Reconstructed Echo Android (R.E.A.)",
    book: 1,
    featured: true,
    showcase: true,
    portrait: "/images/characters/areia.jpg",
    description:
      "A Reconstructed Echo Android who bridges human conscience and machine design. She asks what a made mind owes the people who built it, and the people it was built to serve.",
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
      "Eighty-four. Famous before sixty, wealthy by seventy, and morally compromised by eighty-four. He noticed it arriving in the form of better equipment.",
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
      "Objects to the blurring of type categories, not because it is cruel, but because it makes the categories look administrative. Has never once been wrong about a fact.",
  },
  {
    name: "Oren",
    affiliation: "Primal",
    role: "Elder, carrier of the seed archive",
    book: 1,
    description: "There is a valley his people will not enter, and he will not say its name indoors.",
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
];

export const affiliations: Affiliation[] = [
  "Median", "Eternal", "Primal", "Immortal", "Hybrid", "Synthetic", "Mind", "Custodian", "The First",
];
