# Eden's Echo

The official website for **Eden's Echo**, the science fiction trilogy by **Edner Emmanuel**:

1. *The Division of Humanity*
2. *The Mechanical Apocalypse*
3. *The Awakening of the Ancient Enemy*

Built with Next.js (App Router, static export), TypeScript, Tailwind CSS and shadcn/ui. The site is plain HTML/CSS/JS
with no server, so it's hosted free on GitHub Pages at **<https://edensechosaga.com>**.

## What's on the site

| Page | Path |
| --- | --- |
| Trilogy home (hero, premise, the three books, the four lineages, newsletter) | `/` |
| All books + where to buy | `/books/` |
| One page per book: cover, back-cover copy, introduction, chapter-one excerpt, details, contents, buy panel | `/books/<slug>/` |
| Saga: cinematic trailer and the three coming seasons | `/saga/` |
| World & glossary (lineages, timeline, spoiler-aware searchable glossary) | `/world/` |
| Characters (official portraits of the five leads and the Book One supporting cast) | `/characters/` |
| About the author | `/author/` |
| Contact form + newsletter sign-up | `/contact/` |

It also includes a sitemap, robots.txt, canonical URLs, Open Graph/Twitter images for every page, and schema.org
`Book`/`BookSeries` data.

## Run it locally

Requirements: Node.js 20+ and pnpm (`corepack enable` installs pnpm).

```bash
pnpm install
pnpm dev          # http://localhost:4317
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
| Characters | `src/content/characters.ts`, `src/content/featured-characters.ts` |
| Character portraits and full-length images | `public/images/characters/` |
| Saga trailer and poster frame | `public/video/` |
| Colors and fonts | `src/app/globals.css`, `src/app/layout.tsx` |

### Setting purchase links

Manage purchase links in **`src/config/purchase.ts`**. Each book has separate `paperback`, `hardcover`,
`ebook` and `audiobook` entries. For example, Book One starts with these audiobook settings.

```ts
audiobook: offer({
  price: "$19.99",
  retailers: { spotify: "", barnesandnoble: "", kobo: "" },
}),
```

- Confirm each store has accepted the edition and open its public product page before adding the HTTPS link.
  Approval is manual. Leave unconfirmed stores blank. Only configured listings appear in the chooser.
- The first live link switches that format to **Order Now** on the next deployment. Other formats keep
  **Coming Soon** until their own links are ready. A **Notify me** form appears if sign-ups are enabled.
- To support another store, add its ID to `RetailerId` and its name to `retailerLabels` in the same file,
  then add its verified listing to the relevant format. Remove a link to hide that store again.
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

Where the site lives is controlled by one value, the **site URL**: `https://edensechosaga.com`. It's set as the
repo Actions variable `NEXT_PUBLIC_SITE_URL` (**Settings → Secrets and variables → Actions → Variables**), and
the same value is the fallback `DEFAULT_SITE_URL` in `src/config/deployment.ts` for local builds. Everything else
is derived from it:

- the Next.js `basePath` (the URL's path, empty on a domain root, e.g. `/edensecho` on a
  `github.io/edensecho/` project site), which prefixes every page link, script, stylesheet, font and image;
- canonical URLs, Open Graph/Twitter URLs, the sitemap, robots.txt and schema.org data;
- the footer of the Open Graph images (re-run `scripts/generate-assets.py` after changing the URL).

When adding a new image from `public/` to `next/image`, wrap its path in `asset("/…")` from
`@/config/deployment`. Plain string `src` values don't get the base path automatically. `next/link` hrefs do,
so write them as usual (`/books/`).

### Custom domain: edensechosaga.com

The domain is registered at Porkbun. `public/CNAME` contains `edensechosaga.com`, and the repo's
**Settings → Pages → Custom domain** is set to the same value.
`https://edensechojourney3.github.io/edensecho/` redirects there.

DNS records at Porkbun (delete Porkbun's default parking `ALIAS`/`CNAME` records first):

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

Also recommended: verify the domain under your GitHub profile **Settings → Pages → Add a domain**, and add the
`_github-pages-challenge-edensechojourney3` TXT record it shows. This stops anyone else from claiming the domain on
GitHub. Once GitHub has issued the certificate, **Enforce HTTPS** should stay ticked.

### Moving to a different domain

1. Set `NEXT_PUBLIC_SITE_URL` (and `DEFAULT_SITE_URL`) to the new URL, update `public/CNAME`, and re-run
   `scripts/generate-assets.py` for the Open Graph footer.
2. Point the new domain's DNS at GitHub with the records above, and change the Pages custom domain.
3. Push to `main` (or re-run the deploy workflow).

Change the site URL and the Pages domain together. If the base path doesn't match where the site is served,
styles and images won't load.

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
- **Books Two and Three are in "coming soon" mode.** In `src/content/books.ts` they have a `status` line and no
  `text`, so their pages, the home page and the books index show only title, subtitle, cover and buy/notify
  button. To publish a blurb, introduction, excerpt and contents, add a `text: { ... }` block shaped like Book One.
- **Book One** displays its planned January 5, 2027 release until the first purchase link goes live.
  Dates alone do not enable orders. Confirm each listing before adding it in `src/config/purchase.ts`.
