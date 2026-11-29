/**
 * Convert arbitrary text into a URL-safe slug (lowercase, ascii, dash-separated).
 * Used for blog post slugs; non-ascii characters are dropped so slugs stay stable
 * across the site and never break routing.
 */
export function slugify(input: string): string {
  return input
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .toLowerCase()
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
