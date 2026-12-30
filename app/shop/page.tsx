import type { Metadata } from "next";
import Image from "next/image";
import { Star, Check, Truck, ShieldCheck, RotateCcw } from "lucide-react";
import { Container } from "@/components/container";
import { LocalizedLink } from "@/components/localized-link";
import { T } from "@/components/translated-text";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getRequestLocale } from "@/lib/i18n/request";
import { translateText } from "@/lib/i18n/messages";
import { getCatalogShopProducts } from "@/lib/shop-data";
import { formatPlnPrice, isShopifyStoreOffer } from "@/lib/commerce";
import { getShopCardHref } from "@/lib/shop-canonical";
import { shopCategories } from "@/lib/shop-categories";

const shopProducts = getCatalogShopProducts();

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  return buildPageMetadata({
    locale,
    path: "/shop",
    title:
      locale === "pl"
        ? "Sklep z wyposażeniem awaryjnym i zabezpieczeniami domu"
        : "Shop Emergency Gear & Home Security Equipment",
    description:
      locale === "pl"
        ? "Radio awaryjne, latarka EDC, blokada drzwi i zestaw na 72 godziny w domu. Sprawdź wybrane wyposażenie awaryjne i zabezpieczenia oraz powiązane poradniki."
        : "Emergency radio, EDC flashlight, door barricade and a 72-hour home kit. Browse selected emergency gear and security equipment with related guides.",
  });
}

const guarantees = [
  { icon: Truck, label: "Delivery by the seller", sub: "Terms shown at checkout" },
  { icon: ShieldCheck, label: "Seller return policy", sub: "Check before ordering" },
  { icon: RotateCcw, label: "Practical guides", sub: "Linked on each page" },
];

