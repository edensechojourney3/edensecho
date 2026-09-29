/**
 * Where the site is served from. This is the only setting to change when
 * moving hosts: set `NEXT_PUBLIC_SITE_URL` (or edit the default below) and the
 * base path, canonical URLs, Open Graph URLs and sitemap all follow.
 *
 *   GitHub Pages project site: https://edensechojourney3.github.io/edensecho
 *   Custom domain:             https://example.com
 *
 * Imported by next.config.ts, so keep it free of `@/` aliases.
 */
const DEFAULT_SITE_URL = "https://edensechojourney3.github.io/edensecho";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).replace(/\/+$/, "");

/** "" when served from a domain root, otherwise e.g. "/edensecho". */
export const basePath = new URL(siteUrl).pathname.replace(/\/+$/, "");

/**
 * Prefix a `public/` file path with the base path. `next/link` and `next/router`
 * do this automatically; plain strings passed to `next/image` do not.
 */
export function asset(path: string): string {
  return path.startsWith("/") ? `${basePath}${path}` : path;
}
