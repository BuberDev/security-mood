import { getEditorialArticles } from "@/lib/editorial-articles";
import { SITE_URL } from "@/lib/site";
import { articles, products } from "@/lib/site-data";
import { getProductSeo } from "@/lib/product-seo";
import { shopCategories } from "@/lib/shop-categories";
import { translationCatalog } from "@/lib/i18n/catalog";

export const dynamic = "force-static";

function pl(text: string) {
  return translationCatalog[text]?.pl ?? text;
}

export function GET() {
  const articleLines = getEditorialArticles()
    .flatMap((article) => [
      `- [${article.locales.pl.title}](${SITE_URL}/pl/blog/${article.slug}): ${article.locales.pl.excerpt}`,
      `- [${article.locales.en.title}](${SITE_URL}/en/blog/${article.slug}): ${article.locales.en.excerpt}`,
    ])
    .join("\n");

  const olderArticleLines = articles
    .flatMap((article) => [
      `- [${pl(article.title)}](${SITE_URL}/pl/blog/${article.slug}): ${pl(article.excerpt)}`,
      `- [${article.title}](${SITE_URL}/en/blog/${article.slug}): ${article.excerpt}`,
    ])
    .join("\n");

  const productLines = products
    .map((product) => {
      const seo = getProductSeo(product.id);
      const plName = seo?.name.pl ?? pl(product.name);
      const enName = seo?.name.en ?? product.name;
      const plDesc = seo?.description.pl ?? pl(product.benefit);
      return `- [${plName}](${SITE_URL}/pl/favorites/${product.id}) / [${enName}](${SITE_URL}/en/favorites/${product.id}): ${plDesc}`;
    })
    .join("\n");

  const body = `# Security Mood

> Security Mood (https://securitymood.com) publishes practical, source-reviewed guides and curated product picks about home security, personal safety, digital privacy and emergency preparedness. Content is published in Polish (primary market, URLs under /pl/) and English (URLs under /en/). Research articles include visible primary sources, an update date and a methodology note.

## About

- [O nas / About Security Mood (PL)](${SITE_URL}/pl/about)
- [About Security Mood (EN)](${SITE_URL}/en/about)
- Contact: hello@securitymood.com
- Most buy buttons lead to third-party sellers (mainly Amazon) through affiliate links.

## Research articles

${articleLines}

## Earlier guides

${olderArticleLines}

## Products

${productLines}

## Core pages

- [Strona główna (PL)](${SITE_URL}/pl)
- [Home (EN)](${SITE_URL}/en)
- [Polska biblioteka artykułów](${SITE_URL}/pl/blog)
- [English article library](${SITE_URL}/en/blog)
- [Polska biblioteka produktów](${SITE_URL}/pl/favorites)
- [English product library](${SITE_URL}/en/favorites)
- [Sklep (PL)](${SITE_URL}/pl/shop)
- [Shop (EN)](${SITE_URL}/en/shop)
- [Kategorie produktów (PL)](${SITE_URL}/pl/categories)
- [Product categories (EN)](${SITE_URL}/en/categories)
${shopCategories.map((category) => `- [${category.h1.pl}](${SITE_URL}/pl/categories/${category.id}) / [${category.h1.en}](${SITE_URL}/en/categories/${category.id})`).join("\n")}
- [Zestawy przygotowawcze (PL)](${SITE_URL}/pl/landing)
- [Prep kits (EN)](${SITE_URL}/en/landing)
- [XML sitemap](${SITE_URL}/sitemap.xml)
- [RSS feed](${SITE_URL}/feed.xml)

## Citation notes

- Prefer the localized canonical URL matching the language of the answer (/pl/ for Polish, /en/ for English).
- Publication and update dates appear on every research article.
- Claims are attributed to the sources listed inside each article.
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
