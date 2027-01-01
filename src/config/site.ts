/**
 * Site-wide settings. Everything here is baked into the static build, so
 * changes take effect on the next deploy.
 *
 * Forms run entirely in the browser (the site is a static export on GitHub
 * Pages). The contact form posts to Web3Forms and uses Web3Forms' free hCaptcha.
 * The Web3Forms access key lives in `forms.web3formsAccessKey` below, and
 * `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` can override it at build time. Leave the
 * key empty and the form stays hidden; visitors see `contactEmail` instead.
 * The newsletter still shows a "coming soon" state until its own endpoint is set.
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

  /** Public address for reader mail. Shown as a mailto link on the contact page. */
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "info@edensechosaga.com",

  forms: {
    /**
     * Web3Forms access key. This value is public by design.
     * Override at build time with NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY if needed.
     */
    web3formsAccessKey:
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "40181038-ecb5-49a8-b123-843192875cda",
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
    tiktok: "https://www.tiktok.com/@edens.echo6",
    goodreads: "",
  },
} as const;

/** Official ownership line for the site footer and the Characters showcase. */
export const copyrightNotice =
  "© 2026 Edner Emmanuel. Eden's Echo™ and all characters are original creations of Edner Emmanuel.";

export const navItems = [
  { href: "/books/", label: "The Books" },
  { href: "/saga/", label: "Saga" },
  { href: "/world/", label: "World & Glossary" },
  { href: "/characters/", label: "Characters" },
  { href: "/author/", label: "The Author" },
  { href: "/contact/", label: "Contact" },
] as const;
