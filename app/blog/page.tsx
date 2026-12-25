import type { Metadata } from "next";

import { ArticleCard } from "@/components/article-card";
import { Container } from "@/components/container";
import { CTAButton } from "@/components/cta-button";
import { Heading } from "@/components/heading";
import { InlineCtaPanel } from "@/components/inline-cta-panel";
import { LocalizedLink } from "@/components/localized-link";
import { T } from "@/components/translated-text";
import { TopPicksSection } from "@/components/sections/top-picks-section";
import { Section } from "@/components/section";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ProductCard } from "@/components/product-card";
import { getEditorialArticleCards } from "@/lib/editorial-articles";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getRequestLocale } from "@/lib/i18n/request";
import { translateText } from "@/lib/i18n/messages";
import { breadcrumbLabels, generateBreadcrumbsJsonLd, localizedAbsoluteUrl, toAbsoluteUrl, toJsonLd } from "@/lib/seo";
import {
  articles,
  categories,
  getCategoryById,
  getTopPicksByCategory,
  isCategoryId,
  sortArticlesByPriority,
  siteMeta,
} from "@/lib/site-data";
import { cn } from "@/lib/utils";

export async function generateMetadata({ searchParams }: BlogPageProps): Promise<Metadata> {
  const [locale, filters] = await Promise.all([getRequestLocale(), searchParams]);
  const hasCategoryFilter = Boolean(getSelectedCategory(filters.category));

  const metadata = buildPageMetadata({
    locale,
    path: "/blog",
    title:
      locale === "pl"
        ? "Poradniki: ochrona domu, prywatność i przygotowanie na awarie"
        : "Guides: Home Security, Privacy & Emergency Preparedness",
    description:
      locale === "pl"
        ? "Praktyczne poradniki o zabezpieczeniu domu i mieszkania, ochronie osobistej, prywatności cyfrowej, awariach prądu i przygotowaniu zestawu na 72 godziny."
        : "Practical guides on securing a home or apartment, personal safety, digital privacy, power outages and preparing a 72-hour emergency kit.",
    keywords: ["security protocols", "preparedness guides", "home safety audit", "home security products", ...siteMeta.keywords],
  });

  if (hasCategoryFilter) {
    return { ...metadata, robots: { index: false, follow: true } };
  }

  return metadata;
}

type BlogPageProps = {
  searchParams: Promise<{ category?: string | string[] }>;
};

