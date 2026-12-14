import type { Metadata } from "next";
import {
  COMPANY_DESCRIPTION,
  COMPANY_NAME,
  COMPANY_TAGLINE,
  COMPANY_URL,
} from "./brand";

/** Canonical site URL, shared by metadata, sitemap, robots, and structured data. */
export const SITE_URL = COMPANY_URL;
export const SITE_NAME = COMPANY_NAME;
export const DEFAULT_TITLE = `${COMPANY_NAME} — ${COMPANY_TAGLINE}`;
export const DEFAULT_DESCRIPTION = COMPANY_DESCRIPTION;

/** Branded 1200x630 social card used for Open Graph and Twitter. */
export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: `${COMPANY_NAME} — ${COMPANY_TAGLINE}`,
  type: "image/png",
} as const;

/** Google Search Console HTML-tag verification token (set in Vercel). */
export const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() || undefined;

/** Absolute URL helper for structured data and sitemaps. */
export function absoluteUrl(path = "/") {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

interface PageMetadataOptions {
  /** Page title without the site suffix — the root template appends `| AfriMind`. */
  title?: string;
  description?: string;
  /** Root-relative path, used for the canonical URL and Open Graph URL. */
  path?: string;
  type?: "website" | "article";
  keywords?: string[];
  noIndex?: boolean;
  publishedTime?: string;
  authors?: string[];
}

/**
 * Builds consistent per-page metadata: canonical URL, Open Graph, and Twitter
 * cards that always point at the live production domain.
 */
export function pageMetadata({
  title,
  description,
  path = "/",
  type = "website",
  keywords,
  noIndex = false,
  publishedTime,
  authors,
}: PageMetadataOptions = {}): Metadata {
  const resolvedTitle = title ?? `${COMPANY_NAME} — ${COMPANY_TAGLINE}`;
  const resolvedDescription = description ?? DEFAULT_DESCRIPTION;

  return {
    title,
    description: resolvedDescription,
    keywords,
    alternates: { canonical: path },
    robots: noIndex
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      title: resolvedTitle,
      description: resolvedDescription,
      url: path,
      siteName: SITE_NAME,
      locale: "en_US",
      type,
      images: [OG_IMAGE],
      ...(type === "article"
        ? { publishedTime, authors }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      site: "@AfriMindAI",
      creator: "@AfriMindAI",
      title: resolvedTitle,
      description: resolvedDescription,
      images: [OG_IMAGE],
    },
  };
}

export const SITE_KEYWORDS = [
  "AI agency Africa",
  "AI consulting Liberia",
  "artificial intelligence Monrovia",
  "chatbot development West Africa",
  "AI solutions NGO Africa",
  "machine learning consulting Africa",
  "AfriMind Tech AI Consulting",
  "AI agency Monrovia",
  "government AI Africa",
  "healthcare AI Liberia",
  "AI training Africa",
  "CareerScope",
  "Novixa AI",
  "Market Junction",
];
