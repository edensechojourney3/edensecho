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
  /** Retailers listed in config whose link is still empty. */
  pending: string[];
}

/**
 * The single place that turns purchase config into buttons. A future Stripe
 * Checkout integration plugs in here: resolve `offer.direct.stripePriceId` to a
 * checkout session URL (that step needs a server or edge function, which
 * GitHub Pages cannot host) and return it as the `direct` option.
 */
function resolveDirect(offer: FormatOffer): PurchaseOption | null {
  if (offer.direct.url) {
    return { kind: "direct", label: "Buy direct from the author", url: offer.direct.url };
  }
  return null;
}

export function getFormats(slug: BookSlug): FormatAvailability[] {
  const config = purchaseConfig[slug];
  return (Object.keys(config) as FormatId[])
    .filter((id) => config[id].available)
    .map((id) => {
      const offer = config[id];
      const options: PurchaseOption[] = [];
      const pending: string[] = [];
      const direct = resolveDirect(offer);
      if (direct) options.push(direct);
      for (const [rid, url] of Object.entries(offer.retailers) as [RetailerId, string][]) {
        if (url) options.push({ kind: "retailer", id: rid, label: retailerLabels[rid], url });
        else pending.push(retailerLabels[rid]);
      }
      return { id, ...formatLabels[id], price: offer.price, isbn: offer.isbn, options, pending };
    });
}

export function isOnSale(slug: BookSlug): boolean {
  return getFormats(slug).some((f) => f.options.length > 0);
}
