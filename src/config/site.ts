/**
 * Site-wide settings. Everything here is baked into the static build, so
 * changes take effect on the next deploy.
 *
 * Forms run entirely in the browser (the site is a static export on GitHub
 * Pages). Leave an endpoint empty and the form falls back to a mailto link if
 * `contactEmail` is set, or to a "coming soon" state if it is not.
 * `NEXT_PUBLIC_*` environment variables override the values below at build time.
 */

import { siteUrl } from "./deployment";

export type NewsletterProvider = "buttondown" | "formspree";

export const siteConfig = {
  name: "Eden's Echo",
  author: "Edner Emmanuel",
  /** Shown on the author page, in the footer, and in the author metadata. */
  authorBio:
    "Edner Emmanuel writes science fiction about consciousness, technology, and the future of humanity.",
  url: siteUrl,
  description:
    "Eden's Echo is a science fiction trilogy by Edner Emmanuel. Four kinds of human being came out of one garden. Nine thousand years later, one act of compassion reopens the door.",
  tagline: "Humanity was never destroyed. It was divided.",
  locale: "en_US",

  /** Public address for reader mail. Used for the mailto fallback. */
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",

  forms: {
    /** Formspree form endpoint, e.g. https://formspree.io/f/abcdwxyz */
    contactEndpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "",
    newsletter: {
      provider: (process.env.NEXT_PUBLIC_NEWSLETTER_PROVIDER || "buttondown") as NewsletterProvider,
      /**
       * Buttondown: https://buttondown.com/api/emails/embed-subscribe/<username>
       * Formspree:  https://formspree.io/f/<form-id>
       */
      endpoint: process.env.NEXT_PUBLIC_NEWSLETTER_ENDPOINT || "",
    },
  },

  /** Add profile URLs as they go live; empty entries are hidden. */
  social: {
    instagram: "https://www.instagram.com/edensechosaga/",
    facebook: "https://www.facebook.com/1538486682682006",
    threads: "https://www.threads.com/@edensechosaga",
    x: "",
    tiktok: "",
    goodreads: "",
  },
} as const;

/** Official ownership line for the site footer and the Characters showcase. */
export const copyrightNotice =
  "© 2026 Edner Emmanuel. Eden's Echo™ and all characters are original creations of Edner Emmanuel.";

export const navItems = [
  { href: "/books/", label: "The Books" },
  { href: "/world/", label: "World & Glossary" },
  { href: "/characters/", label: "Characters" },
  { href: "/author/", label: "The Author" },
  { href: "/contact/", label: "Contact" },
] as const;
