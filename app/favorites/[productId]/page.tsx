import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BenefitList } from "@/components/product-page/benefit-list";
import { BenefitStrip } from "@/components/product-page/benefit-strip";
import { FAQSection } from "@/components/product-page/faq-section";
import { CTASection } from "@/components/product-page/cta-section";
import { ProblemSolution } from "@/components/product-page/problem-solution";
import { ProductHero } from "@/components/product-page/product-hero";
import { RelatedProducts } from "@/components/product-page/related-products";
import { RoutineSection } from "@/components/product-page/routine-section";
import { SocialProof } from "@/components/product-page/social-proof";
import { ProductDetailsSection } from "@/components/product-page/product-details-section";
import { ShopProductSales } from "@/components/shop/shop-product-sales";
import { T } from "@/components/translated-text";
import { getAffiliateRoute } from "@/lib/affiliate";
import { getCommerceCtaLabel, isShopifyCommerceUrl } from "@/lib/commerce";
import { getProductOfferJsonLd } from "@/lib/product-offer";
import { getRequestLocale } from "@/lib/i18n/request";
import { localizePathname } from "@/lib/i18n/path";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getProductPageContent } from "@/lib/product-page-content";
import { translateNarrative } from "@/lib/product-narrative-pl";
import { getProductSeo } from "@/lib/product-seo";
import { breadcrumbLabels, generateBreadcrumbsJsonLd, toAbsoluteUrl, toJsonLd } from "@/lib/seo";
import { getProductById, getProductProof, products, type Product } from "@/lib/site-data";
import { getCatalogShopProducts, getShopProductById } from "@/lib/shop-data";

type ProductPageProps = {
  params: Promise<{ productId: string }>;
};

