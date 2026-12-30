import type { Metadata } from "next";

import { Container } from "@/components/container";
import { CTAButton } from "@/components/cta-button";
import { Heading } from "@/components/heading";
import { InlineCtaPanel } from "@/components/inline-cta-panel";
import { ProductCard } from "@/components/product-card";
import { Section } from "@/components/section";
import { T } from "@/components/translated-text";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getRequestLocale } from "@/lib/i18n/request";

import { breadcrumbLabels, generateBreadcrumbsJsonLd, localizedAbsoluteUrl, toAbsoluteUrl, toJsonLd } from "@/lib/seo";
import { getCategoryById, getFavoritesCollections, siteMeta } from "@/lib/site-data";
import { shopCategories } from "@/lib/shop-categories";
import { LocalizedLink } from "@/components/localized-link";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();

  return buildPageMetadata({
    locale,
    path: "/favorites",
    title:
      locale === "pl"
        ? "Produkty do ochrony domu, bezpieczeństwa i przygotowania awaryjnego"
        : "Home Security, Safety & Emergency Preparedness Products",
    description:
      locale === "pl"
        ? "Wybrane produkty: alarmy na okna i drzwi, blokady drzwi, alarm osobisty, plecak antykradzieżowy, torba Faradaya, portfel RFID, radio awaryjne i stacja zasilania."
        : "Selected products: window and door alarms, door bars, personal alarms, anti-theft backpacks, Faraday bags, RFID wallets, emergency radios and power stations.",
    keywords: ["preparedness favorites", "amazon security finds", "operational essentials", "travel safety gear", ...siteMeta.keywords],
  });
}

export default async function FavoritesPage() {
  const locale = await getRequestLocale();
  const collections = getFavoritesCollections();
  const quickStartRoutes = [
    {
      label: "Crisis Prep",
      title: "Crisis readiness kit",
      description: "Start with the 72-hour essentials and backup power layers first.",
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
      description: "Add the door, window, and backup power upgrades for indoor readiness.",
      href: "/landing/shelter-in-place-kit",
    },
  ];

  const breadcrumbsJsonLd = generateBreadcrumbsJsonLd([
    { name: breadcrumbLabels.home[locale], item: "/" },
    { name: breadcrumbLabels.favorites[locale], item: "/favorites" },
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

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Shop the Pinterest Feed",
    description: "Curated collections of home security, privacy, and emergency readiness products.",
    url: localizedAbsoluteUrl("/favorites", locale),
    hasPart: collections.flatMap((col) =>
      col.products.map((p) => ({
        "@type": "Product",
        name: p.name,
        url: localizedAbsoluteUrl(`/favorites/${p.id}`, locale),
        image: toAbsoluteUrl(p.image),
      }))
    ),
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
        dangerouslySetInnerHTML={{ __html: toJsonLd(collectionJsonLd) }}
      />
      <Section className="border-b border-white/10 pb-12 pt-16 md:pt-20">
        <Container>
          <Heading
            eyebrow="Shop Favorites"
            title="Home security, safety and emergency preparedness products"
            description="Window and door alarms, door security bars, personal alarms, anti-theft backpacks, Faraday bags, RFID wallets, emergency radios and power stations, grouped by use."
            as="h1"
          />

          <div className="mt-8 max-w-3xl space-y-4 text-base leading-relaxed text-text-secondary">
            {locale === "pl" ? (
              <>
                <p>
                  Ta strona zbiera produkty Security Mood do ochrony domu i bezpieczeństwa osobistego. Znajdziesz tu alarm na okno i drzwi KERUI 90 dB, blokadę drzwi, alarm osobisty 130 dB, przenośny sejf z linką oraz detektor ukrytych kamer Baseus.
                </p>
                <p>
                  Każda karta prowadzi do strony produktu z opisem, ograniczeniami i ceną ze sklepu, jeśli produkt jest w ofercie Security Mood. Kategorie zakupowe pomagają porównać alarmy, zamki, kamery i sejfy bez przechodzenia od razu do sprzedawcy.
                </p>
              </>
            ) : (
              <>
                <p>
                  This page lists Security Mood products for home security and personal safety. You will find the KERUI 90 dB window and door alarm, a door barricade, a 130 dB personal alarm, a portable safe with cable and the Baseus hidden camera detector.
                </p>
                <p>
                  Each card opens a product page with usage notes, limitations and the store price when the item is sold by Security Mood. Buying categories help you compare alarms, locks, cameras and safes before you leave for the seller.
                </p>
              </>
            )}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {shopCategories.map((category) => (
              <LocalizedLink
                key={category.id}
                href={`/categories/${category.id}`}
                className="rounded-full border border-white/15 px-4 py-2 text-sm text-text-primary hover:border-accent-gold hover:text-accent-gold"
              >
                {category.h1[locale]}
              </LocalizedLink>
            ))}
            <LocalizedLink
              href="/favorites/window-alarm-kit"
              className="rounded-full border border-accent-gold/40 px-4 py-2 text-sm text-accent-gold hover:text-text-primary"
            >
              {locale === "pl" ? "Alarm na okno i drzwi KERUI" : "KERUI window and door alarm"}
            </LocalizedLink>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <CTAButton href="/landing" label="Shop by Need" variant="secondary" />
            <CTAButton href="/" label="Back to Home" variant="ghost" />
          </div>

          <InlineCtaPanel
            className="mt-10"
            eyebrow="Pinterest Favorites"
            title="Pick one routine, shop the essentials, and start your reset tonight"
            description="We focus on quality over quantity. Start with the collection that matches your immediate goal and move into a landing page that answers the exact emergency or security intent."
            primaryHref="/landing"
            primaryLabel="See Landing Pages"
            secondaryHref="/blog"
            secondaryLabel="See Routine Guides"
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {quickStartRoutes.map((route) => (
              <Card key={route.label} className="border-white/12 bg-white/[0.02] p-6">
                <p className="text-xs uppercase tracking-[0.18em] text-accent-gold">
                  <T text={route.label} />
                </p>
                <h3 className="mt-3 font-heading text-2xl text-text-primary">
                  <T text={route.title} />
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                  <T text={route.description} />
                </p>
                <div className="mt-5">
                  <CTAButton href={route.href} label="Open this path" />
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {collections.map((collection, collectionIndex) => {
        const category = getCategoryById(collection.categoryId);

        return (
          <Section
            key={collection.id}
            className={collectionIndex % 2 === 0 ? "atmosphere-surface [content-visibility:auto] [contain-intrinsic-size:1px_1200px]" : "[content-visibility:auto] [contain-intrinsic-size:1px_1200px]"}
          >
            <Container>
              <div className="mb-8 max-w-3xl space-y-4">
                {category ? (
                  <Badge>
                    <T text={category.name} />
                  </Badge>
                ) : null}
                <h2 className="font-heading text-3xl leading-tight md:text-4xl">
                  <T text={collection.title} />
                </h2>
                <p className="leading-relaxed text-text-secondary">
                  <T text={collection.description} />
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {collection.products.map((product) => (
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
        );
      })}
    </>
  );
}
