# Eden's Echo

The official website for **Eden's Echo**, the mythic science fiction trilogy by **Edner Emmanuel**:

1. *The Division of Humanity*
2. *The Mechanical Apocalypse*
3. *The Awakening of the Ancient Enemy*

Built with Next.js (App Router, static export), TypeScript, Tailwind CSS and shadcn/ui. The site is plain HTML/CSS/JS
with no server, so it's hosted free on GitHub Pages at
**<https://edensechojourney3.github.io/edensecho/>**.

## What's on the site

| Page | Path |
| --- | --- |
| Trilogy home (hero, premise, the three books, the four lineages, newsletter) | `/` |
| All books + where to buy | `/books/` |
| One page per book: cover, back-cover copy, introduction, chapter-one excerpt, details, contents, buy panel | `/books/<slug>/` |
| World & glossary (lineages, timeline, spoiler-aware searchable glossary) | `/world/` |
| Characters (spoiler-aware, filter by lineage) | `/characters/` |
| About the author | `/author/` |
| Contact form + newsletter sign-up | `/contact/` |

It also includes a sitemap, robots.txt, canonical URLs, Open Graph/Twitter images for every page, and schema.org
`Book`/`BookSeries` data.

## Run it locally

Requirements: Node.js 20+ and pnpm (`corepack enable` installs pnpm).

```bash
pnpm install
pnpm dev          # http://localhost:4317/edensecho/
pnpm build        # static site written to ./out
npx serve out     # preview the production build
```

## Where to edit things

| What | File |
| --- | --- |
| **Buy links, prices, ISBNs, formats** | `src/config/purchase.ts` |
| Contact email, form endpoints, social links | `src/config/site.ts` |
| Site URL / base path (hosting location) | `src/config/deployment.ts` |
| Book copy (blurbs, excerpts, details, chapters) | `src/content/books.ts` |
| Glossary, lineages, timeline | `src/content/world.ts` |
| Characters | `src/content/characters.ts` |
| Colors and fonts | `src/app/globals.css`, `src/app/layout.tsx` |

### Setting purchase links

Everything about buying lives in **`src/config/purchase.ts`**. Each book has `paperback`, `hardcover` and
`ebook` entries:

```ts
"the-division-of-humanity": {
  paperback: offer({
    isbn: "978-1-XXXX-XXXX-X",
    price: "$18.99",
    retailers: {
      ingramspark: "https://shop.ingramspark.com/b/...",
      amazon: "https://www.amazon.com/dp/...",
      barnesandnoble: "https://www.barnesandnoble.com/w/...",
    },
  }),
  ...
}
```

- **Empty link = "Coming soon".** Readers see the retailer marked "Coming soon", and if a format has no live links
  at all they get a **Notify me** sign-up tagged with that book and format.
