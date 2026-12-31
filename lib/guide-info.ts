import { getEditorialArticle } from "@/lib/editorial-articles";
import type { Locale } from "@/lib/i18n/config";
import { translateText } from "@/lib/i18n/messages";
import { articles, getCanonicalLandingPage } from "@/lib/site-data";

export function getGuideInfo(slug: string, locale: Locale): { href: string; title: string } | null {
  const editorial = getEditorialArticle(slug);
  if (editorial) return { href: `/blog/${slug}`, title: editorial.locales[locale].title };

  const article = articles.find((item) => item.slug === slug);
  if (article) return { href: `/blog/${slug}`, title: translateText(locale, article.title) };

  const landing = getCanonicalLandingPage(slug);
  if (landing) return { href: `/landing/${landing.slug}`, title: translateText(locale, landing.title) };

  return null;
}
