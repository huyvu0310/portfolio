/**
 * Canonical site origin for metadata, sitemap, and robots.
 * Resolution order: explicit NEXT_PUBLIC_SITE_URL → Vercel production URL
 * (auto-provided on Vercel deploys) → localhost for development builds.
 * Trailing slash is stripped so consumers can safely append paths.
 */
const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const siteUrl = rawSiteUrl.replace(/\/$/, "");
