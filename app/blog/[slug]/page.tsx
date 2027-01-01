import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ExternalLink, Flame, Layers3, Star } from "lucide-react";

import { ArticleCard } from "@/components/article-card";
import { ArticleImage } from "@/components/article-image";
import { RelatedCommerceBlock } from "@/components/related-commerce-block";
import { Container } from "@/components/container";
import { CTAButton } from "@/components/cta-button";
import { InlineCtaPanel } from "@/components/inline-cta-panel";
import { Section } from "@/components/section";
import { T } from "@/components/translated-text";
import { Badge } from "@/components/ui/badge";
import { EditorialArticleView } from "@/components/editorial-article-view";
import { getAffiliateRoute } from "@/lib/affiliate";
import { legacyExpansions } from "@/lib/legacy-article-expansion";
import { LocalizedLink } from "@/components/localized-link";
import { getCommerceCtaLabel } from "@/lib/commerce";
import { getEditorialArticle, getEditorialArticles } from "@/lib/editorial-articles";
import { buildPageMetadata } from "@/lib/page-metadata";
import { localizePathname } from "@/lib/i18n/path";
import { getRequestLocale } from "@/lib/i18n/request";
import { translateText } from "@/lib/i18n/messages";
import { breadcrumbLabels, generateBreadcrumbsJsonLd, localizedAbsoluteUrl, toAbsoluteUrl, toJsonLd } from "@/lib/seo";
import {
  articles,
  getArticleBySlug,
  getCategoryById,
  getProductById,
  getProductProof,
  getProductsByIds,
  getRelatedArticles,
} from "@/lib/site-data";

type ArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return [
    ...getEditorialArticles().map((article) => ({ slug: article.slug })),
    ...articles.map((article) => ({ slug: article.slug })),
  ];
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const editorialArticle = getEditorialArticle(slug);
  const article = getArticleBySlug(slug);
  const locale = await getRequestLocale();

  if (editorialArticle) {
    const content = editorialArticle.locales[locale];
    return buildPageMetadata({
      locale,
      path: `/blog/${editorialArticle.slug}`,
      title: content.title,
      description: content.excerpt,
      image: editorialArticle.heroImage,
      imageAlt: content.heroAlt,
      type: "article",
      publishedTime: editorialArticle.publishedAt,
      modifiedTime: editorialArticle.updatedAt,
      authors: [editorialArticle.author.name],
    });
  }

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  const title = translateText(locale, article.title).replace(/\s+Guide$/, "");

  return buildPageMetadata({
    locale,
    path: `/blog/${article.slug}`,
    title,
    description: translateText(locale, article.excerpt),
    image: article.heroImage,
    imageAlt: translateText(locale, article.heroAlt),
    type: "article",
    publishedTime: article.publishedAt,
    authors: ["Security Mood Editorial"],
  });

}

async function ArticleProductBlock({ productId }: { productId: string }) {
  const locale = await getRequestLocale();
  const product = getProductById(productId);

  if (!product) {
    return null;
  }

  const proof = getProductProof(product.id);

  return (
    <div className="my-10 rounded-3xl border border-accent-gold/30 bg-white/[0.02] p-6 md:p-8">
      <div className="grid gap-6 md:grid-cols-[220px_minmax(0,1fr)] md:items-center">
        <div className="relative aspect-[2/3] overflow-hidden rounded-2xl border border-white/10">
          <Image
            src={product.image}
            alt={translateText(locale, product.imageAlt)}
            fill
            sizes="(max-width: 768px) 100vw, 220px"
            className="object-top object-cover"
          />
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <Badge><T text={product.trustSignal} /></Badge>
            <span className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.14em] text-text-secondary">
              <Star className="size-3.5 fill-accent-gold text-accent-gold" aria-hidden="true" />
              {proof.rating.toFixed(1)} · <T text={proof.reviews} />
            </span>
          </div>

          <h3 className="font-heading text-2xl leading-tight"><T text={product.name} /></h3>
          <p className="text-sm leading-relaxed text-text-secondary"><T text={product.benefit} /></p>

          <ul className="space-y-2">
            {proof.highlights.slice(0, 3).map((highlight) => (
              <li key={highlight} className="text-sm text-text-secondary">
                • <T text={highlight} />
              </li>
            ))}
          </ul>

          <p className="text-xs uppercase tracking-[0.16em] text-accent-gold"><T text={proof.socialProof} /></p>
          <CTAButton
            href={getAffiliateRoute(product.id, "article-product-block")}
            label={getCommerceCtaLabel(product)}
          />
        </div>
      </div>
    </div>
  );
}

