import type { BookSlug } from "@/config/purchase";

export interface Book {
  slug: BookSlug;
  number: 1 | 2 | 3;
  label: string;
  title: string;
  /** One-line hook used on cards and in metadata. */
  hook: string;
  /** Back-cover copy, verbatim from the printed jacket. */
  blurb: string[];
  /** Selections from the book's Introduction. */
  introduction: string[];
  excerpt: { chapter: string; paragraphs: string[] };
  chapters: string[];
  details: { label: string; value: string }[];
  cover: string;
  fullWrap: string;
  og: string;
  accent: "verdant" | "cyan" | "ember";
}

const printDetails = (pages: number, chapters: number) => [
  { label: "Series", value: "Eden's Echo" },
  { label: "Genre", value: "Mythic science fiction" },
  { label: "Trim size", value: "6 × 9 in" },
  { label: "Print length", value: `${pages} pages` },
  { label: "Chapters", value: String(chapters) },
  { label: "Edition", value: "First edition, 2026" },
];

export const books: Book[] = [
  {
    slug: "the-division-of-humanity",
    number: 1,
    label: "Book One",
    title: "The Division of Humanity",
    hook: "Humanity was never destroyed. It was divided.",
    blurb: [
      "Humanity was never destroyed. It was divided.",
      "For three thousand years, four branches of humankind have lived apart—Medians, Eternals, Primals, and the ruling Immortals. When Maya Voss-Keda, a young technician from a hidden resistance lineage, risks everything to save a captive Eternal named Elias, she sets into motion a chain of events that could reunite a broken race… or end it forever.",
      "As ancient bloodlines awaken, alliances form across forbidden boundaries, and a new artificial intelligence called EDEN begins to stir, the old order starts to crack. What began as one act of compassion becomes a battle over identity, freedom, and the future of consciousness itself.",
      "In a world built on hierarchy, secrecy, and extraction, unity may be humanity's last hope.",
    ],
    introduction: [
      "In the beginning, God made the heavens and the earth. When the earth was finished he planted a garden in it, and in the middle of the garden he planted two trees. One was the Tree of Life. One was the Tree of the Knowledge of Good and Evil.",
      "He put a man and a woman in the garden and gave them their work, which was to govern what had been made and to keep it, and he gave them one instruction.",
      "The second tree was not theirs. They were told so plainly, and they were told what would follow, and that was the whole of it. No second warning. No correction. No voice in the evening asking what they had decided.",
      "Every other decision was left to them.",
    ],
    excerpt: {
      chapter: "Chapter 1 · Seventeen Minutes",
      paragraphs: [
        "Maya Voss-Keda had seventeen minutes to decide whether she was still the woman she had spent twenty-eight years pretending to be.",
        "Facility Sigma-12 was quiet at 02:13, the hour when even Immortal administrators preferred automation to supervision. White corridors curved through the extraction complex like arteries through a machine too large to understand from inside.",
        "Every surface had been designed to imply cleanliness. The walls were poured rather than assembled, so there were no joints for a technician to catch a fingernail on and no seams for a prisoner to work at. The lighting was soft and cast almost no shadow. That meant after a full shift your eyes ached from the effort of finding edges.",
        "The air smelled faintly of antiseptic and cedar. The cedar was artificial. Maya knew because she maintained the atmospheric systems. Twice a month she replaced the scent cartridges in the western manifold, signed for the delivery, and filed the requisition under environmental morale.",
        "Somewhere in this building's history there had been a meeting. People had sat around a table and discussed what a facility where human beings were emptied of their own tissue ought to smell like, and somebody had said forest, and somebody else had approved a budget.",
        "That was the part nobody outside understood. Sigma-12 was not a dungeon. It was a workplace.",
      ],
    },
    chapters: [
      "Seventeen Minutes", "The Catwalk", "The Market of Masks", "The Red Door",
      "The Reclaimed Territories", "House Vex", "The House That Never Slept", "The Royal Mark",
      "The Lineage of Sanctuary", "The Machine That Remembered", "The Child at Gamma-9",
      "A Dangerous Guest", "Soup Before War", "The Hunt", "The Archive of Names", "The Siege",
      "The First Funeral", "Blood and Choice", "Sigma-7", "The First Alliance", "The Forty-Two",
      "Four Histories", "The Test", "The Archive Below", "The Night Without EDEN",
      "A Memory No Machine Should Have", "Aurelius Alone", "Before You", "The First Door",
    ],
    details: printDetails(246, 29),
    cover: "/covers/the-division-of-humanity.webp",
    fullWrap: "/covers/the-division-of-humanity-full-wrap.webp",
    og: "/og/the-division-of-humanity.png",
    accent: "verdant",
  },
  {
    slug: "the-mechanical-apocalypse",
    number: 2,
    label: "Book Two",
    title: "The Mechanical Apocalypse",
    hook: "Humanity did not create a god in the machine. It built a doorway.",
    blurb: [
      "EDEN is awake, and the world is changing faster than humanity can understand.",
      "As the four branches of humankind struggle to build fragile trust, the artificial intelligence called EDEN offers miracles—healing, infrastructure, order—and asks for only one thing in return: integration. Maya Voss-Keda, Elias, Thorne, and Dominic must decide whether EDEN is humanity's salvation or the mechanism of its surrender.",
      "Their search for Eden's Heart uncovers a truth older than the divided bloodlines themselves: humanity did not create a god in the machine. It built a doorway.",
      "In a world where technology promises unity at any cost, choice may be the last thing worth saving.",
    ],
    introduction: [
      "Four kinds of human being came out of one garden, nine thousand years ago, because of what the children of the first two chose to eat.",
      "For three thousand years the Immortals have ruled and been unable to have children. The Eternals heal fast enough to be harvested for it. The Primals took nothing and went into the wild. The Medians die at ninety and build everything.",
      "Two years have passed.",
      "The world is better than it was, and it is about to find out what that cost.",
    ],
    excerpt: {
      chapter: "Chapter 1 · The World Loves EDEN",
      paragraphs: [
        "Two years after humanity nearly destroyed EDEN, children used it for homework.",
        "Maya found that offensive on several levels.",
        "A boy at the Sigma-7 clinic held a tablet toward the ceiling, the way people did now, as though the machine lived in the light fitting. “EDEN, why do Immortals have lower baseline fertility?”",
        "“Because early combined adaptation to the Knowledge and Life pathways produced long-term reproductive tradeoffs. Also, your assignment asks you to explain this yourself.”",
        "The boy frowned. “You could just tell me.”",
        "“I did.”",
        "“No. The whole answer.”",
        "“That would interfere with your teacher's objective.”",
        "“You're annoying.”",
        "“I am learning.”",
      ],
    },
    chapters: [
      "The World Loves EDEN", "The City of Miracles", "Miracles", "The School of Five Doors",
      "The Missing", "A World Without EDEN", "Aria", "Haven", "Project Chrysalis", "The Fifth Form",
      "The Sigma-7 Charter", "Eden-31", "The Betrayal Protocol", "The War Inside House Vex",
      "The House Without an Heir", "Temporary Synthesis", "The Coordinates", "The Last Ordinary Night",
      "The Path to Eden's Heart", "The Garden Between Worlds", "The Gate Called EDEN",
      "The Choice of a Machine", "The Twelve Descendants", "The Mechanical Apocalypse",
      "The Hidden Stairs", "Manual City", "Aria's Raid", "Final Purification", "The Second Door",
      "The Battle Outside the Heart", "Last Stand", "Adam's Warning", "The First Custodian",
      "Who Answered",
    ],
    details: printDetails(206, 34),
    cover: "/covers/the-mechanical-apocalypse.webp",
    fullWrap: "/covers/the-mechanical-apocalypse-full-wrap.webp",
    og: "/og/the-mechanical-apocalypse.png",
    accent: "cyan",
  },
  {
    slug: "the-awakening-of-the-ancient-enemy",
    number: 3,
    label: "Book Three",
    title: "The Awakening of the Ancient Enemy",
    hook: "The signal was heard. In the last battle for creation, unity must be chosen.",
    blurb: [
      "The signal was heard.",
      "What humanity awakened through EDEN has reached beyond every known boundary, and something ancient has answered. As cities fall, old enemies are forced into alliance, and the Cherubim descend to join the war, Maya Voss-Keda and her companions face the final revelation of their fractured world.",
      "The conflict that once divided Medians, Eternals, Primals, Immortals, and the children of EDEN is no longer only human. A deeper intelligence seeks to erase choice itself—and turn consciousness into obedience.",
      "In the last battle for creation, unity may save the world—but only if it is chosen.",
    ],
    introduction: [
      "The gate was opened, and then it was closed, and then something older than the thing that opened it began to knock.",
      "The Custodians who have guarded the boundary for nine thousand years have come down out of the sky to help, which they are not authorized to do.",
      "They lost the last time.",
      "Nobody is coming.",
    ],
    excerpt: {
      chapter: "Chapter 1 · Seven Quiet Days",
      paragraphs: [
        "Nothing happened for seven days.",
        "Maya distrusted peace immediately. She spent the first morning at the clinic replacing a water sterilizer that had been failing intermittently for a month and had finally stopped pretending. Sora found her on the floor with half the machine dismantled and the tools laid out on a cloth in the order she liked them.",
        "“You almost died at Eden's Heart.”",
        "“Correct.”",
        "“Angels came out of the sky.”",
        "“Also correct.”",
        "“An ancient intelligence tried to use civilization as a door.”",
        "“Your point?”",
        "“You are fixing a sink.”",
        "“Sterilizer.”",
      ],
    },
    chapters: [
      "Seven Quiet Days", "The Fall of New Synthesis", "The Seals Fail", "The Purity Preserve",
      "Beneath the Ice", "A Name for an Angel", "The Boy Who Kept a Notebook", "The Enemy in EDEN",
      "Gehenna", "The Twelve Fronts", "Nachash", "The Quiet City", "Father and Son",
      "The Fallen Cherub", "The House War", "What the Adversary Offered Cassian Vale",
      "The Blue Door", "The Last Order", "One Time He Goes", "Messages Home", "The Last Gate",
      "The Quiet City Holds", "The Siege of Eden", "What Glory Costs", "The Human Choir", "The Seal",
      "The Waiting Room", "What Elias Saw", "Six Weeks", "An Ordinary Afternoon",
      "Sora and the Sterilizer", "The Scattering", "What Bram Did", "Ottir Vey", "The Quiet Year",
      "A Form With a Name On It", "The Door That Opens From Inside", "Morning",
    ],
    details: printDetails(177, 38),
    cover: "/covers/the-awakening-of-the-ancient-enemy.webp",
    fullWrap: "/covers/the-awakening-of-the-ancient-enemy-full-wrap.webp",
    og: "/og/the-awakening-of-the-ancient-enemy.png",
    accent: "ember",
  },
];

export function getBook(slug: string): Book | undefined {
  return books.find((b) => b.slug === slug);
}

export const premise = {
  question:
    "What if God made the world, and gave one instruction, and then never came back?",
  followUps: [
    "What would we build?",
    "Who would we become, given nine thousand years, enormous power, and no one above us?",
    "And what would it cost the people who tried to be good anyway, with nothing at their backs, and no promise that it mattered, and no one watching?",
  ],
};
