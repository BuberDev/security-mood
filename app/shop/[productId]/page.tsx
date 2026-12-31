import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";

import { ShopProductSales } from "@/components/shop/shop-product-sales";
import { ShopPageIntro } from "@/components/shop/shop-page-intro";
import { getRequestLocale } from "@/lib/i18n/request";
import { localizePathname } from "@/lib/i18n/path";
import { buildPageMetadata } from "@/lib/page-metadata";
import { shopPageSeo } from "@/lib/product-seo";
import { breadcrumbLabels, generateBreadcrumbsJsonLd, toAbsoluteUrl, toJsonLd } from "@/lib/seo";
import { getCatalogShopProducts, getShopProductById } from "@/lib/shop-data";
import { getProductOfferJsonLd } from "@/lib/product-offer";
import { getShopCanonicalPath } from "@/lib/shop-canonical";
import { getProductById } from "@/lib/site-data";

type Props = { params: Promise<{ productId: string }> };

// Shop product URLs 301 to favorites in next.config.ts. Keep this route dynamic so a
// request that still reaches the page can redirect or 404 instead of throwing 500.
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { productId } = await params;
  const product = getShopProductById(productId);
  const locale = await getRequestLocale();
  if (!product || product.hideFromShopCatalog) return { title: "Product Not Found", robots: { index: false, follow: true } };

  const seo = shopPageSeo[product.id];

  return buildPageMetadata({
    locale,
    path: `/shop/${product.id}`,
    title: seo ? seo.title[locale] : product.name,
    description: seo ? seo.description[locale] : product.description,
    image: product.image,
    imageAlt: seo ? seo.imageAlt[locale] : product.imageAlt,
  });
}

export default async function ShopProductPage({ params }: Props) {
  const { productId } = await params;
  const locale = await getRequestLocale();
  const canonicalPath = getShopCanonicalPath(productId);

  if (canonicalPath) {
    permanentRedirect(localizePathname(canonicalPath, locale));
  }

  if (getProductById(productId) || getShopProductById(productId)?.hideFromShopCatalog) {
    permanentRedirect(localizePathname(`/favorites/${productId}`, locale));
  }

  const product = getShopProductById(productId);
  if (!product) notFound();
  const seo = shopPageSeo[product.id];
  const related = getCatalogShopProducts().filter((p) => p.id !== product.id).slice(0, 2);
  const pageUrl = toAbsoluteUrl(localizePathname(`/shop/${product.id}`, locale));

  const breadcrumbsJsonLd = generateBreadcrumbsJsonLd(
    [
      { name: breadcrumbLabels.home[locale], item: "/" },
      { name: breadcrumbLabels.shop[locale], item: "/shop" },
      { name: seo ? seo.name[locale] : product.name, item: `/shop/${product.id}` },
    ],
    locale
  );

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${pageUrl}#product`,
    name: seo ? seo.h1[locale] : product.name,
    description: seo ? seo.description[locale] : product.description,
    image: [toAbsoluteUrl(product.image)],
    url: pageUrl,
    inLanguage: locale,
    ...(seo && seo.brand !== "Security Mood" ? { brand: { "@type": "Brand", name: seo.brand } } : {}),
    ...(getProductOfferJsonLd(product.id, pageUrl) ? { offers: getProductOfferJsonLd(product.id, pageUrl) } : {}),
  };

  const faqJsonLd =
    product.faq.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          inLanguage: locale,
          mainEntity: product.faq.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }
      : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbsJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(productJsonLd) }} />
      {faqJsonLd ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(faqJsonLd) }} /> : null}
      <ShopProductSales product={product} related={related} />
      {seo ? <ShopPageIntro productId={product.id} locale={locale} /> : null}
    </>
  );
}