export async function generateStaticParams() {
  return products.map((product) => ({ productId: product.id }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { productId } = await params;
  const product = getProductById(productId);
  const locale = await getRequestLocale();

  if (!product) {
    return {
      title: "Product Not Found",
      robots: { index: false, follow: true },
    };
  }

  const seo = getProductSeo(product.id);
  const title = seo ? seo.title[locale] : product.name;
  const description = seo ? seo.description[locale] : product.description;

  return buildPageMetadata({
    locale,
    path: `/favorites/${product.id}`,
    title,
    description,
    image: product.image,
    imageAlt: seo ? seo.imageAlt[locale] : product.imageAlt,
    type: "website",
  });
}

function getRelatedProducts(currentProduct: Product) {
  const sameCategory = products.filter(
    (product) => product.id !== currentProduct.id && product.categoryId === currentProduct.categoryId
  );

  if (sameCategory.length >= 4) {
    return sameCategory.slice(0, 4);
  }

  const fallbackProducts = products.filter(
    (product) => product.id !== currentProduct.id && product.categoryId !== currentProduct.categoryId
  );

  return [...sameCategory, ...fallbackProducts].slice(0, 4);
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { productId } = await params;
  const product = getProductById(productId);

  if (!product) {
    notFound();
  }

  const locale = await getRequestLocale();
  const seo = getProductSeo(product.id);
  const proof = getProductProof(product.id);

  // Products fulfilled directly (real dropshipping, not Amazon affiliate) get the
  // full reference-matched sales page instead of the generic category template.
  const richProduct = getShopProductById(productId);

  const relatedProducts = richProduct ? [] : getRelatedProducts(product);
  const commerceCtaLabel = getCommerceCtaLabel(product);
  const isShopifyDestination = isShopifyCommerceUrl(product.amazonUrl);
  const pageUrl = toAbsoluteUrl(localizePathname(`/favorites/${product.id}`, locale));
  const productName = seo ? seo.name[locale] : product.name;

  const breadcrumbsJsonLd = generateBreadcrumbsJsonLd([
    { name: breadcrumbLabels.home[locale], item: "/" },
    { name: breadcrumbLabels.favorites[locale], item: "/favorites" },
    { name: productName, item: `/favorites/${product.id}` },
  ], locale);

  const faqs = seo
    ? seo.faqs.map((faq) => ({ question: faq.q[locale], answer: faq.a[locale] }))
    : richProduct
      ? richProduct.faq.map((f) => ({ question: f.q, answer: f.a }))
      : getProductPageContent(product, proof).faqs;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  // No aggregateRating/review: ratings shown elsewhere are copied from marketplaces and
  // must not be marked up as this site's own reviews. No Offer either: purchases happen
  // on third-party stores (affiliate links), so price and availability are not ours to state.
  // Products sold in the Security Mood store carry an Offer pointing at the store
  // product page. Amazon affiliate products keep no Offer: their price and
  // availability belong to third-party sellers.
  const storeOffer = getProductOfferJsonLd(product.id, pageUrl);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${pageUrl}#product`,
    name: seo ? seo.h1[locale] : product.name,
    description: seo ? seo.description[locale] : product.description,
    image: [toAbsoluteUrl(product.image)],
    url: pageUrl,
    inLanguage: locale,
    ...(seo && seo.brand !== "Security Mood"
      ? { brand: { "@type": "Brand", name: seo.brand } }
      : {}),
    ...(storeOffer ? { offers: storeOffer } : {}),
    mainEntityOfPage: pageUrl,
  };

  const jsonLdScripts = (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbsJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(faqJsonLd) }}
      />
    </>
  );

  if (richProduct) {
    const relatedRichProducts = getCatalogShopProducts().slice(0, 2);
    return (
      <>
        {jsonLdScripts}
        <ShopProductSales product={richProduct} related={relatedRichProducts} />
        {seo ? <ProductDetailsSection productId={product.id} seo={seo} locale={locale} categoryId={product.categoryId} /> : null}
      </>
    );
  }

  const rawContent = getProductPageContent(product, proof);
  const tr = (text: string) => translateNarrative(locale, text);
  const content = {
    ...rawContent,
    heroBenefits: rawContent.heroBenefits.map(tr),
    quickBenefits: rawContent.quickBenefits.map(tr),
    problemHeadline: tr(rawContent.problemHeadline),
    problemParagraph: tr(rawContent.problemParagraph),
    solutionParagraph: tr(rawContent.solutionParagraph),
    detailedBenefits: rawContent.detailedBenefits.map((item) => ({ title: tr(item.title), description: tr(item.description) })),
    ritualTitle: tr(rawContent.ritualTitle),
    ritualSteps: rawContent.ritualSteps.map((step) => ({ ...step, title: tr(step.title), description: tr(step.description) })),
    socialProofLine: tr(rawContent.socialProofLine),
  };
  const heroProduct = seo
    ? { ...product, name: seo.h1[locale], imageAlt: seo.imageAlt[locale] }
    : product;

  return (
    <>
      {jsonLdScripts}
      <ProductHero
        product={heroProduct}
        proof={proof}
        emotionalHook={seo ? seo.summary[locale] : content.emotionalHook}
        bestFor={seo ? seo.bestFor[locale] : content.bestFor}
        keyBenefits={content.heroBenefits}
      />
      <BenefitStrip items={content.quickBenefits} />
      {seo ? (
        <ProductDetailsSection productId={product.id} seo={seo} locale={locale} categoryId={product.categoryId} />
      ) : (
        <ProblemSolution
          headline={content.problemHeadline}
          problemParagraph={content.problemParagraph}
          solutionParagraph={content.solutionParagraph}
          ctaHref={getAffiliateRoute(product.id, "product-problem-solution")}
          ctaLabel={commerceCtaLabel}
        />
      )}
      <BenefitList items={content.detailedBenefits} />
      <RoutineSection
        title={content.ritualTitle}
        steps={content.ritualSteps}
        ctaHref={getAffiliateRoute(product.id, "product-routine")}
      />
      <FAQSection
        title={
          seo ? (
            locale === "pl" ? `Najczęstsze pytania: ${seo.name.pl}` : `Common questions: ${seo.name.en}`
          ) : (
            <>
              <T text="Questions people ask before buying" /> <T text={product.name} />
            </>
          )
        }
        items={faqs}
      />
      <SocialProof
        headline={
          seo
            ? locale === "pl"
              ? `Oceny kupujących: ${seo.name.pl}`
              : `Buyer ratings: ${seo.name.en}`
            : content.socialHeadline
        }
        socialLine={content.socialProofLine}
        ratingLabel={locale === "pl" ? `Średnia ocena ${proof.rating.toFixed(1).replace(".", ",")}` : content.socialRatingLabel}
        reviews={proof.reviews}
        ctaHref={getAffiliateRoute(product.id, "product-social-proof")}
        ctaLabel={commerceCtaLabel}
      />
      <RelatedProducts products={relatedProducts} />
      <CTASection
        ctaHref={getAffiliateRoute(product.id, "product-final-cta")}
        ctaLabel={commerceCtaLabel}
        description={
          isShopifyDestination
            ? "Open the current store listing to confirm availability, shipping, and checkout terms before payment."
            : undefined
        }
        headline={isShopifyDestination ? "Open the current store listing" : undefined}
      />
    </>
  );
}
