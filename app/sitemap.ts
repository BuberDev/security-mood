import type { MetadataRoute } from "next";

import { locales } from "@/lib/i18n/config";
import { localizePathname } from "@/lib/i18n/path";
import { articles, getLandingPages, products } from "@/lib/site-data";
import { SITE_URL } from "@/lib/site";
import { getEditorialArticles } from "@/lib/editorial-articles";
import { shopCategories } from "@/lib/shop-categories";

function localizedEntry(
  pathname: string,
  lastModified: Date,
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"],
  priority: number
): MetadataRoute.Sitemap {
  const languages = {
    ...Object.fromEntries(
      locales.map((altLocale) => [altLocale, `${SITE_URL}${localizePathname(pathname, altLocale)}`])
    ),
    "x-default": `${SITE_URL}${localizePathname(pathname, "en")}`,
  };

  return locales.map((locale) => ({
    url: `${SITE_URL}${localizePathname(pathname, locale)}`,
    lastModified,
    changeFrequency,
    priority,
    alternates: { languages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    ...localizedEntry("/", now, "weekly", 1),
    ...localizedEntry("/blog", now, "daily", 0.9),
    ...localizedEntry("/favorites", now, "weekly", 0.8),
    ...localizedEntry("/shop", now, "weekly", 0.7),
    ...localizedEntry("/categories", now, "weekly", 0.84),
    ...localizedEntry("/landing", now, "weekly", 0.78),
    ...localizedEntry("/about", now, "monthly", 0.5),
  ];

  const articleRoutes = articles.flatMap((article) =>
    localizedEntry(`/blog/${article.slug}`, new Date(article.publishedAt), "monthly", 0.75)
  );

  const editorialArticleRoutes = getEditorialArticles().flatMap((article) =>
    localizedEntry(`/blog/${article.slug}`, new Date(article.updatedAt), "monthly", 0.82)
  );

  const productRoutes = products.flatMap((product) =>
    localizedEntry(`/favorites/${product.id}`, now, "weekly", 0.72)
  );

  const categoryRoutes = shopCategories.flatMap((category) =>
    localizedEntry(`/categories/${category.id}`, now, "weekly", 0.83)
  );

  const landingRoutes = getLandingPages().flatMap((page) =>
    localizedEntry(`/landing/${page.slug}`, new Date(page.publishedAt), "monthly", 0.76)
  );

  return [
    ...staticRoutes,
    ...editorialArticleRoutes,
    ...articleRoutes,
    ...productRoutes,
    ...categoryRoutes,
    ...landingRoutes,
  ];
}
