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
  /** Official portrait served from public/images/characters. */
  portrait?: string;
  /** Full-length 9:16 portrait shown in the lightbox. */
  fullBody?: string;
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
    portrait: "/images/characters/maya.webp",
    fullBody: "/images/characters/maya-fullbody.webp",
    description:
      "A resourceful engineer and technician who keeps Facility Sigma-12 running. When she chooses compassion over the order she was given, she sets the escape in motion.",
    quote: "A number you cannot convert back into a person is a number you have already agreed to.",
  },
  {
    name: "Bram",
    affiliation: "Primal",
    role: "Soldier and protector from the Reclaimed Territories",
    book: 1,
    featured: true,
    showcase: true,
    portrait: "/images/characters/bram.webp",
    fullBody: "/images/characters/bram-fullbody.webp",
    description:
      "A battle-hardened soldier and protector from the Reclaimed Territories. He keeps a sanctuary in the wild and stands between the people he guards and the world that hunts them.",
  },
  {
    name: "Ellie",
    affiliation: "Eternal",
    role: "Lead protagonist",
    book: 1,
    featured: true,
    showcase: true,
    portrait: "/images/characters/ellie.webp",
    fullBody: "/images/characters/ellie-fullbody.webp",
    description:
      "An Eternal held at Facility Sigma-12, conscious throughout her detention. She will not say how long she has been there. The name she answers to is Ellie.",
  },
  {
    name: "Dominic",
    affiliation: "Immortal",
    role: "Sharp-minded advocate",
    book: 1,
    featured: true,
    showcase: true,
    portrait: "/images/characters/dominic.webp",
    fullBody: "/images/characters/dominic-fullbody.webp",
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
    portrait: "/images/characters/areia.webp",
    fullBody: "/images/characters/areia-fullbody.webp",
    description:
      "A Reconstructed Echo Android who bridges human conscience and machine design. She asks what a made mind owes the people who built it, and the people it was built to serve.",
  },
  {
    name: "Aurelius Vex",
    affiliation: "Immortal",
    role: "Lord Commander of House Vex; Dominic's father",
    book: 1,
    portrait: "/images/characters/aurelius.webp",
    fullBody: "/images/characters/aurelius-fullbody.webp",
    description:
      "The ruthless, commanding patriarch of House Vex who enforces order from the heights of the Spire. Dominic's father, he holds the House to a standard that leaves little room for dissent.",
  },
  {
    name: "Seraphina Vex",
    affiliation: "Immortal",
    role: "House Vex; Aurelius's sister and Dominic's aunt",
    book: 1,
    portrait: "/images/characters/seraphina.webp",
    fullBody: "/images/characters/seraphina-fullbody.webp",
    description:
      "Sharp, composed, and deeply entrenched in the political machinery of House Vex. Aurelius's sister and Dominic's aunt, she moves through the Spire with practiced authority.",
  },
  {
    name: "Dr. Cassian Vale",
    affiliation: "Median",
    role: "Senior Scientist",
    book: 1,
    portrait: "/images/characters/vale.webp",
    fullBody: "/images/characters/vale-fullbody.webp",
    description:
      "A renowned elder researcher funded by House Vex whose decades of scientific work helped shape the modern order. His name still carries weight in the laboratories that serve the ruling Houses.",
  },
  {
    name: "Lord Cassius Vex",
    affiliation: "Immortal",
    role: "High Councilor, House Vex",
    book: 1,
    portrait: "/images/characters/cassius-vex.webp",
    fullBody: "/images/characters/cassius-vex-fullbody.webp",
    description:
      "An unyielding defender of humanity's strict type divisions and the hierarchy that sustains them. As High Councilor of House Vex, he treats those divisions as the foundation of order.",
  },
  {
    name: "Liora Voss",
    affiliation: "Median",
    role: "Healer; Maya's mother",
    book: 1,
    portrait: "/images/characters/liora.webp",
    fullBody: "/images/characters/liora-fullbody.webp",
    description:
      "A compassionate healer who ran a quiet clinic behind a repair shop and shaped Maya's fierce devotion to helping others. Her work stayed close to the people the wider order overlooked.",
  },
  {
    name: "Sora Keda",
    affiliation: "Median",
    role: "Median; Maya's guardian",
    book: 1,
    portrait: "/images/characters/sora.webp",
    fullBody: "/images/characters/sora-fullbody.webp",
    description:
      "A grounded, pragmatic Median who raised Maya and keeps her anchored in a deeply divided world. She meets hard choices with a steady hand and a practical eye.",
  },
  {
    name: "Oren",
    affiliation: "Primal",
    role: "Primal Elder",
    book: 1,
    portrait: "/images/characters/oren.webp",
    fullBody: "/images/characters/oren-fullbody.webp",
    description:
      "A respected elder of the Primals who safeguards the living memory and seed archive of his people. He speaks for traditions older than the cities that now surround the wild.",
  },
  {
    name: "EDEN",
    affiliation: "Mind",
    role: "The Guiding Intelligence",
    book: 1,
    featured: true,
    portrait: "/images/characters/eden.webp",
    fullBody: "/images/characters/eden-fullbody.webp",
    description:
      "The vast artificial intelligence at the heart of the new world, envisioned as a luminous golden tree of light and circuitry. Its presence runs through the systems that keep the modern order standing.",
  },
];

export const affiliations: Affiliation[] = [
  "Median", "Eternal", "Primal", "Immortal", "Hybrid", "Synthetic", "Mind", "Custodian", "The First",
];
