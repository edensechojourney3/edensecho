import type { BookSlug } from "@/config/purchase";
import { isOnSale } from "@/lib/checkout";

export interface BookText {
  /** One-line hook used on cards and in metadata. */
  hook: string;
  /** Back-cover copy, verbatim from the printed jacket. */
  blurb: string[];
  /** Selections from the book's Introduction. */
  introduction: string[];
  excerpt: { chapter: string; paragraphs: string[] };
  chapters: string[];
  details: { label: string; value: string }[];
}

export interface Book {
  slug: BookSlug;
  number: 1 | 2 | 3;
  label: string;
  /** Series title shown with the volume subtitle. */
  seriesTitle: string;
  /** Volume subtitle, for example The Division of Humanity. */
  title: string;
  /**
   * Public status line. Book One carries the known release date.
   * Books Two and Three stay "Coming soon." with no invented date.
   */
  status: string;
  /**
   * Blurb, introduction, excerpt and contents. Omit it to show the book as
   * coming soon with only its title, subtitle, cover and buy/notify button.
   */
  text?: BookText;
  cover: string;
  og: string;
  accent: "verdant" | "cyan" | "ember";
}

const printDetails = (pages: number, chapters: number, release: string) => [
  { label: "Series", value: "Eden's Echo" },
  { label: "Genre", value: "Science fiction" },
  { label: "Trim size", value: "6 × 9 in" },
  { label: "Print length", value: `${pages} pages` },
  { label: "Chapters", value: String(chapters) },
  { label: "Release", value: release },
  { label: "Edition", value: "First edition, 2027" },
];

export const books: Book[] = [
  {
    slug: "the-division-of-humanity",
    number: 1,
    label: "Book One",
    seriesTitle: "Eden's Echo",
    title: "The Division of Humanity",
    status: isOnSale("the-division-of-humanity") ? "Available now." : "Coming soon, January 5, 2027.",
    text: {
      hook: "Humanity was never destroyed. It was divided.",
      blurb: [
        "Humanity was never destroyed. It was divided.",
        "For three thousand years, four branches of humankind have lived apart: Medians, Eternals, Primals, and the ruling Immortals. When Maya Voss-Keda, a young technician from a hidden resistance lineage, risks everything to save a captive Eternal named Ellie, she sets into motion a chain of events that could reunite a broken race… or end it forever.",
        "As ancient bloodlines awaken, alliances form across forbidden boundaries, and a new artificial intelligence called EDEN begins to stir, the old order starts to crack. What began as one act of compassion becomes a battle over identity, freedom, and the future of consciousness itself.",
        "In a world built on hierarchy, secrecy, and extraction, unity may be humanity's last hope.",
      ],
      introduction: [
        "In the beginning, God made the heavens and the earth. When the earth was created, He planted a garden in it, and in the middle of the garden He planted two trees. One was the Tree of Life. One was the Tree of the Knowledge of Good and Evil.",
        "He put a man and a woman in the garden to govern what had been made and to keep it, and He gave them one instruction.",
        "They could eat anything that grew in the garden except the fruit of the second tree. They were told what would happen if they ate it.",
        "Every other decision was left to them.",
      ],
      excerpt: {
        chapter: "Chapter 1 · Seventeen Minutes",
        paragraphs: [
          "Maya Voss-Keda had seventeen minutes to decide whether she was still the woman she had spent twenty-eight years pretending to be.",
          "The alert that brought her into Extraction Wing E came in at 02:13, the hour when even Immortal administrators preferred automation to supervision. Pressure instability in chamber E-2847. Inspect the valve, replace a seal, sign a report, leave. Maya had done it so often she could have done it asleep, and she walked there the way she always did, tool bag on one shoulder and no hurry in her at all, because hurry was a thing cameras noticed.",
          "The corridor curved ahead of her, white from floor to ceiling. The walls had been poured rather than assembled, so there were no joints for a technician to catch a fingernail on and no seams for a prisoner to work at. The lighting was soft and cast almost no shadow. By the end of a full shift your eyes ached from hunting for edges.",
          "The air smelled faintly of antiseptics and cedar. The cedar was artificial. Maya knew because she maintained the atmospheric systems. Twice a month she replaced the scent cartridges in the western manifold, signed for the delivery, and filed the requisition under environmental morale. Somewhere in this building’s history there was a meeting. People had sat around a table and discussed what a facility where human beings were emptied of their own tissue ought to smell like. Somebody had said forest, and somebody else had approved a budget.",
          "She passed the freight elevators and the safety board beside them: four hundred and twelve days without a reportable staff injury. A shift technician named Berrin updated the number every morning with a dry marker and genuine pride. That was the part nobody outside understood. Sigma-12 was not a dungeon. It was a workplace.",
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
      details: printDetails(246, 29, "January 5, 2027"),
    },
    cover: "/covers/the-division-of-humanity.webp",
    og: "/og/the-division-of-humanity.png",
    accent: "verdant",
  },
  {
    slug: "the-mechanical-apocalypse",
    number: 2,
    label: "Book Two",
    seriesTitle: "Eden's Echo",
    title: "The Mechanical Apocalypse",
    status: isOnSale("the-mechanical-apocalypse") ? "Available now." : "Coming soon.",
    cover: "/covers/the-mechanical-apocalypse.webp",
    og: "/og/the-mechanical-apocalypse.png",
    accent: "cyan",
  },
  {
    slug: "the-awakening-of-the-ancient-enemy",
    number: 3,
    label: "Book Three",
    seriesTitle: "Eden's Echo",
    title: "The Awakening of the Ancient Enemy",
    status: isOnSale("the-awakening-of-the-ancient-enemy") ? "Available now." : "Coming soon.",
    cover: "/covers/the-awakening-of-the-ancient-enemy.webp",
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
