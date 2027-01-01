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
  /** Full-length 9:16 portrait shown in the lightbox. */
  fullBody: string;
  introduction: string;
}

export const featuredCharacters: FeaturedCharacter[] = [
  {
    slug: "maya",
    name: "Maya",
    title: "Engineer and technician · Median",
    affiliation: "Median",
    portrait: "/images/characters/maya.webp",
    fullBody: "/images/characters/maya-fullbody.webp",
    introduction:
      "Maya is a resourceful engineer and technician who keeps Facility Sigma-12 running. When she chooses compassion over the order she was given, she sets the escape in motion.",
  },
  {
    slug: "bram",
    name: "Bram",
    title: "Soldier and protector · Primal",
    affiliation: "Primal",
    portrait: "/images/characters/bram.webp",
    fullBody: "/images/characters/bram-fullbody.webp",
    introduction:
      "Bram is a battle-hardened soldier and protector from the Reclaimed Territories. He keeps a sanctuary in the wild and stands between the people he guards and the world that hunts them.",
  },
  {
    slug: "ellie",
    name: "Ellie",
    title: "Lead protagonist · Eternal",
    affiliation: "Eternal",
    portrait: "/images/characters/ellie.webp",
    fullBody: "/images/characters/ellie-fullbody.webp",
    introduction:
      "Ellie is the lead of Eden's Echo. An Eternal held at Facility Sigma-12, she stays conscious through her detention and will not say how long she has been there. The name she answers to is Ellie.",
  },
  {
    slug: "dominic",
    name: "Dominic",
    title: "Advocate · Immortal",
    affiliation: "Immortal",
    portrait: "/images/characters/dominic.webp",
    fullBody: "/images/characters/dominic-fullbody.webp",
    introduction:
      "Dominic is a sharp-minded advocate caught between the divided world and the awakening of EDEN. He knows the old order from the inside, and the questions it cannot answer.",
  },
  {
    slug: "areia",
    name: "Areia",
    title: "Reconstructed Echo Android · R.E.A.",
    affiliation: "R.E.A.",
    portrait: "/images/characters/areia.webp",
    fullBody: "/images/characters/areia-fullbody.webp",
    introduction:
      "Areia is a Reconstructed Echo Android, a R.E.A. who bridges human conscience and machine design. She asks what a made mind owes the people who built it, and the people it was built to serve.",
  },
];
