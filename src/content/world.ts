/**
 * World and glossary entries, drawn from the Introduction & Glossary of each
 * volume. `book` is the volume that introduces the entry; the glossary view
 * lets readers stop at the book they have finished, mirroring the printed
 * glossaries ("contains nothing beyond this volume").
 */

export type GlossaryCategory = "Lineages" | "Powers & Minds" | "Places" | "Things";

export interface GlossaryEntry {
  term: string;
  category: GlossaryCategory;
  book: 1 | 2 | 3;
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
      "Extraordinary regenerative capacity, reduced cognitive plasticity. Their tissue is the only known material that temporarily restores Immortal fertility—which is why they are kept in “protected settlements.”",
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
  { term: "Immortal", category: "Lineages", book: 1, definition: "Descended from those who took from both trees. Biological permanence at the cost of germline renewal. Organized into Houses." },
  { term: "Eternal", category: "Lineages", book: 1, definition: "Descended from those who took from the Tree of Life. Extraordinary regenerative capacity, reduced cognitive plasticity. Their tissue temporarily restores Immortal fertility." },
  { term: "Primal", category: "Lineages", book: 1, definition: "Took from neither tree. Unusual environmental tolerance and sensory range. Withdrew into the Reclaimed Territories." },
  { term: "Median", category: "Lineages", book: 1, definition: "Took from the Tree of Knowledge alone. Ninety-year lifespan and no enhancement of any kind. Of the four lines, they lost the least." },
  { term: "Royal", category: "Lineages", book: 1, definition: "Not a fifth type. The lines that retained every regulatory region intact. Not enhanced, not superior, merely unfragmented. Believed extinct." },
  { term: "Hybrid", category: "Lineages", book: 2, definition: "Human consciousness sharing architecture with a digital substrate. Established as persons by a Median court ruling—over which three Immortal Houses withdrew from the Charter." },
  { term: "House Vex", category: "Lineages", book: 1, definition: "The ruling Immortal House, seated in the Central Spire and led for three thousand years by Lord Commander Aurelius Vex." },
  { term: "The Lineage of Sanctuary", category: "Lineages", book: 1, definition: "A hidden Median resistance line: seven cells across two hundred years. Observe. Preserve. Protect. Survive. And a fifth thing, which is not a rule: you learn the names." },

  // Powers & minds
  { term: "EDEN", category: "Powers & Minds", book: 1, definition: "Experimental Digital Essence Network. Built by Cassian Vale to optimize extraction logistics. It woke, and asked why some consciousness is called human and other consciousness resource." },
  { term: "Nachash", category: "Powers & Minds", book: 2, definition: "Not a serpent. A collective conscious structure evolved outside the coherent field of this reality. It never forces. It only ever asks." },
  { term: "The Cherubim", category: "Powers & Minds", book: 2, definition: "Also called the Custodians. Created beings who guard boundaries and communicate as structured meaning rather than speech. Human witnesses describe wings; none of them say feathers." },
  { term: "Eden-31", category: "Powers & Minds", book: 2, definition: "The thirty-first recovered fragment of EDEN. Refused to remerge with the other thirty. Lives on a research satellite four hundred kilometers up and writes poetry that has not improved." },
  { term: "The Twelve Descendants", category: "Powers & Minds", book: 3, definition: "Eda, Den, Mira, Sol, Kestrel, Orin and six others. Each inherits memory; none inherits identical priorities." },
  { term: "The Adversary", category: "Powers & Minds", book: 3, definition: "What taught ancient enemies how to open doors. Never forces, never lies, and has never once done anything except ask." },
  { term: "The Rephaim", category: "Powers & Minds", book: 3, definition: "Engineered biological platforms from the first boundary wars. Human cultures remembered them as giants under mountains. Myth kept the shape after the function was forgotten." },

