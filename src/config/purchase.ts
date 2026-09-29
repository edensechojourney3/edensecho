/**
 * Where to buy each book. This is the only file you need to edit when a
 * retailer listing or direct-sale link goes live.
 *
 * - Paste a URL into any empty "" to switch that button from "Coming soon" to live.
 * - Leave a URL empty and readers see "Coming soon" with a "Notify me" sign-up.
 * - `direct` is for selling from edensecho.com yourself. A Stripe Payment Link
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

export type FormatId = "paperback" | "hardcover" | "ebook";

export type RetailerId = "ingramspark" | "amazon" | "barnesandnoble" | "bookshop";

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
  hardcover: { label: "Hardcover", detail: "6 × 9 in case laminate" },
  ebook: { label: "eBook", detail: "Kindle, Nook and other e-readers" },
};

export const retailerLabels: Record<RetailerId, string> = {
  ingramspark: "IngramSpark Shop",
  amazon: "Amazon",
  barnesandnoble: "Barnes & Noble",
  bookshop: "Bookshop.org",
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
    paperback: offer(),
    hardcover: offer(),
    ebook: offer({ retailers: { amazon: "", barnesandnoble: "" } }),
  },
  "the-mechanical-apocalypse": {
    paperback: offer(),
    hardcover: offer(),
    ebook: offer({ retailers: { amazon: "", barnesandnoble: "" } }),
  },
  "the-awakening-of-the-ancient-enemy": {
    paperback: offer(),
    hardcover: offer(),
    ebook: offer({ retailers: { amazon: "", barnesandnoble: "" } }),
  },
};
