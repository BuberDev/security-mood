/** Duplicate /shop/[id] URLs that should 301 to the canonical indexable page. */
export const SHOP_PRODUCT_CANONICAL_PATH: Record<string, string> = {
  "tactical-blackout-flashlight": "/favorites/tactical-flashlight",
  "emp-shield-radio": "/favorites/solar-emergency-radio",
  "door-barricade-lock": "/favorites/door-security-bar",
  "shelter-in-place-bundle": "/landing/shelter-in-place-kit",
  "biometric-smart-lock": "/favorites/biometric-smart-lock",
  "mini-spy-camera-4k": "/favorites/mini-spy-camera-4k",
  "anti-theft-smart-backpack": "/favorites/anti-theft-smart-backpack",
};

export function getShopCanonicalPath(productId: string) {
  return SHOP_PRODUCT_CANONICAL_PATH[productId];
}

export function getShopCardHref(productId: string) {
  return getShopCanonicalPath(productId) ?? `/favorites/${productId}`;
}
