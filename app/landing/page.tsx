import type { Metadata } from "next";

import { Container } from "@/components/container";
import { CTAButton } from "@/components/cta-button";
import { Heading } from "@/components/heading";
import { InlineCtaPanel } from "@/components/inline-cta-panel";
import { LandingPageCard } from "@/components/landing-page-card";
import { Section } from "@/components/section";
import { T } from "@/components/translated-text";
import { Card } from "@/components/ui/card";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getRequestLocale } from "@/lib/i18n/request";
import { breadcrumbLabels, generateBreadcrumbsJsonLd, toJsonLd } from "@/lib/seo";
import { getLandingPages } from "@/lib/site-data";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();

  return buildPageMetadata({
    locale,
    path: "/landing",
    title:
      locale === "pl"
        ? "Zestawy przygotowawcze: zestaw ewakuacyjny, 72h i ochrona domu"
        : "Prep Kits: Evacuation Bags, 72-Hour Kits & Home Security",
    description:
      locale === "pl"
        ? "Gotowe listy i zestawy: zestaw ewakuacyjny, plecak ewakuacyjny 72h, zestaw na 72 godziny w domu, wyposażenie awaryjne do samochodu i zabezpieczenia dla najemców."
        : "Ready-made lists and kits: evacuation bags, 72-hour bug out bags, shelter-in-place kits, car emergency kits and security upgrades for renters.",
  });
}

export default async function LandingIndexPage() {
  const locale = await getRequestLocale();
  const landingPages = getLandingPages();
  const priorityLandingOrder = [
    "crisis-readiness-kit",
    "bug-out-bag-essentials",
    "shelter-in-place-kit",
    "emergency-vehicle-kit",
    "power-outage-readiness",
    "blackout-home-security-plan",
    "home-security-renters",
    "travel-privacy-kit",
    "solo-travel-edc-safety",
  ];
  const sortedLandingPages = [...landingPages].sort((a, b) => {
    const aIndex = priorityLandingOrder.indexOf(a.slug);
    const bIndex = priorityLandingOrder.indexOf(b.slug);

    if (aIndex === -1 && bIndex === -1) {
      return a.title.localeCompare(b.title);
    }

    if (aIndex === -1) {
      return 1;
    }

    if (bIndex === -1) {
      return -1;
    }

    return aIndex - bIndex;
  });
  const quickStartRoutes = [
    {
      label: "Crisis Prep",
      title: "Crisis readiness kit",
      description: "Start with 72-hour essentials, backup power, and home readiness layers.",
      href: "/landing/crisis-readiness-kit",
    },
    {
      label: "Evacuation",
      title: "Bug out bag essentials",
      description: "Build the first bag fast with water, warmth, and communication basics.",
      href: "/landing/bug-out-bag-essentials",
    },
    {
      label: "Home Lockdown",
      title: "Shelter-in-place kit",
      description: "Strengthen the home with door, window, and backup power upgrades.",
      href: "/landing/shelter-in-place-kit",
    },
  ];

  const breadcrumbsJsonLd = generateBreadcrumbsJsonLd([
    { name: breadcrumbLabels.home[locale], item: "/" },
    { name: breadcrumbLabels.landing[locale], item: "/landing" },
  ], locale);
  const quickStartJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Quick Start Preparedness Paths",
    description: "Fast entry points for the highest-intent preparedness landing pages.",
    itemListElement: quickStartRoutes.map((route, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: route.href,
      name: route.title,
    })),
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
      <Section className="border-b border-white/10 pb-14 pt-16 md:pt-20">
        <Container>
          <Heading
            eyebrow="Preparedness Pages"
            title="Preparedness kits and checklists"
            description="Evacuation bags, 72-hour kits, shelter-in-place supplies, car emergency kits and renter-friendly security upgrades, each on its own page."
            as="h1"
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {quickStartRoutes.map((route) => (
              <Card key={route.label} className="border-white/12 bg-white/[0.02] p-6">
                <p className="text-xs uppercase tracking-[0.18em] text-accent-gold"><T text={route.label} /></p>
                <h3 className="mt-3 font-heading text-2xl text-text-primary"><T text={route.title} /></h3>
                <p className="mt-3 text-sm leading-relaxed text-text-secondary"><T text={route.description} /></p>
                <div className="mt-5">
                  <CTAButton href={route.href} label="Open this path" />
                </div>
              </Card>
            ))}
          </div>

          <InlineCtaPanel
            className="mt-10"
            eyebrow="Why these pages work"
            title="A narrow emergency intent is easier to monetize than a broad audience"
            description="People searching for blackout prep or crisis readiness usually want one quick answer. These pages match that expectation with focused product bundles, supporting guides, and clear shopping paths."
            primaryHref="/favorites"
            primaryLabel="Browse All Favorites"
            secondaryHref="/blog"
            secondaryLabel="Read All Guides"
          />
        </Container>
      </Section>

      <Section>
        <Container>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {sortedLandingPages.map((page) => (
              <LandingPageCard key={page.slug} page={page} />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
