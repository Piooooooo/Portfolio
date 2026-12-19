/**
 * Single source of truth for the site's absolute URL.
 *
 * Resolution order:
 *  1. NEXT_PUBLIC_SITE_URL      - set this once you attach a custom domain.
 *  2. VERCEL_PROJECT_PRODUCTION_URL - injected by Vercel, always the production
 *     domain (even when the code is running in a preview deployment), so preview
 *     builds never advertise their own throwaway URLs in canonical/OG tags.
 *  3. localhost                 - local development only.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const siteName = "Affif Chowdhury Portfolio";
