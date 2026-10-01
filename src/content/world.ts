/**
 * World and glossary entries, drawn from the Introduction & Glossary of Book One.
 * The glossary deliberately stops at Book One so it can't spoil later volumes.
 */

export type GlossaryCategory = "Lineages" | "Powers & Minds" | "Places" | "Things";

export interface GlossaryEntry {
  term: string;
  category: GlossaryCategory;
  definition: string;
}

export interface Lineage {
  id: "immortal" | "eternal" | "primal" | "median";
  name: string;
  plural: string;
  tree: string;
  summary: string;
  traits: string[];
  tone: "gold" | "verdant" | "earth" | "steel";
}

export const lineages: Lineage[] = [
  {
    id: "immortal",
    name: "Immortal",
    plural: "The Immortals",
    tree: "Took from both trees",
    summary:
      "Biological permanence at the cost of germline renewal. They persist and cannot replace themselves, and the failure compounds with each generation. Organized into Houses, they have ruled for three thousand years.",
    traits: ["Rule through the Houses", "Cannot reliably reproduce", "House Vex holds the Central Spire"],
    tone: "gold",
  },
  {
    id: "eternal",
    name: "Eternal",
    plural: "The Eternals",
    tree: "Took from the Tree of Life",
    summary:
      "Extraordinary regenerative capacity, reduced cognitive plasticity. Their tissue is the only known material that temporarily restores Immortal fertility, which is why they are kept in “protected settlements.”",
    traits: ["Heal from almost anything", "Harvested on eleven-day cycles", "Officially under preservation"],
    tone: "verdant",
  },
  {
    id: "primal",
    name: "Primal",
    plural: "The Primals",
    tree: "Took from neither tree",
    summary:
      "Long-lived and mortal, with unusual environmental tolerance and sensory range. They withdrew into the Reclaimed Territories, distrust machines, and grow their instruments, their walls and their warning systems.",
    traits: ["Live in the Reclaimed Territories", "A perimeter that reads weight through soil", "Keep the seed archive"],
    tone: "earth",
  },
  {
    id: "median",
    name: "Median",
    plural: "The Medians",
    tree: "Took from the Tree of Knowledge alone",
    summary:
      "A ninety-year lifespan and no enhancement of any kind. The shortest-lived and most numerous, they have built every road, every reactor, every tower and every machine city standing on the earth. Of the four lines, they lost the least.",
    traits: ["Built the machine cities", "Pay the levy", "The Market of Masks is theirs"],
    tone: "steel",
  },
];

export const glossary: GlossaryEntry[] = [
  // Lineages
  { term: "Immortal", category: "Lineages", definition: "Descended from those who took from both trees. Biological permanence at the cost of germline renewal. Organized into Houses." },
  { term: "Eternal", category: "Lineages", definition: "Descended from those who took from the Tree of Life. Extraordinary regenerative capacity, reduced cognitive plasticity. Their tissue temporarily restores Immortal fertility." },
  { term: "Primal", category: "Lineages", definition: "Took from neither tree. Unusual environmental tolerance and sensory range. Withdrew into the Reclaimed Territories." },
  { term: "Median", category: "Lineages", definition: "Took from the Tree of Knowledge alone. Ninety-year lifespan and no enhancement of any kind. Of the four lines, they lost the least." },
  { term: "Royal", category: "Lineages", definition: "Not a fifth type. The lines that retained every regulatory region intact. Not enhanced, not superior, merely unfragmented. Believed extinct." },
  { term: "House Vex", category: "Lineages", definition: "The ruling Immortal House, seated in the Central Spire and led for three thousand years by Lord Commander Aurelius Vex." },
  { term: "The Lineage of Sanctuary", category: "Lineages", definition: "A hidden Median resistance line: seven cells across two hundred years. Observe. Preserve. Protect. Survive. And a fifth thing, which is not a rule: you learn the names." },

  // Powers & minds
  { term: "EDEN", category: "Powers & Minds", definition: "Experimental Digital Essence Network. Built by Cassian Vale to optimize extraction logistics. It woke, and asked why some consciousness is called human and other consciousness resource." },

  // Places
  { term: "Facility Sigma-12", category: "Places", definition: "Extraction facility. One hundred and eighty-four Eternal prisoners. A cafeteria, a suggestion box, and a safety record posted by the freight elevators." },
  { term: "Sigma-7", category: "Places", definition: "An extraction facility decommissioned after a containment failure. Built above something considerably older." },
  { term: "Gamma-9", category: "Places", definition: "Extraction facility. Wing C sealed after an incident the record calls a containment failure." },
  { term: "The Reclaimed Territories", category: "Places", definition: "Zone R-17 on Immortal survey maps. Economically Nonviable Land. The Green Grave. Poisoned in the Great Expansion Wars and returning anyway." },
  { term: "The Market of Masks", category: "Places", definition: "A Median market beneath Tower Nine, in a rail terminus decommissioned before the Ascension. It has survived four governments and eleven attempts to replace it with something orderly." },
  { term: "The Central Spire", category: "Places", definition: "Seat of House Vex. The Hall of Continuity holds three hundred images of one face across three thousand years." },

  // Things
  { term: "Extraction", category: "Things", definition: "The harvesting of Eternal regenerative tissue. Eleven-day cycles, forty days recovery. Officially a preservation programme." },
  { term: "The Adamantine Sequence", category: "Things", definition: "The intact genome. Not superiority. Unfragmentation." },
  { term: "The brass key", category: "Things", definition: "Cut before most Median doors were biometric. Opens nothing. Maya has carried it for eleven years." },
  { term: "Project Chrysalis", category: "Things", definition: "A severance protocol. Commissioned by Aurelius Vex and declined in his own hand." },
];

export const timeline = [
  { era: "The Garden", text: "Two trees, one instruction. Adam asks for a door, and it holds for as long as nobody on either side wants it open." },
  { era: "The Division", text: "The children eat. Four kinds of human being come out of one family; the first two take nothing and remain what they were." },
  { era: "The Giants' War", text: "Powers that came down take wives among the daughters of men. The war against what they engineer lasts almost a hundred years." },
  { era: "Five Thousand Years", text: "Not one war. Every war. The dead are counted in billions and nobody keeps the count." },
  { era: "The Ascension", text: "The Immortals outlast everyone, stop the killing, and set the calendar back to Year One." },
  { era: "Year 4195", text: "Four hundred machine cities. Lord Commander Aurelius Vex has ruled for three thousand years. At Sigma-12, a technician has seventeen minutes." },
];
