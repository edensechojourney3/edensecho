import {
  formatLabels,
  purchaseConfig,
  retailerLabels,
  type BookSlug,
  type FormatId,
  type FormatOffer,
  type RetailerId,
} from "@/config/purchase";

export type PurchaseOption =
  | { kind: "retailer"; id: RetailerId; label: string; url: string }
  | { kind: "direct"; label: string; url: string };

export interface FormatAvailability {
  id: FormatId;
  label: string;
  detail: string;
  price: string;
  isbn: string;
  options: PurchaseOption[];
}

// Listing approval is manual. Ignore blank entries, invalid links and store homepages.
function listingUrl(value: string) {
  if (!value.trim()) return null;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password || url.pathname === "/") return null;
    return url.href;
  } catch {
    return null;
  }
}

/**
 * The single place that turns purchase config into buttons. A future Stripe
 * Checkout integration plugs in here: resolve `offer.direct.stripePriceId` to a
 * checkout session URL (that step needs a server or edge function, which
 * GitHub Pages cannot host) and return it as the `direct` option.
 */
function resolveDirect(offer: FormatOffer): PurchaseOption | null {
  const url = listingUrl(offer.direct.url);
  if (url) return { kind: "direct", label: "Buy direct from the author", url };
  return null;
}

export function getFormats(slug: BookSlug): FormatAvailability[] {
  const config = purchaseConfig[slug];
  return (Object.keys(config) as FormatId[])
    .filter((id) => config[id].available)
    .map((id) => {
      const offer = config[id];
      const options: PurchaseOption[] = [];
      const direct = resolveDirect(offer);
      if (direct) options.push(direct);
      for (const [rid, value] of Object.entries(offer.retailers) as [RetailerId, string][]) {
        const url = listingUrl(value);
        if (!url) continue;
        const label = rid === "spotify" ? "Listen on Spotify" : `Buy on ${retailerLabels[rid]}`;
        options.push({ kind: "retailer", id: rid, label, url });
      }
      return { id, ...formatLabels[id], price: offer.price, isbn: offer.isbn, options };
    });
}

export function isOnSale(slug: BookSlug): boolean {
  return getFormats(slug).some((f) => f.options.length > 0);
}
