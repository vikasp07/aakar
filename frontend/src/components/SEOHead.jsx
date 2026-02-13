import { Helmet } from "react-helmet-async";

/**
 * SEOHead — Centralized <head> management
 * ═══════════════════════════════════════════
 *
 * Provides per-page control over:
 * • Title (with site suffix)
 * • Meta description
 * • Open Graph / Twitter Card tags
 * • Canonical URL
 *
 * Usage:
 *   <SEOHead
 *     title="Aakar Heights — Premium 3 BHK in Pune"
 *     description="Luxury living at Baner, Pune..."
 *     image="/og/aakar-heights.jpg"
 *     url="/project/aakar-heights"
 *   />
 */

const SITE_NAME = "Aakar Group";
const BASE_URL = "https://aakargroup.in"; // replace with actual domain

export default function SEOHead({
  title = "Luxury Real Estate in Pune",
  description = "Aakar Group — Landmark residential and commercial developments across Pune. Discover premium properties designed for modern living.",
  image = "/og-default.jpg",
  url = "/",
  type = "website",
}) {
  const fullTitle = `${title} | ${SITE_NAME}`;
  const canonicalUrl = `${BASE_URL}${url}`;
  const ogImage = image.startsWith("http") ? image : `${BASE_URL}${image}`;

  return (
    <Helmet>
      {/* Primary */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content={SITE_NAME} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Theme color — cream palette */}
      <meta name="theme-color" content="#F5F2ED" />
    </Helmet>
  );
}
