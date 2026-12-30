import type { Metadata } from "next";

import { Container } from "@/components/container";
import { Heading } from "@/components/heading";
import { LocalizedLink } from "@/components/localized-link";
import { Section } from "@/components/section";
import { Card } from "@/components/ui/card";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getRequestLocale } from "@/lib/i18n/request";
import { breadcrumbLabels, generateBreadcrumbsJsonLd, localizedAbsoluteUrl, toJsonLd } from "@/lib/seo";
import { shopCategories } from "@/lib/shop-categories";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();

  return buildPageMetadata({
    locale,
    path: "/categories",
    title:
      locale === "pl"
        ? "Kategorie: alarmy, blokady drzwi, kamery, sejfy i alarmy osobiste"
        : "Categories: Alarms, Door Locks, Cameras, Safes and Personal Alarms",
    description:
      locale === "pl"
        ? "Wybierz kategorię zakupową: alarm na okno i drzwi, blokada drzwi antywłamaniowa, detektor ukrytych kamer, sejf domowy albo alarm osobisty."
        : "Choose a buying category: window and door alarms, door barricade locks, hidden camera detectors, home safes or personal alarms.",
  });
}

export default async function CategoriesIndexPage() {
  const locale = await getRequestLocale();
  const breadcrumbsJsonLd = generateBreadcrumbsJsonLd(
    [
      { name: breadcrumbLabels.home[locale], item: "/" },
      { name: breadcrumbLabels.categories[locale], item: "/categories" },
    ],
    locale
  );

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: locale === "pl" ? "Kategorie produktów Security Mood" : "Security Mood product categories",
    url: localizedAbsoluteUrl("/categories", locale),
    inLanguage: locale,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: shopCategories.map((category, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: localizedAbsoluteUrl(`/categories/${category.id}`, locale),
        name: category.h1[locale],
      })),
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbsJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(collectionJsonLd) }} />
      <Section className="border-b border-white/10 pb-12 pt-16 md:pt-20">
        <Container>
          <Heading
            as="h1"
            eyebrow={locale === "pl" ? "Kategorie zakupowe" : "Buying categories"}
            title={
              locale === "pl"
                ? "Alarmy, blokady drzwi, kamery, sejfy i alarmy osobiste"
                : "Alarms, door locks, cameras, safes and personal alarms"
            }
            description={
              locale === "pl"
                ? "Każda kategoria zbiera produkty pod konkretne zapytanie zakupowe. Wejdź na stronę kategorii, porównaj modele i przejdź do karty produktu."
                : "Each category groups products around a specific buying query. Open a category, compare models and continue to the product page."
            }
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {shopCategories.map((category) => (
              <Card key={category.id} className="border-white/12 bg-white/[0.02] p-6">
                <h2 className="font-heading text-2xl text-text-primary">{category.h1[locale]}</h2>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary">{category.description[locale]}</p>
                <LocalizedLink
                  href={`/categories/${category.id}`}
                  className="mt-5 inline-flex text-sm font-semibold text-accent-gold hover:text-text-primary"
                >
                  {locale === "pl" ? "Zobacz kategorię →" : "View category →"}
                </LocalizedLink>
              </Card>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
