/**
 * Where to buy each book. This is the only file you need to edit when a
 * retailer listing or direct-sale link goes live.
 *
 * - Only add a verified HTTPS listing for this specific book and format.
 * - Empty links stay hidden. The first listing enables Order Now for that format.
 * - `direct` is for selling from the site yourself. A Stripe Payment Link
 *   (https://buy.stripe.com/...) works as-is on a static site; paste it into `url`.
 *   `stripePriceId` is reserved for a future embedded Stripe Checkout and is
 *   ignored until that integration exists (see src/lib/checkout.ts).
 * - `price` is display-only (e.g. "$18.99"). Leave empty to hide it.
 * - Set `available: false` on a format you do not plan to offer yet.
 */

export type BookSlug =
  | "the-division-of-humanity"
  | "the-mechanical-apocalypse"
  | "the-awakening-of-the-ancient-enemy";

export type FormatId = "paperback" | "hardcover" | "ebook" | "audiobook";

export type RetailerId = "ingramspark" | "amazon" | "barnesandnoble" | "bookshop" | "spotify" | "kobo";

export interface DirectSale {
  url: string;
  stripePriceId: string;
}

export interface FormatOffer {
  available: boolean;
  isbn: string;
  price: string;
  retailers: Partial<Record<RetailerId, string>>;
  direct: DirectSale;
}

export const formatLabels: Record<FormatId, { label: string; detail: string }> = {
  paperback: { label: "Paperback", detail: "6 × 9 in trade paperback" },
  hardcover: { label: "Hardcover", detail: "6 × 9 in hardcover with dust jacket" },
  ebook: { label: "eBook", detail: "Digital edition for e-readers" },
  audiobook: { label: "Audiobook", detail: "Digital audio edition" },
};

export const retailerLabels: Record<RetailerId, string> = {
  ingramspark: "IngramSpark Shop",
  amazon: "Amazon",
  barnesandnoble: "Barnes & Noble",
  bookshop: "Bookshop.org",
  spotify: "Spotify",
  kobo: "Kobo",
};

const emptyDirect: DirectSale = { url: "", stripePriceId: "" };

function offer(overrides: Partial<FormatOffer> = {}): FormatOffer {
  return {
    available: true,
    isbn: "",
    price: "",
    retailers: { ingramspark: "", amazon: "", barnesandnoble: "" },
    direct: { ...emptyDirect },
    ...overrides,
  };
}

export const purchaseConfig: Record<BookSlug, Record<FormatId, FormatOffer>> = {
  "the-division-of-humanity": {
    paperback: offer({ price: "$16.99" }),
    hardcover: offer({ price: "$34.99" }),
    ebook: offer({ price: "$9.99", retailers: { amazon: "", barnesandnoble: "" } }),
    audiobook: offer({
      price: "$19.99",
      retailers: { spotify: "", barnesandnoble: "", kobo: "" },
    }),
  },
  "the-mechanical-apocalypse": {
    paperback: offer(),
    hardcover: offer(),
    ebook: offer({ retailers: { amazon: "", barnesandnoble: "" } }),
    audiobook: offer({ retailers: {} }),
  },
  "the-awakening-of-the-ancient-enemy": {
    paperback: offer(),
    hardcover: offer(),
    ebook: offer({ retailers: { amazon: "", barnesandnoble: "" } }),
    audiobook: offer({ retailers: {} }),
  },
};