function getSelectedCategory(value?: string | string[]) {
  if (Array.isArray(value)) {
    return value[0];
  }

  return value;
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const filters = await searchParams;
  const locale = await getRequestLocale();
  const selectedCategoryId = getSelectedCategory(filters.category);
  const selectedCategory =
    selectedCategoryId && isCategoryId(selectedCategoryId)
      ? getCategoryById(selectedCategoryId)
      : undefined;
  const quickStartRoutes = [
    {
      label: "Crisis Prep",
      title: "Crisis readiness kit",
      description: "Start with the 72-hour essentials, backup power, and home readiness layers.",
      href: "/landing/crisis-readiness-kit",
    },
    {
      label: "Evacuation",
      title: "Bug out bag essentials",
      description: "Build the first evacuation bag with water, warmth, and communication basics.",
      href: "/landing/bug-out-bag-essentials",
    },
    {
      label: "Home Lockdown",
      title: "Shelter-in-place kit",
      description: "Add door, window, and backup power upgrades for staying safer indoors.",
      href: "/landing/shelter-in-place-kit",
    },
  ];

  const allArticles = [...getEditorialArticleCards(locale), ...articles];
  const visibleArticles = selectedCategory
    ? sortArticlesByPriority(allArticles.filter((article) => article.categoryId === selectedCategory.id))
    : sortArticlesByPriority(allArticles);

  const breadcrumbsJsonLd = generateBreadcrumbsJsonLd([
    { name: breadcrumbLabels.home[locale], item: "/" },
    { name: breadcrumbLabels.blog[locale], item: "/blog" },
    ...(selectedCategory
      ? [{ name: translateText(locale, selectedCategory.name), item: `/blog?category=${selectedCategory.id}` }]
      : []),
  ], locale);
  const quickStartJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Quick Start Preparedness Paths",
    description: "Fast entry points for the highest-intent preparedness landing pages.",
    itemListElement: quickStartRoutes.map((route, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: localizedAbsoluteUrl(route.href, locale),
      name: route.title,
    })),
  };

  const categoryPicks = selectedCategory ? getTopPicksByCategory(selectedCategory.id) : [];
  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: selectedCategory ? `${selectedCategory.name} Guides` : "Security Mood Guides",
    url: localizedAbsoluteUrl(
      selectedCategory ? `/blog?category=${selectedCategory.id}` : "/blog",
      locale
    ),
    hasPart: visibleArticles.map((article) => ({
      "@type": "BlogPosting",
      headline: article.title,
      url: localizedAbsoluteUrl(`/blog/${article.slug}`, locale),
      datePublished: article.publishedAt,
      articleSection: article.categoryId,
      image: toAbsoluteUrl(article.heroImage),
    })),
    publisher: {
      "@type": "Organization",
      name: "Security Mood",
      logo: {
        "@type": "ImageObject",
        url: toAbsoluteUrl("/security_mood_logo.png"),
      },
    },
    isPartOf: {
      "@type": "WebSite",
      name: "Security Mood",
      url: localizedAbsoluteUrl("/", locale),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbsJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(quickStartJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(blogJsonLd) }}
      />
      <Section className="border-b border-white/10 pb-14 pt-16 md:pt-20">
        <Container>
          <Heading
            eyebrow="Security Mood Guides"
            title="Security and preparedness guides"
            description="Practical guides on home security, personal safety, digital privacy, power outages, and building a 72-hour emergency kit."
            as="h1"
          />

          <div className="mt-8 flex flex-wrap gap-3">
            <LocalizedLink
              href="/blog"
              className={cn(
                "rounded-full border px-4 py-2 text-xs uppercase tracking-[0.16em] transition-colors",
                !selectedCategory
                  ? "border-accent-gold bg-accent-gold/10 text-accent-gold"
                  : "border-white/20 text-text-secondary hover:text-text-primary"
              )}
            >
              <T text="All Articles" />
            </LocalizedLink>

            {categories.map((category) => {
              const isActive = selectedCategory?.id === category.id;

              return (
                <LocalizedLink
                  key={category.id}
                  href={`/blog?category=${category.id}`}
                  className={cn(
                    "rounded-full border px-4 py-2 text-xs uppercase tracking-[0.16em] transition-colors",
                    isActive
                      ? "border-accent-gold bg-accent-gold/10 text-accent-gold"
                      : "border-white/20 text-text-secondary hover:text-text-primary"
                  )}
              >
                <T text={category.name} />
              </LocalizedLink>
            );
          })}
          </div>

          {selectedCategory ? (
            <div className="mt-8 max-w-3xl rounded-3xl border border-white/10 bg-white/[0.02] p-6">
              <Badge><T text={selectedCategory.name} /></Badge>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary"><T text={selectedCategory.description} /></p>
            </div>
          ) : null}

          {!selectedCategory ? (
            <>
              <div className="mt-10 grid gap-6 lg:grid-cols-3">
                {quickStartRoutes.map((route) => (
                  <Card key={route.label} className="border-white/12 bg-white/[0.02] p-6">
                    <p className="text-xs uppercase tracking-[0.18em] text-accent-gold"><T text={route.label} /></p>
                    <h3 className="mt-3 font-heading text-2xl text-text-primary"><T text={route.title} /></h3>
                    <p className="mt-3 text-sm leading-relaxed text-text-secondary"><T text={route.description} /></p>
                    <div className="mt-5">
                      <CTAButton href={route.href} label="Open this path" />
                    </div>
                  </Card>
                ))}
              </div>

              <InlineCtaPanel
                className="mt-10"
                eyebrow="Need quick product wins?"
                title="Open a guide, then compare the top picks in one flow"
                description="Readers convert more confidently when they read one focused guide first, then step into a landing page with a tighter emergency or security intent."
                primaryHref="/landing"
                primaryLabel="View Landing Pages"
                secondaryHref="/favorites"
                secondaryLabel="View Amazon Favorites"
              />
            </>
          ) : null}

          {selectedCategory && categoryPicks.length > 0 ? (
            <div className="mt-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <div className="mb-8 flex items-end justify-between border-b border-white/10 pb-4">
                <div>
                  <h2 className="font-heading text-3xl text-text-primary">
                    <T text="Essential" /> <T text={selectedCategory.name} /> <T text="Favorites" />
                  </h2>
                  <p className="mt-2 text-text-secondary">
                    <T text="Direct Amazon links to the highest-rated picks for this protocol." />
                  </p>
                </div>
              </div>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {categoryPicks.map((item) => (
                  <ProductCard
                    key={item.product.id}
                    product={item.product}
                    compact
                    featuredBadge={item.badge}
                  />
                ))}
              </div>
            </div>
          ) : null}
          </Container>
      </Section>

      <Section>
        <Container>
          <div className="mb-10">
            <h2 className="font-heading text-3xl text-text-primary">
              {selectedCategory ? (
                <>
                  <T text={selectedCategory.name} /> <T text="Guides" />
                </>
              ) : (
                <T text="Latest Security Guides" />
              )}
            </h2>
            <p className="mt-2 text-text-secondary">
              <T text="Step-by-step preparedness instructions for your home, travel, and crisis planning." />
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {visibleArticles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </Container>
      </Section>

      <TopPicksSection className="pt-0" />
    </>
  );
}
