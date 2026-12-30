import { absoluteUrl } from "./site";
import type { Locale } from "@/lib/i18n/config";
import { localizePathname } from "@/lib/i18n/path";

export function toAbsoluteUrl(path: string) {
  return absoluteUrl(path);
}

export function toJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export const breadcrumbLabels = {
  home: { pl: "Strona główna", en: "Home" },
  blog: { pl: "Poradniki", en: "Guides" },
  favorites: { pl: "Produkty", en: "Products" },
  shop: { pl: "Sklep", en: "Shop" },
  categories: { pl: "Kategorie", en: "Categories" },
  landing: { pl: "Zestawy przygotowawcze", en: "Prep kits" },
  about: { pl: "O nas", en: "About" },
} as const;

/** Breadcrumb URLs are localized so they point at the final, indexable URL of that language. */
export function generateBreadcrumbsJsonLd(
  items: { name: string; item: string }[],
  locale: Locale = "en"
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: toAbsoluteUrl(localizePathname(item.item, locale)),
    })),
  };
}

export function localizedAbsoluteUrl(path: string, locale: Locale) {
  return toAbsoluteUrl(localizePathname(path, locale));
}

export function generateFaqJsonLd(
  faqs: { question: string; answer: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function generateOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": toAbsoluteUrl("/#organization"),
    name: "Security Mood",
    url: toAbsoluteUrl("/en"),
    logo: {
      "@type": "ImageObject",
      url: toAbsoluteUrl("/security_mood_logo.png"),
      width: 600,
      height: 600,
    },
    description:
      "Security Mood publishes practical guides and curated product picks for home security, personal safety, digital privacy and emergency preparedness, in Polish and English.",
    knowsLanguage: ["pl", "en"],
    sameAs: [
      "https://pinterest.com/securitymood",
      "https://instagram.com/securitymood",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: "hello@securitymood.com",
      availableLanguage: ["en", "pl"],
    },
  };
}

export function generateReviewJsonLd(product: {
  name: string;
  ratingValue: number;
  reviewCount: number;
  author?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Review",
    itemReviewed: {
      "@type": "Product",
      name: product.name,
    },
    reviewRating: {
      "@type": "Rating",
      ratingValue: product.ratingValue,
      bestRating: 5,
    },
    author: {
      "@type": "Person",
      name: product.author || "Security Protocol Specialist",
    },
  };
}
