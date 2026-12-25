import type { Metadata } from "next";

import type { Locale } from "@/lib/i18n/config";
import { getLocalizedAlternates, localizePathname } from "@/lib/i18n/path";

export const BRAND_SUFFIX = " | Security Mood";

type PageMetadataInput = {
  locale: Locale;
  /** Path without locale prefix, e.g. "/favorites/faraday-bag". */
  path: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  keywords?: string[];
  noIndex?: boolean;
};

/** Appends the brand only when the result stays within a sensible SERP length. */
export function withBrand(title: string) {
  if (title.includes("Security Mood")) return title;
  const full = title + BRAND_SUFFIX;
  return full.length <= 65 ? full : title;
}

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  image = "/social_media_banner.png",
  imageAlt,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  keywords,
  noIndex,
}: PageMetadataInput): Metadata {
  const localizedPath = localizePathname(path, locale);
  const fullTitle = withBrand(title);

  return {
    title: { absolute: fullTitle },
    description,
    alternates: getLocalizedAlternates(path, locale),
    ...(keywords ? { keywords } : {}),
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title: fullTitle,
      description,
      url: localizedPath,
      siteName: "Security Mood",
      locale: locale === "pl" ? "pl_PL" : "en_US",
      alternateLocale: locale === "pl" ? ["en_US"] : ["pl_PL"],
      type,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      ...(authors ? { authors } : {}),
      images: [{ url: image, width: 1200, height: 630, alt: imageAlt ?? title }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}