export default async function ShopPage() {
  const locale = await getRequestLocale();
  return (
    <div className="min-h-screen" style={{ background: "#000000" }}>

      {/* Hero */}
      <section className="border-b border-white/10 py-20 text-center px-4">
        <Container>
          <p className="text-xs uppercase tracking-[0.2em] mb-4" style={{ color: "#c9a96e" }}>
            <T text="Crisis Prep · Security" />
          </p>
          <h1
            className="text-4xl md:text-6xl font-semibold text-white mb-6"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            {locale === "pl"
              ? "Sklep Security Mood: alarmy, blokady drzwi i sprzęt awaryjny"
              : "Security Mood shop: alarms, door bars and emergency gear"}
          </h1>
          <p className="text-base md:text-lg max-w-xl mx-auto" style={{ color: "#a8a8a8" }}>
            <T text="Professional-grade security products for when you need them most." />
          </p>
        </Container>
      </section>

      {/* Guarantees */}
      <section className="border-b border-white/10 py-6">
        <Container>
          <ul className="grid grid-cols-3 gap-4">
            {guarantees.map(({ icon: Icon, label, sub }) => (
              <li key={label} className="flex flex-col items-center text-center gap-1">
                <Icon className="size-5 mb-1" style={{ color: "#c9a96e" }} />
                <span className="text-xs font-semibold text-white">
                  <T text={label} />
                </span>
                <span className="text-[11px]" style={{ color: "#a8a8a8" }}>
                  <T text={sub} />
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="border-b border-white/10 py-10 px-4">
        <Container>
          <p className="max-w-3xl text-sm leading-relaxed" style={{ color: "#a8a8a8" }}>
            {locale === "pl"
              ? "Karty poniżej prowadzą do stron produktów. Zakup w sklepie Security Mood albo u sprzedawcy partnerskiego zostaje na przycisku Kup teraz na karcie produktu."
              : "The cards below open product pages. Buying from the Security Mood store or an affiliate seller stays on the Buy button on the product page."}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {shopCategories.map((category) => (
              <LocalizedLink
                key={category.id}
                href={`/categories/${category.id}`}
                className="rounded-full border border-white/15 px-4 py-2 text-sm text-white hover:border-[#c9a96e]"
              >
                {category.h1[locale]}
              </LocalizedLink>
            ))}
          </div>
        </Container>
      </section>

      {/* Products */}
      <section className="py-16 px-4">
        <Container>
          <div className="grid gap-8 md:grid-cols-3">
            {shopProducts.map((product) => {
              const cardClassName =
                "group block rounded-2xl border border-white/10 overflow-hidden hover:border-white/25 transition-all duration-300";
              const cardStyle = { background: "rgb(255 255 255 / 0.02)" };
              const detailsHref = getShopCardHref(product.id);
              const cardContent = (
                <>
                  {/* Image */}
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={product.image}
                      alt={translateText(locale, product.imageAlt)}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <span
                      className="absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-full"
                      style={{ background: "#c9a96e", color: "#000" }}
                    >
                      <T text={product.badge} />
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-4">
                    <div>
                      <h2 className="text-xl font-semibold text-white mb-1" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                        <T text={product.name} />
                      </h2>
                      <p className="text-sm" style={{ color: "#a8a8a8" }}>
                        <T text={product.tagline} />
                      </p>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-2">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className="size-3.5"
                            style={{
                              fill: i < Math.floor(product.rating) ? "#c9a96e" : "transparent",
                              color: "#c9a96e",
                            }}
                          />
                        ))}
                      </div>
                      <span className="text-xs" style={{ color: "#a8a8a8" }}>
                        {product.rating} ({product.reviews} <T text="reviews" />)
                      </span>
                    </div>

                    {/* Benefits preview */}
                    <ul className="space-y-1.5">
                      {product.benefits.slice(0, 3).map((b) => (
                        <li key={b} className="flex items-start gap-2 text-xs" style={{ color: "#a8a8a8" }}>
                          <Check className="size-3.5 mt-0.5 shrink-0" style={{ color: "#c9a96e" }} />
                          <T text={b} />
                        </li>
                      ))}
                    </ul>

                    {/* Price */}
                    {product.price > 0 ? (
                      <div className="flex items-baseline gap-3 pt-1">
                        <span className="text-2xl font-bold text-white">
                          {product.currency === "PLN" || isShopifyStoreOffer(product.id)
                            ? formatPlnPrice(product.price, locale)
                            : "$" + product.price.toFixed(2)}
                        </span>
                        {product.compareAtPrice > 0 && (
                          <>
                            <span className="text-sm line-through" style={{ color: "#a8a8a8" }}>
                              ${product.compareAtPrice.toFixed(2)}
                            </span>
                            <span className="text-xs font-semibold px-2 py-0.5 rounded" style={{ background: "rgb(201 169 110 / 0.15)", color: "#c9a96e" }}>
                              -{Math.round((1 - product.price / product.compareAtPrice) * 100)}%
                            </span>
                          </>
                        )}
                      </div>
                    ) : (
                      <div className="pt-1 text-sm font-semibold" style={{ color: "#c9a96e" }}>
                        <T text="Curated buying guide" />
                      </div>
                    )}

                    <div
                      className="w-full text-center py-3 rounded-xl text-sm font-semibold text-black transition-opacity group-hover:opacity-90"
                      style={{ background: "#c9a96e" }}
                    >
                      <T text={product.price > 0 ? "Buy Now →" : "Open Checklist →"} />
                    </div>
                  </div>
                </>
              );

              return (
                <LocalizedLink
                  key={product.id}
                  href={detailsHref}
                  className={cardClassName}
                  style={cardStyle}
                >
                  {cardContent}
                </LocalizedLink>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Trust bar */}
      <section className="border-t border-white/10 py-12 px-4">
        <Container>
          <p
            className="text-center text-lg font-medium mb-8"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", color: "#fff" }}
          >
            <T text="How to choose emergency gear" />
          </p>
          <div className="grid gap-6 md:grid-cols-3 text-center">
            {[
              { stat: "72 h", label: "Start with supplies for the first 72 hours" },
              { stat: "3", label: "Cover water, light and communication first" },
              { stat: "1", label: "Check the seller's terms before ordering" },
            ].map(({ stat, label }) => (
              <div key={stat} className="space-y-1">
                <p className="text-3xl font-bold" style={{ color: "#c9a96e" }}>{stat}</p>
                <p className="text-sm" style={{ color: "#a8a8a8" }}>
                  <T text={label} />
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
