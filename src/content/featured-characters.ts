/**
 * The five locked main characters of the Eden's Echo trilogy.
 * Portraits are the official artwork and must be served as-is.
 * Introductions stay Book One–safe.
 */

export interface FeaturedCharacter {
  slug: "maya" | "bram" | "ellie" | "dominic" | "areia";
  name: string;
  title: string;
  affiliation: string;
  portrait: string;
  introduction: string;
}

export const featuredCharacters: FeaturedCharacter[] = [
  {
    slug: "maya",
    name: "Maya",
    title: "Engineer and technician · Median",
    affiliation: "Median",
    portrait: "/images/characters/maya.jpg",
    introduction:
      "Maya is a resourceful engineer and technician who keeps Facility Sigma-12 running. When she chooses compassion over the order she was given, she sets the escape in motion.",
  },
  {
    slug: "bram",
    name: "Bram",
    title: "Soldier and protector · Primal",
    affiliation: "Primal",
    portrait: "/images/characters/bram.jpg",
    introduction:
      "Bram is a battle-hardened soldier and protector from the Reclaimed Territories. He keeps a sanctuary in the wild and stands between the people he guards and the world that hunts them.",
  },
  {
    slug: "ellie",
    name: "Ellie",
    title: "Lead protagonist · Eternal",
    affiliation: "Eternal",
    portrait: "/images/characters/ellie.jpg",
    introduction:
      "Ellie is the lead of Eden's Echo. An Eternal held at Facility Sigma-12, she stays conscious through her detention and will not say how long she has been there. The name she answers to is Ellie.",
  },
  {
    slug: "dominic",
    name: "Dominic",
    title: "Advocate · Immortal",
    affiliation: "Immortal",
    portrait: "/images/characters/dominic.jpg",
    introduction:
      "Dominic is a sharp-minded advocate caught between the divided world and the awakening of EDEN. He knows the old order from the inside, and the questions it cannot answer.",
  },
  {
    slug: "areia",
    name: "Areia",
    title: "Reconstructed Echo Android · R.E.A.",
    affiliation: "R.E.A.",
    portrait: "/images/characters/areia.jpg",
    introduction:
      "Areia is a Reconstructed Echo Android, a R.E.A. who bridges human conscience and machine design. She asks what a made mind owes the people who built it, and the people it was built to serve.",
  },
];