- **Paste a URL and it goes live** on the next deploy. `bookshop` (Bookshop.org) is also supported.
- Set `available: false` to hide a format entirely.
- **Selling direct:** paste a checkout URL into `direct.url` and a "Buy direct from the author" button appears
  above the retailers. A [Stripe Payment Link](https://stripe.com/payments/payment-links) (`https://buy.stripe.com/...`)
  works as-is on a static site—no server needed. `direct.stripePriceId` is reserved for a future embedded Stripe
  Checkout; that needs a small serverless function (GitHub Pages can't run one), and it plugs into
  `src/lib/checkout.ts`. No payments are processed by this site today.

### Contact form and newsletter

Forms run entirely in the browser. Configure them in `src/config/site.ts`, or with GitHub Actions **variables**
(Settings → Secrets and variables → Actions → Variables) so you don't need to edit code:

| Variable | Example |
| --- | --- |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | `https://formspree.io/f/abcdwxyz` (free [Formspree](https://formspree.io) form) |
| `NEXT_PUBLIC_NEWSLETTER_PROVIDER` | `buttondown` (default) or `formspree` |
| `NEXT_PUBLIC_NEWSLETTER_ENDPOINT` | `https://buttondown.com/api/emails/embed-subscribe/<username>` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | `hello@yourdomain.com` |

Fallbacks when an endpoint is empty: if a contact email is set, the form opens the reader's email app with the
message pre-filled (mailto). If neither is set, the form shows a "coming soon" state. **Right now nothing is set,
so both forms show "coming soon."**

## Deploy: GitHub Pages

The workflow in `.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages on every push to
`main` (you can also run it by hand from the **Actions** tab). The repo is
[`edensechojourney3/edensecho`](https://github.com/edensechojourney3/edensecho) and Pages is set to
**Source: GitHub Actions**.

### Site URL and base path

Where the site lives is controlled by one value, the **site URL**. It defaults to
`https://edensechojourney3.github.io/edensecho` in `src/config/deployment.ts`, and can be overridden with the
`NEXT_PUBLIC_SITE_URL` environment variable. Everything else is derived from it:

- the Next.js `basePath` (the URL's path, `/edensecho` today, empty on a custom domain), which prefixes every
  page link, script, stylesheet, font and image;
- canonical URLs, Open Graph/Twitter URLs, the sitemap, robots.txt and schema.org data.

When adding a new image from `public/` to `next/image`, wrap its path in `asset("/…")` from
`@/config/deployment`. Plain string `src` values don't get the base path automatically. `next/link` hrefs do,
so write them as usual (`/books/`).

### Switching to a custom domain later

1. **Buy the domain** at any registrar. (`edensecho.com` is currently owned by someone else.)
2. **Point the build at it.** Set the Actions variable `NEXT_PUBLIC_SITE_URL` to e.g. `https://yourdomain.com`
   (repo **Settings → Secrets and variables → Actions → Variables**). That's the single change; the base path
   becomes empty automatically. Alternatively, change `DEFAULT_SITE_URL` in `src/config/deployment.ts`.
3. **Verify the domain (recommended).** Your GitHub profile **Settings → Pages → Add a domain**, then add the TXT
   record GitHub shows at your registrar. This stops anyone else from claiming the domain on GitHub.
4. **Add DNS records at your registrar:**

   | Type | Host / Name | Value |
   | --- | --- | --- |
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | AAAA | `@` | `2606:50c0:8000::153` |
   | AAAA | `@` | `2606:50c0:8001::153` |
   | AAAA | `@` | `2606:50c0:8002::153` |
   | AAAA | `@` | `2606:50c0:8003::153` |
   | CNAME | `www` | `edensechojourney3.github.io` |

   On Cloudflare, set these to **DNS only** (grey cloud).
5. **Set the custom domain** in repo **Settings → Pages → Custom domain** and save. The Actions deploy doesn't
   need a `public/CNAME` file. Then re-run the deploy workflow (or push) so the build uses the new URL.
   `https://edensechojourney3.github.io/edensecho/` will then redirect to the domain.
6. **Enforce HTTPS** once the certificate is issued (the checkbox becomes clickable).

Do step 2 and step 5 together. If the base path is empty while the site is still on the `github.io/edensecho/`
subpath, or the reverse, styles and images won't load.

## Regenerating images

The emblem (header, footer, author page), favicon, Apple touch icon and PWA icons are generated from the square
emblem artwork in `assets/brand/emblem.png`. To change the logo, replace that file and run:

```bash
pip install pillow
python3 scripts/generate-icons.py
```

This writes `public/brand/emblem.webp` (448px) and `emblem-96.webp`, `public/favicon.ico` (16/32/48), and in
`public/icons/`: round `favicon-32.png` and `favicon-192.png`, `apple-touch-icon.png` (180px), and the PWA icons
`icon-192.png` and `icon-512.webp`. The favicons are linked in `src/app/layout.tsx` and the PWA icons in
`src/app/manifest.ts`.

Cover crops and Open Graph images are generated from the full-wrap cover files:

```bash
# Cinzel.ttf and Cormorant.ttf (the variable fonts from github.com/google/fonts, ofl/cinzel and ofl/cormorant) in <font-dir>
python3 scripts/generate-assets.py <folder-with-cover-book-1/2/3.png> <font-dir>
```

The Open Graph footer reads "EDNER EMMANUEL". Once the site URL (see "Site URL and base path") is a custom domain,
the domain is appended, so re-run this script after switching domains.

## Notes

- `next.config.ts` uses `output: "export"`, `trailingSlash: true` and unoptimized images. Don't add API routes,
  server actions, middleware or anything that needs a running server—GitHub Pages can't run them.
- **Book Two is in "coming soon" mode.** In `src/content/books.ts` it has a `comingSoon` line and no `text`, so
  its page, the home page and the books index show only its title, cover and buy/notify button. To publish its
  blurb, introduction, excerpt and contents, add a `text: { ... }` block shaped like Books One and Three.
