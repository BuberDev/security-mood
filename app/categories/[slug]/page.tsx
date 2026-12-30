import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Container } from "@/components/container";
import { Heading } from "@/components/heading";
import { LocalizedLink } from "@/components/localized-link";
import { ProductCard } from "@/components/product-card";
import { Section } from "@/components/section";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getRequestLocale } from "@/lib/i18n/request";
import { translateText } from "@/lib/i18n/messages";
import { getEditorialArticle } from "@/lib/editorial-articles";
import {
  breadcrumbLabels,
  generateBreadcrumbsJsonLd,
  generateFaqJsonLd,
  localizedAbsoluteUrl,
  toJsonLd,
} from "@/lib/seo";
import {
  getShopCategoryById,
  getShopCategoryProducts,
  shopCategories,
} from "@/lib/shop-categories";
import { articles } from "@/lib/site-data";
import { getProductSeo } from "@/lib/product-seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return shopCategories.map((category) => ({ slug: category.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getShopCategoryById(slug);
  const locale = await getRequestLocale();

  if (!category) {
    return { title: "Category Not Found", robots: { index: false, follow: true } };
  }

  return buildPageMetadata({
    locale,
    path: `/categories/${category.id}`,
    title: category.title[locale],
    description: category.description[locale],
  });
}

function guideTitle(slug: string, locale: "pl" | "en") {
  const editorial = getEditorialArticle(slug);
  if (editorial) return { href: `/blog/${slug}`, title: editorial.locales[locale].title };
  const article = articles.find((item) => item.slug === slug);
  if (article) return { href: `/blog/${slug}`, title: translateText(locale, article.title) };
  return null;
}

export default async function ShopCategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = getShopCategoryById(slug);
  if (!category) notFound();

  const locale = await getRequestLocale();
  const products = getShopCategoryProducts(category);
  const faqs = category.faq.map((item) => ({ question: item.q[locale], answer: item.a[locale] }));
  const guides = category.relatedArticleSlugs
    .map((articleSlug) => guideTitle(articleSlug, locale))
    .filter((item): item is { href: string; title: string } => Boolean(item));

  const breadcrumbsJsonLd = generateBreadcrumbsJsonLd(
    [
      { name: breadcrumbLabels.home[locale], item: "/" },
      { name: breadcrumbLabels.categories[locale], item: "/categories" },
      { name: category.h1[locale], item: `/categories/${category.id}` },
    ],
    locale
  );

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: category.h1[locale],
    description: category.description[locale],
    url: localizedAbsoluteUrl(`/categories/${category.id}`, locale),
    inLanguage: locale,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: products.map((product, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: localizedAbsoluteUrl(`/favorites/${product.id}`, locale),
        name: getProductSeo(product.id)?.name[locale] ?? product.name,
      })),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbsJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(collectionJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(generateFaqJsonLd(faqs)) }} />

      <Section className="border-b border-white/10 pb-12 pt-16 md:pt-20">
        <Container>
          <p className="text-xs uppercase tracking-[0.2em] text-accent-gold">
            <LocalizedLink href="/categories" className="hover:text-text-primary">
              {locale === "pl" ? "Kategorie" : "Categories"}
            </LocalizedLink>
          </p>
          <Heading as="h1" className="mt-4" title={category.h1[locale]} description={category.description[locale]} />
          <div className="mt-8 max-w-3xl space-y-4 text-base leading-relaxed text-text-secondary">
            {category.intro.map((paragraph) => (
              <p key={paragraph.en}>{paragraph[locale]}</p>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <h2 className="font-heading text-3xl text-text-primary">
            {locale === "pl" ? "Produkty w tej kategorii" : "Products in this category"}
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                compact
                detailsHref={`/favorites/${product.id}`}
              />
            ))}
          </div>
        </Container>
      </Section>

      <Section className="border-t border-white/10">
        <Container>
          <h2 className="font-heading text-3xl text-text-primary">
            {locale === "pl" ? "Najczęstsze pytania" : "Frequently asked questions"}
          </h2>
          <dl className="mt-6 max-w-3xl space-y-5">
            {faqs.map((item) => (
              <div key={item.question}>
                <dt className="font-semibold text-text-primary">{item.question}</dt>
                <dd className="mt-2 text-base leading-relaxed text-text-secondary">{item.answer}</dd>
              </div>
            ))}
          </dl>

          {guides.length > 0 ? (
            <div className="mt-12">
              <h2 className="font-heading text-2xl text-text-primary">
                {locale === "pl" ? "Poradniki na ten temat" : "Related guides"}
              </h2>
              <ul className="mt-4 space-y-2">
                {guides.map((guide) => (
                  <li key={guide.href}>
                    <LocalizedLink href={guide.href} className="text-sm text-accent-gold hover:text-text-primary">
                      {guide.title}
                    </LocalizedLink>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <p className="mt-10 text-sm text-text-secondary">
            <LocalizedLink href="/favorites" className="text-accent-gold hover:text-text-primary">
              {locale === "pl" ? "Wszystkie produkty" : "All products"}
            </LocalizedLink>
            {" · "}
            <LocalizedLink href="/shop" className="text-accent-gold hover:text-text-primary">
              {locale === "pl" ? "Sklep" : "Shop"}
            </LocalizedLink>
          </p>
        </Container>
      </Section>
    </>
  );
}
