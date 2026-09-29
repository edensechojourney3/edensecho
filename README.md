# Eden's Echo — edensecho.com

The official website for **Eden's Echo**, the mythic science fiction trilogy by **Edner Emmanuel**:

1. *The Division of Humanity*
2. *The Mechanical Apocalypse*
3. *The Awakening of the Ancient Enemy*

Built with Next.js (App Router, static export), TypeScript, Tailwind CSS and shadcn/ui. The site is plain HTML/CSS/JS
with no server, so it's hosted free on GitHub Pages at `https://edensecho.com`.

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
pnpm dev          # http://localhost:4317
pnpm build        # static site written to ./out
npx serve out     # preview the production build
```

## Where to edit things

| What | File |
| --- | --- |
| **Buy links, prices, ISBNs, formats** | `src/config/purchase.ts` |
| Contact email, form endpoints, social links | `src/config/site.ts` |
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
| `NEXT_PUBLIC_CONTACT_EMAIL` | `hello@edensecho.com` |

Fallbacks when an endpoint is empty: if a contact email is set, the form opens the reader's email app with the
message pre-filled (mailto). If neither is set, the form shows a "coming soon" state. **Right now nothing is set,
so both forms show "coming soon."**

## Deploy: GitHub Pages + edensecho.com

The workflow in `.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages on every push to
`main`. `public/CNAME` already contains `edensecho.com`.

> **The domain `edensecho.com` still needs to be purchased** (any registrar: Cloudflare, Namecheap, Porkbun,
> Google/Squarespace Domains…). Do that first.

1. **Create the repository** `edensechojourney3/edensecho` on GitHub and push this code to its `main` branch:

   ```bash
   git remote add github https://github.com/edensechojourney3/edensecho.git
   git push -u github main
   ```

2. **Turn on Pages.** In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
   The "Deploy to GitHub Pages" workflow runs on the next push (or run it from the **Actions** tab). Until DNS is
   set up the site is served at `https://edensechojourney3.github.io/edensecho/` — styles and links will look broken
   there because the site is built for the root of `edensecho.com`. That's expected; it resolves once the domain is
   connected.

3. **Verify the domain (recommended).** GitHub → your profile **Settings → Pages → Add a domain** →
   `edensecho.com`. Add the TXT record GitHub shows you at your registrar. This prevents anyone else from
   claiming the domain on GitHub.

4. **Add DNS records at your registrar:**

   | Type | Host / Name | Value |
   | --- | --- | --- |
   | A | `@` | `185.199.108.153` |
   | A | `@` | `185.199.109.153` |
   | A | `@` | `185.199.110.153` |
   | A | `@` | `185.199.111.153` |
   | CNAME | `www` | `edensechojourney3.github.io` |

   Optional IPv6 (AAAA on `@`): `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`,
   `2606:50c0:8003::153`. If you use Cloudflare, set these records to **DNS only** (grey cloud).

5. **Set the custom domain.** Repo **Settings → Pages → Custom domain** → `edensecho.com` → Save. GitHub runs a
   DNS check; propagation can take from minutes to a day. `www.edensecho.com` automatically redirects to the apex.

6. **Enforce HTTPS.** Once the certificate is issued (the checkbox becomes clickable), tick **Enforce HTTPS**.

After that, every push to `main` redeploys `https://edensecho.com`.

## Regenerating images

Cover crops, the tree emblem, favicons and Open Graph images are generated from the full-wrap cover files:

```bash
pip install pillow
# Cinzel.ttf and Cormorant.ttf from Google Fonts in <font-dir>
python3 scripts/generate-assets.py <folder-with-cover-book-1/2/3.png> <font-dir>
```

## Notes

- `next.config.ts` uses `output: "export"`, `trailingSlash: true` and unoptimized images. Don't add API routes,
  server actions, middleware or anything that needs a running server—GitHub Pages can't run them.
- **Book Two is in "coming soon" mode.** In `src/content/books.ts` it has a `comingSoon` line and no `text`, so
  its page, the home page and the books index show only its title, cover and buy/notify button. To publish its
  blurb, introduction, excerpt and contents, add a `text: { ... }` block shaped like Books One and Three.
