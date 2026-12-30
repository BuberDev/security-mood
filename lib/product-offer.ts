import { getShopifyStorePricePln, SHOPIFY_STOREFRONT_URL } from "@/lib/commerce";
import { getProductById } from "@/lib/site-data";
import { getShopProductById } from "@/lib/shop-data";

type OfferJsonLd = {
  "@type": "Offer";
  url: string;
  priceCurrency: string;
  price: string;
  availability: string;
  itemCondition: string;
  seller?: {
    "@type": "Organization";
    name: string;
    url: string;
  };
};

/** Product Offer for JSON-LD. URL is the on-site page; price matches the listing. */
export function getProductOfferJsonLd(productId: string, pageUrl: string): OfferJsonLd | undefined {
  const storePrice = getShopifyStorePricePln(productId);
  if (storePrice !== undefined) {
    return {
      "@type": "Offer",
      url: pageUrl,
      priceCurrency: "PLN",
      price: storePrice.toFixed(2),
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: {
        "@type": "Organization",
        name: "Security Mood",
        url: SHOPIFY_STOREFRONT_URL,
      },
    };
  }

  const catalogProduct = getProductById(productId);
  if (catalogProduct?.price && catalogProduct.price > 0) {
    return {
      "@type": "Offer",
      url: pageUrl,
      priceCurrency: "USD",
      price: catalogProduct.price.toFixed(2),
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
    };
  }

  const shopProduct = getShopProductById(productId);
  if (shopProduct?.price && shopProduct.price > 0) {
    const currency = shopProduct.currency === "PLN" ? "PLN" : "USD";
    return {
      "@type": "Offer",
      url: pageUrl,
      priceCurrency: currency,
      price: shopProduct.price.toFixed(2),
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
    };
  }

  return undefined;
}