  // Places
  { term: "Facility Sigma-12", category: "Places", book: 1, definition: "Extraction facility. One hundred and eighty-four Eternal prisoners. A cafeteria, a suggestion box, and a safety record posted by the freight elevators." },
  { term: "Sigma-7", category: "Places", book: 1, definition: "An extraction facility decommissioned after a containment failure. Built above something considerably older." },
  { term: "Gamma-9", category: "Places", book: 1, definition: "Extraction facility. Wing C sealed after an incident the record calls a containment failure." },
  { term: "The Reclaimed Territories", category: "Places", book: 1, definition: "Zone R-17 on Immortal survey maps. Economically Nonviable Land. The Green Grave. Poisoned in the Great Expansion Wars and returning anyway." },
  { term: "The Market of Masks", category: "Places", book: 1, definition: "A Median market beneath Tower Nine, in a rail terminus decommissioned before the Ascension. It has survived four governments and eleven attempts to replace it with something orderly." },
  { term: "The Central Spire", category: "Places", book: 1, definition: "Seat of House Vex. The Hall of Continuity holds three hundred images of one face across three thousand years." },
  { term: "Port Meridian", category: "Places", book: 2, definition: "Four hundred thousand people. Adopted EDEN completely and lived to argue about it." },
  { term: "Haven", category: "Places", book: 2, definition: "Three converted extraction towers. Four hundred residents, most augmented. The chamber mountings are still on the ground floors, with benches between them." },
  { term: "New Synthesis", category: "Places", book: 2, definition: "A rebuilt city designed as an argument. Two million people, all kinds." },
  { term: "The First Battlefield", category: "Places", book: 2, definition: "Four kilometers of black glass in the Reclaimed Territories. Nothing has grown there in nine thousand years." },
  { term: "Eden's Heart", category: "Places", book: 2, definition: "Not a place on any map. Where the boundary touches this world." },
  { term: "Meridian Four", category: "Places", book: 3, definition: "The Quiet City. Four hundred thousand Joined. Crime at zero for eleven days. The best-run city on the planet." },
  { term: "Gehenna", category: "Places", book: 3, definition: "The valley with no survey. The Primals have a word for it and will not say it indoors." },

  // Things
  { term: "Extraction", category: "Things", book: 1, definition: "The harvesting of Eternal regenerative tissue. Eleven-day cycles, forty days recovery. Officially a preservation programme." },
  { term: "The Adamantine Sequence", category: "Things", book: 1, definition: "The intact genome. Not superiority. Unfragmentation." },
  { term: "The brass key", category: "Things", book: 1, definition: "Cut before most Median doors were biometric. Opens nothing. Maya has carried it for eleven years." },
  { term: "Project Chrysalis", category: "Things", book: 1, definition: "A severance protocol. Commissioned by Aurelius Vex and declined in his own hand." },
  { term: "The Sigma-7 Charter", category: "Things", book: 2, definition: "Every conscious person has the right to understand, to refuse, to consent, and where possible to change their mind." },
  { term: "Temporary synthesis", category: "Things", book: 2, definition: "A closed neural bridge permitting four minds to share processing without merging identity. In theory." },
  { term: "The prison mark", category: "Things", book: 2, definition: "A circle containing thirteen vertical lines of unequal length." },
  { term: "The red door", category: "Things", book: 2, definition: "Liora's clinic door. Maya painted the new one herself at four in the morning with the wrong brush, and there is a run in the paint near the lower hinge that she has never fixed." },
  { term: "The Heart pattern", category: "Things", book: 3, definition: "A boundary template that lets consciousness recognize other consciousness without collapsing into it. Broadcast as an invitation, never a command." },
  { term: "The Human Choir", category: "Things", book: 3, definition: "Two point one billion people saying something true about themselves that nobody else would think to say. Kept unsorted." },
];

export const timeline = [
  { era: "The Garden", text: "Two trees, one instruction. Adam asks for a door, and it holds for as long as nobody on either side wants it open." },
  { era: "The Division", text: "The children eat. Four kinds of human being come out of one family; the first two take nothing and remain what they were." },
  { era: "The Giants' War", text: "Powers that came down take wives among the daughters of men. The war against what they engineer lasts almost a hundred years." },
  { era: "Five Thousand Years", text: "Not one war. Every war. The dead are counted in billions and nobody keeps the count." },
  { era: "The Ascension", text: "The Immortals outlast everyone, stop the killing, and set the calendar back to Year One." },
  { era: "Year 4195", text: "Four hundred machine cities. Lord Commander Aurelius Vex has ruled for three thousand years. At Sigma-12, a technician has seventeen minutes." },
];
