import type { Product } from "@/lib/site-data";

// Security Mood's own Shopify store (dropshipping via DSers).
export const SHOPIFY_STOREFRONT_URL = "https://qivr7d-az.myshopify.com";
const SHOPIFY_HOST_PATTERN = /(^|\.)myshopify\.com$/i;

// Site product id (= Shopify handle) -> final store price in PLN.
// Keep in sync with the prices in the Shopify store qivr7d-az.
export const SHOPIFY_STORE_PRICES_PLN: Record<string, number> = {
  "biometric-smart-lock": 369.99,
  "mini-spy-camera-4k": 119.99,
  "anti-theft-smart-backpack": 249.99,
  "personal-safety-alarm": 69.99,
  "solar-emergency-radio": 249.99,
  "faraday-bag": 71.99,
  "portable-safe": 159.99,
  "webcam-covers": 61.99,
  "first-aid-kit": 139.99,
  "outdoor-motion-alarm": 289.99,
  "emergency-blanket-set": 115.99,
  "solar-motion-light": 116.99,
  "window-alarm-kit": 66.99,
  "door-wedge-alarm": 99.99,
  "hidden-camera-detector": 99.99,
  "rfid-passport-wallet": 51.99,
};

// Shop-catalog entries (/shop/[id]) that sell one of the store products above.
const SHOP_ID_TO_STORE_PRODUCT: Record<string, string> = {
  "emp-shield-radio": "solar-emergency-radio",
};

export function isShopifyStoreProduct(productId: string) {
  return Object.prototype.hasOwnProperty.call(SHOPIFY_STORE_PRICES_PLN, productId);
}

export function getShopifyStorePricePln(productId: string): number | undefined {
  const storeId = SHOP_ID_TO_STORE_PRODUCT[productId] ?? productId;
  return isShopifyStoreProduct(storeId) ? SHOPIFY_STORE_PRICES_PLN[storeId] : undefined;
}

export function isShopifyStoreOffer(productId: string) {
  return getShopifyStorePricePln(productId) !== undefined;
}

export function getShopifyProductUrl(handle: string) {
  return new URL(`/products/${handle}`, SHOPIFY_STOREFRONT_URL).toString();
}

// Store product page for a site product id or a shop-catalog id that maps to one.
export function getShopifyStoreProductUrl(productId: string) {
  const storeId = SHOP_ID_TO_STORE_PRODUCT[productId] ?? productId;
  return isShopifyStoreProduct(storeId) ? getShopifyProductUrl(storeId) : undefined;
}

export function isShopifyCommerceUrl(url: string) {
  try {
    return SHOPIFY_HOST_PATTERN.test(new URL(url).hostname);
  } catch {
    return false;
  }
}

export function formatPlnPrice(value: number, locale: "pl" | "en" = "pl") {
  const amount = value.toFixed(2);
  return locale === "pl" ? `${amount.replace(".", ",")} zł` : `${amount} PLN`;
}

// Label source string; translated by the i18n catalog ("Buy Now" -> "Kup teraz").
export const STORE_CTA_LABEL = "Buy Now";

export function getCommerceCtaLabel(
  product: Pick<Product, "amazonUrl"> & Partial<Pick<Product, "id">>,
  amazonLabel = "Check on Amazon"
) {
  if (product.id && isShopifyStoreProduct(product.id)) {
    return STORE_CTA_LABEL;
  }
  return isShopifyCommerceUrl(product.amazonUrl) ? STORE_CTA_LABEL : amazonLabel;
}

// schema.org Offer for products sold in the Security Mood store.
export function getStoreOfferJsonLd(productId: string) {
  const price = getShopifyStorePricePln(productId);
  const url = getShopifyStoreProductUrl(productId);
  if (price === undefined || !url) {
    return undefined;
  }

  return {
    "@type": "Offer",
    url,
    priceCurrency: "PLN",
    price: price.toFixed(2),
    availability: "https://schema.org/InStock",
    itemCondition: "https://schema.org/NewCondition",
    seller: {
      "@type": "Organization",
      name: "Security Mood",
      url: SHOPIFY_STOREFRONT_URL,
    },
  };
}
