import { ArrowRight, BookOpen } from "lucide-react";

import { Container } from "@/components/container";
import { LocalizedLink } from "@/components/localized-link";
import { Section } from "@/components/section";
import { getEditorialArticle } from "@/lib/editorial-articles";
import type { Locale } from "@/lib/i18n/config";
import type { ProductSeoEntry } from "@/lib/product-seo";
import { articles, getCategoryById, landingPages, products, type CategoryId } from "@/lib/site-data";
import { getProductSeo } from "@/lib/product-seo";
import { getShopCategoriesForProduct } from "@/lib/shop-categories";
import { translateText } from "@/lib/i18n/messages";

type Props = {
  productId: string;
  seo: ProductSeoEntry;
  locale: Locale;
  categoryId: CategoryId;
};

function guideInfo(slug: string, locale: Locale): { href: string; title: string } | null {
  const editorial = getEditorialArticle(slug);
  if (editorial) return { href: `/blog/${slug}`, title: editorial.locales[locale].title };
  const article = articles.find((item) => item.slug === slug);
  if (article) return { href: `/blog/${slug}`, title: translateText(locale, article.title) };
  const landing = landingPages.find((item) => item.slug === slug);
  if (landing) return { href: `/landing/${slug}`, title: translateText(locale, landing.title) };
  return null;
}

/** Product-specific, localized explanation: how to use, limitations, related guides and category links. */
export function ProductDetailsSection({ productId, seo, locale, categoryId }: Props) {
  const pl = locale === "pl";
  const guides = seo.guides.map((slug) => guideInfo(slug, locale)).filter((g): g is { href: string; title: string } => Boolean(g));
  const category = getCategoryById(categoryId);
  const siblings = products
    .filter((p) => p.categoryId === categoryId && p.id !== productId)
    .slice(0, 6)
    .map((p) => ({ id: p.id, name: getProductSeo(p.id)?.name[locale] ?? translateText(locale, p.name) }));

  return (
    <Section className="border-b border-white/10">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.2em] text-accent-gold">{pl ? "O produkcie" : "About this product"}</p>
            <h2 className="mt-3 font-heading text-3xl leading-tight sm:text-4xl">
              {pl ? `${seo.name.pl}: jak używać i na co uważać` : `${seo.name.en}: how to use it and what to know`}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-text-secondary">{seo.summary[locale]}</p>

            <h3 className="mt-8 font-heading text-2xl">{pl ? "Jak używać" : "How to use it"}</h3>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-base leading-relaxed text-text-secondary">
              {seo.howToUse.map((step) => (
                <li key={step.en}>{step[locale]}</li>
              ))}
            </ol>

            <h3 className="mt-8 font-heading text-2xl">{pl ? "Ograniczenia" : "Limitations"}</h3>
            <p className="mt-3 text-base leading-relaxed text-text-secondary">{seo.limitations[locale]}</p>
          </div>

          <aside className="space-y-5">
            {guides.length > 0 ? (
              <div className="rounded-3xl border border-white/12 bg-white/[0.02] p-6">
                <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-accent-gold">
                  <BookOpen className="size-4" aria-hidden="true" />
                  {pl ? "Poradniki na ten temat" : "Related guides"}
                </p>
                <ul className="mt-4 space-y-3">
                  {guides.map((guide) => (
                    <li key={guide.href}>
                      <LocalizedLink href={guide.href} className="group flex items-start gap-2 text-sm text-text-secondary hover:text-text-primary">
                        <ArrowRight className="mt-0.5 size-4 shrink-0 text-accent-gold" aria-hidden="true" />
                        <span>{guide.title}</span>
                      </LocalizedLink>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="rounded-3xl border border-white/12 bg-white/[0.02] p-6">
              <p className="text-xs uppercase tracking-[0.18em] text-accent-gold">
                {pl ? "Więcej z kategorii" : "More in this category"}
                {category ? `: ${translateText(locale, category.name)}` : ""}
              </p>
              <ul className="mt-4 space-y-2">
                {siblings.map((item) => (
                  <li key={item.id}>
                    <LocalizedLink href={`/favorites/${item.id}`} className="text-sm text-text-secondary hover:text-text-primary">
                      {item.name}
                    </LocalizedLink>
                  </li>
                ))}
              </ul>
              <LocalizedLink href="/favorites" className="mt-4 inline-flex text-sm font-semibold text-accent-gold hover:text-text-primary">
                {pl ? "Wszystkie produkty →" : "All products →"}
              </LocalizedLink>
              {getShopCategoriesForProduct(productId).map((shopCategory) => (
                <LocalizedLink
                  key={shopCategory.id}
                  href={`/categories/${shopCategory.id}`}
                  className="mt-2 block text-sm text-accent-gold hover:text-text-primary"
                >
                  {shopCategory.h1[locale]} →
                </LocalizedLink>
              ))}
            </div>
          </aside>
        </div>
      </Container>
    </Section>
  );
}
