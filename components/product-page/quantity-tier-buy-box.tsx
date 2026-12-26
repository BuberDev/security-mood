"use client";

import { ShieldCheck } from "lucide-react";

import { CTAButton } from "@/components/cta-button";
import { useI18n } from "@/components/i18n-provider";
import { T } from "@/components/translated-text";
import { getAffiliateRoute } from "@/lib/affiliate";
import { STORE_CTA_LABEL, formatPlnPrice, getShopifyStorePricePln } from "@/lib/commerce";

type QuantityTierBuyBoxProps = {
  // Structural shape only — satisfied by both lib/site-data.ts's Product and
  // lib/shop-data.ts's ShopProduct, since getAffiliateRoute resolves the rest
  // (including the Security Mood store product page) by id via lib/site-data.ts.
  product: { id: string; price?: number; currency?: string };
  placement: string;
};

// Buy box for products sold in the Security Mood Shopify store: shows the store
// price in PLN (no quantity bundles or invented discounts) and links to the store.
export function QuantityTierBuyBox({ product, placement }: QuantityTierBuyBoxProps) {
  const { locale } = useI18n();
  const price = getShopifyStorePricePln(product.id) ?? product.price ?? 0;

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3">
        <span className="text-xs font-semibold uppercase tracking-widest text-text-secondary">
          <T text="Price" />
        </span>
        <span className="text-3xl font-extrabold text-accent-gold">{formatPlnPrice(price, locale)}</span>
      </div>

      <CTAButton
        href={getAffiliateRoute(product.id, placement)}
        label={STORE_CTA_LABEL}
        className="w-full"
      />

      <div className="flex items-center justify-center gap-2 text-[10px] font-semibold uppercase tracking-widest text-text-secondary">
        <ShieldCheck className="size-3.5 text-accent-gold" aria-hidden="true" />
        <span><T text="Secure checkout on our store" /></span>
      </div>
    </div>
  );
}
