import type { Metadata } from "next";
import { site } from "@/config/site";

/**
 * Per-page metadata. Canonical and absolute Open Graph URLs are emitted only when the production
 * domain is configured (NEXT_PUBLIC_SITE_URL); without it they are omitted rather than guessed.
 */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  const fullTitle = path === "/" ? `RANControl | ${site.messaging.tagline}` : `${title} | RANControl`;
  const withDomain = site.url !== null;
  return {
    title: fullTitle,
    description,
    ...(withDomain ? { alternates: { canonical: path } } : {}),
    openGraph: {
      type: "website",
      siteName: "RANControl",
      title: fullTitle,
      description,
      locale: "en_IE",
      ...(withDomain
        ? {
            url: path,
            images: [{ url: "/brand/og-image.png", width: 1200, height: 630, alt: `RANControl: ${site.messaging.tagline}` }],
          }
        : {}),
    },
    twitter: {
      card: withDomain ? "summary_large_image" : "summary",
      title: fullTitle,
      description,
      ...(withDomain ? { images: ["/brand/og-image.png"] } : {}),
    },
  };
}
