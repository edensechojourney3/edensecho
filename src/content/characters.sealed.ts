import type { Character } from "./characters";

/**
 * Sealed until Books Two and Three are public.
 * Not imported by the site; keep out of the client bundle.
 */
export const sealedCharacters: Character[] = [
  {
    name: "Areia Venn",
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