function getRecommendedLanding(articleSlug: string, categoryId: string) {
  if (articleSlug === "best-home-security-upgrades-for-renters") {
    return {
      href: "/landing/home-security-renters",
      title: "Turn this guide into a renter-friendly security plan",
      description:
        "The renter landing page groups the fastest removable upgrades into a cleaner purchase flow.",
    };
  }

  if (articleSlug === "five-minute-home-security-audit" || categoryId === "home-security") {
    return {
      href: "/landing/shelter-in-place-kit",
      title: "Build the matching home lockdown kit",
      description:
        "The shelter-in-place page organizes the next home security layers in a more purchase-ready order.",
    };
  }

  if (articleSlug === "digital-privacy-cyber-shield-guide" || categoryId === "cyber-shield") {
    return {
      href: "/landing/travel-privacy-kit",
      title: "Put the privacy stack together",
      description:
        "The travel privacy page bundles the most useful privacy and anti-skim essentials in one place.",
    };
  }

  if (articleSlug === "edc-essentials-solo-travelers" || categoryId === "personal-safety") {
    return {
      href: "/landing/solo-travel-edc-safety",
      title: "See the matching solo travel safety kit",
      description:
        "The EDC landing page shows the fastest path from inspiration to a practical travel-ready setup.",
    };
  }

  return {
    href: "/landing/crisis-readiness-kit",
    title: "See the full crisis readiness kit",
    description:
      "If this guide pushed you toward broader preparedness, the crisis kit page turns it into a clear shopping sequence.",
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const editorialArticle = getEditorialArticle(slug);
  const locale = await getRequestLocale();

  if (editorialArticle) {
    return <EditorialArticleView article={editorialArticle} locale={locale} />;
  }

  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const category = getCategoryById(article.categoryId);
  const relatedArticles = getRelatedArticles(article.slug, article.categoryId);
  const stickyProducts = getProductsByIds([...new Set(article.sections.map((section) => section.productId))]);
  const recommendedLanding = getRecommendedLanding(article.slug, article.categoryId);

  const expansion = legacyExpansions[article.slug];
  const breadcrumbsJsonLd = generateBreadcrumbsJsonLd([
    { name: breadcrumbLabels.home[locale], item: "/" },
    { name: breadcrumbLabels.blog[locale], item: "/blog" },
    ...(category ? [{ name: translateText(locale, category.name), item: `/blog?category=${category.id}` }] : []),
    { name: translateText(locale, article.title), item: `/blog/${article.slug}` },
  ], locale);

  const faqs = expansion
    ? expansion.faq.map((item) => ({ question: item.q[locale], answer: item.a[locale] }))
    : article.sections.map((section) => ({
        question: translateText(locale, section.title),
        answer: translateText(locale, section.copy),
      }));

  const faqJsonLd = {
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

  const hookPoints = article.sections.slice(0, 3).map((section) => section.title);
  const firstProduct = getProductById(article.sections[0]?.productId ?? "");

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${toAbsoluteUrl(localizePathname(`/blog/${article.slug}`, locale))}#article`,
        headline: translateText(locale, article.title),
        description: translateText(locale, article.excerpt),
        inLanguage: locale,
        datePublished: article.publishedAt,
        author: {
          "@type": "Organization",
          "@id": toAbsoluteUrl("/#organization"),
          name: "Security Mood Editorial",
          url: localizedAbsoluteUrl("/", locale),
        },
        image: [toAbsoluteUrl(article.heroImage)],
        mainEntityOfPage: toAbsoluteUrl(localizePathname(`/blog/${article.slug}`, locale)),
        articleSection: category ? translateText(locale, category.name) : article.categoryId,
        publisher: {
          "@type": "Organization",
          "@id": toAbsoluteUrl("/#organization"),
          name: "Security Mood",
          logo: {
            "@type": "ImageObject",
            url: toAbsoluteUrl("/security_mood_logo.png"),
          },
        },
        isPartOf: {
          "@type": "WebSite",
          "@id": toAbsoluteUrl("/#website"),
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbsJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(faqJsonLd) }}
      />
      <section className="relative isolate overflow-hidden border-b border-white/10">
        <div className="relative flex min-h-[280px] w-full items-center justify-center bg-black">
          <ArticleImage
            src={article.heroImage}
            alt={article.heroAlt}
            priority
            sizes="100vw"
            className="mx-auto h-auto max-h-[78vh] w-auto max-w-full object-contain"
          />
        </div>

        <Container className="relative pb-14 pt-8">
          <div className="max-w-4xl rounded-[2.5rem] border border-white/12 bg-black/70 p-8 backdrop-blur-sm md:p-10">
            {category ? <Badge><T text={category.name} /></Badge> : null}
            <h1 className="mt-4 font-heading text-4xl leading-tight sm:text-5xl md:text-6xl"><T text={article.title} /></h1>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-text-secondary md:text-lg"><T text={article.intro} /></p>

            <div className="mt-6 flex flex-wrap gap-4 text-xs uppercase tracking-[0.16em] text-text-secondary">
              <span><T text={article.readTime} /></span>
              <span>{article.publishedAt}</span>
              <span><T text={article.pinHook} /></span>
            </div>

            <div className="mt-7 rounded-2xl border border-white/15 bg-white/[0.03] p-5">
              <p className="text-xs uppercase tracking-[0.16em] text-accent-gold"><T text="What you will get from this guide" /></p>
              <ul className="mt-3 space-y-2 text-sm text-text-secondary md:text-base">
                {hookPoints.map((point) => (
                  <li key={point}>• <T text={point} /></li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <CTAButton href="/favorites" label="View Amazon Favorites" />
              {firstProduct ? (
                <CTAButton
                  href={getAffiliateRoute(firstProduct.id, "article-hero")}
                  label="Check First Product"
                  variant="secondary"
                />
              ) : null}
            </div>
          </div>
        </Container>
      </section>

      <Section className="border-b border-white/10 py-10 md:py-12">
        <Container>
          <InlineCtaPanel
            eyebrow="Fastest next step"
            title={recommendedLanding.title}
            description={recommendedLanding.description}
            primaryHref={recommendedLanding.href}
            primaryLabel="Open the matching kit"
            secondaryHref="/favorites"
            secondaryLabel="Browse all favorites"
          />
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-start">
            <article className="max-w-4xl">
              {article.sections.map((section, index) => (
                <div key={section.id} className="mb-8 scroll-mt-28 rounded-3xl border border-white/10 bg-white/[0.02] p-6 md:p-8" id={section.id}>
                  <p className="text-xs uppercase tracking-[0.16em] text-accent-gold"><T text="Step" /> {index + 1}</p>
                  <h2 className="mt-2 font-heading text-3xl leading-tight"><T text={section.title} /></h2>
                  <p className="mt-4 text-base leading-relaxed text-text-secondary"><T text={section.copy} /></p>

                  {(index + 1) % 2 === 0 ? (
                    <>
                      <ArticleProductBlock productId={section.productId} />
                      <InlineCtaPanel
                        eyebrow="Keep momentum"
                        title="Save this pick while your routine context is fresh"
                        description="Readers who click during the guide are more likely to complete their routine setup the same day."
                        primaryHref="/favorites"
                        primaryLabel="See More Favorites"
                        secondaryHref="/blog"
                        secondaryLabel="Continue Reading"
                      />
                    </>
                  ) : null}
                </div>
              ))}

              {expansion ? (
                <>
                  {expansion.sections.map((section) => (
                    <div key={section.id} className="mb-8 scroll-mt-28 rounded-3xl border border-white/10 bg-white/[0.02] p-6 md:p-8" id={section.id}>
                      <h2 className="font-heading text-3xl leading-tight">{section.title[locale]}</h2>
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph.en} className="mt-4 text-base leading-relaxed text-text-secondary">{paragraph[locale]}</p>
                      ))}
                      {section.bullets ? (
                        <ul className="mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-text-secondary">
                          {section.bullets.map((bullet) => (
                            <li key={bullet.en}>{bullet[locale]}</li>
                          ))}
                        </ul>
                      ) : null}
                      {section.productId ? (
                        <p className="mt-5">
                          <LocalizedLink href={`/favorites/${section.productId}`} className="text-sm font-semibold text-accent-gold hover:text-text-primary">
                            {locale === "pl" ? "Zobacz powiązany produkt →" : "See the related product →"}
                          </LocalizedLink>
                        </p>
                      ) : null}
                    </div>
                  ))}

                  <div className="mb-8 rounded-3xl border border-white/10 bg-white/[0.02] p-6 md:p-8">
                    <h2 className="font-heading text-3xl leading-tight">{locale === "pl" ? "Najczęstsze pytania" : "Frequently asked questions"}</h2>
                    <dl className="mt-4 space-y-5">
                      {expansion.faq.map((item) => (
                        <div key={item.q.en}>
                          <dt className="font-semibold text-text-primary">{item.q[locale]}</dt>
                          <dd className="mt-2 text-base leading-relaxed text-text-secondary">{item.a[locale]}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <div className="mb-8 rounded-3xl border border-white/10 bg-white/[0.02] p-6 md:p-8">
                    <h2 className="font-heading text-2xl leading-tight">{locale === "pl" ? "Źródła" : "Sources"}</h2>
                    <ul className="mt-4 space-y-2 text-sm text-text-secondary">
                      {expansion.sources.map((source) => (
                        <li key={source.url}>
                          <a href={source.url} target="_blank" rel="noreferrer" className="underline decoration-accent-gold/60 underline-offset-4 hover:text-text-primary">
                            {source.publisher}: {source.title}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              ) : null}

              {article.sections.length % 2 !== 0 ? (
                <ArticleProductBlock productId={article.sections[article.sections.length - 1].productId} />
              ) : null}

              <RelatedCommerceBlock
                locale={locale}
                categoryId={article.categoryId}
                productIds={article.sections.map((section) => section.productId)}
                slug={article.slug}
              />
            </article>

            <aside className="hidden lg:block lg:sticky lg:top-28">
              <div className="space-y-5 rounded-3xl border border-white/12 bg-white/[0.02] p-6">
                <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-accent-gold">
                  <Layers3 className="size-4" aria-hidden="true" />
                  <T text="Quick Jump" />
                </p>

                <nav aria-label="Article sections" className="space-y-2">
                  {article.sections.map((section) => (
                    <Link
                      key={section.id}
                      href={`#${section.id}`}
                      className="group flex items-center justify-between rounded-xl border border-transparent px-3 py-2 text-sm text-text-secondary transition-colors hover:border-white/10 hover:text-text-primary"
                    >
                      <T text={section.title} />
                      <ArrowRight className="size-4 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                    </Link>
                  ))}
                </nav>

                <div className="rounded-2xl border border-white/12 bg-black/35 p-4">
                  <p className="mb-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-accent-gold">
                    <Flame className="size-4" aria-hidden="true" />
                    <T text="Popular This Week" />
                  </p>
                  <ul className="space-y-3">
                    {stickyProducts.slice(0, 3).map((product) => {
                      const proof = getProductProof(product.id);

                      return (
                        <li key={product.id}>
                          <LocalizedLink
                            href={`/favorites/${product.id}`}
                            className="group block rounded-lg border border-transparent px-2 py-2 text-sm text-text-secondary transition-colors hover:border-white/10 hover:text-text-primary"
                          >
                            <span className="flex items-center justify-between gap-2">
                              <T text={product.name} />
                              <ExternalLink className="size-3.5 opacity-70 transition-opacity group-hover:opacity-100" />
                            </span>
                            <span className="mt-1 block text-xs uppercase tracking-[0.14em] text-accent-gold">
                              <T text={proof.reviews} />
                            </span>
                          </LocalizedLink>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <CTAButton href="/favorites" label="Browse All Favorites" className="w-full" />
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      {relatedArticles.length > 0 ? (
        <Section className="atmosphere-surface [content-visibility:auto] [contain-intrinsic-size:1px_1100px]">
          <Container>
            <div className="mb-8 flex items-end justify-between gap-6">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-accent-gold"><T text="Read Next" /></p>
                <h2 className="mt-3 font-heading text-3xl md:text-4xl"><T text="Related operational protocols" /></h2>
              </div>
              <CTAButton href="/blog" label="View All Articles" variant="secondary" />
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {relatedArticles.map((related) => (
                <ArticleCard key={related.slug} article={related} />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}
    </>
  );
}
