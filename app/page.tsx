import type { Metadata } from "next";
import { ShieldCheck, Sparkles, TrendingUp } from "lucide-react";

import { ArticleCard } from "@/components/article-card";
import { CategoryCard } from "@/components/category-card";
import { Container } from "@/components/container";
import { CTAButton } from "@/components/cta-button";
import { T } from "@/components/translated-text";
import { Card } from "@/components/ui/card";
import { Heading } from "@/components/heading";
import { InlineCtaPanel } from "@/components/inline-cta-panel";
import { LandingPageCard } from "@/components/landing-page-card";
import { LocalizedLink } from "@/components/localized-link";
import { FadeIn } from "@/components/motion/fade-in";
import { NewsletterBlock } from "@/components/newsletter-block";
import { ProductCard } from "@/components/product-card";
import { RoutineSection } from "@/components/sections/routine-section";
import { TopPicksSection } from "@/components/sections/top-picks-section";
import { PremiumProductsSection } from "@/components/sections/premium-products-section";
import { Section } from "@/components/section";
import { Badge } from "@/components/ui/badge";
import { Radar, IconContainer } from "@/components/ui/radar-effect";
import { HiShieldCheck, HiLockClosed } from "react-icons/hi";
import { AiFillSafetyCertificate } from "react-icons/ai";
import { BsShieldLockFill, BsFingerprint } from "react-icons/bs";
import { RiServerFill } from "react-icons/ri";
import { DeferredEarth } from "@/components/deferred-earth";
import { buildPageMetadata } from "@/lib/page-metadata";
import { getRequestLocale } from "@/lib/i18n/request";

import { breadcrumbLabels, generateBreadcrumbsJsonLd, localizedAbsoluteUrl, toAbsoluteUrl, toJsonLd } from "@/lib/seo";
import { categories, getAmazonFavorites, getFeaturedArticles, getLandingPages, siteMeta } from "@/lib/site-data";
import { shopCategories } from "@/lib/shop-categories";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();

  return buildPageMetadata({
    locale,
    path: "/",
    title:
      locale === "pl"
        ? "Ochrona domu, alarmy i przygotowanie na awarie"
        : "Home Security, Personal Safety & Preparedness",
    description:
      locale === "pl"
        ? "Alarmy na okna i drzwi, blokady drzwi, alarmy osobiste, torby Faradaya, zestawy ewakuacyjne i poradniki, jak przygotować dom i rodzinę na awarie."
        : "Window and door alarms, door bars, personal alarms, Faraday bags, evacuation kits and practical guides to prepare your home and family for emergencies.",
    keywords: [...siteMeta.keywords, ...siteMeta.plKeywords],
  });
}

const trustSignals = [
  {
    label: "Preparedness Kits",
    value: "72-Hour",
    icon: Sparkles,
  },
  {
    label: "Gear Confidence",
    value: "4.9/5",
    icon: ShieldCheck,
  },
  {
    label: "Actionable Layers",
    value: "3 Steps",
    icon: TrendingUp,
  },
];

export default async function HomePage() {
  const locale = await getRequestLocale();
  const featuredArticles = getFeaturedArticles();
  const favorites = getAmazonFavorites();
  const landingPages = getLandingPages();
  const quickStartRoutes = [
    {
      label: "Renters",
      title: "Apartment-friendly home security",
      description: "Start with renter-safe upgrades, window protection, and low-friction security layers.",
      href: "/landing/home-security-renters",
    },
    {
      label: "Homeowners",
      title: "Full crisis readiness kit",
      description: "Build a stronger baseline with blackout prep, water, power, and home defense layers.",
      href: "/landing/crisis-readiness-kit",
    },
    {
      label: "Families",
      title: "Shelter-in-place plan",
      description: "Get the essentials for long-duration readiness, evacuation, and household coordination.",
      href: "/landing/shelter-in-place-kit",
    },
  ];
  const crisisPages = landingPages.filter((page) =>
    ["crisis-readiness-kit", "bug-out-bag-essentials", "shelter-in-place-kit"].includes(page.slug)
  );
  const otherPages = landingPages.filter((page) => !crisisPages.some((crisisPage) => crisisPage.slug === page.slug));

  const breadcrumbsJsonLd = generateBreadcrumbsJsonLd([
    { name: breadcrumbLabels.home[locale], item: "/" },
  ], locale);

  const homeJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": toAbsoluteUrl("/#organization"),
        name: siteMeta.name,
        url: localizedAbsoluteUrl("/", locale),
        logo: {
          "@type": "ImageObject",
          url: toAbsoluteUrl("/security_mood_logo.png"),
          width: 600,
          height: 600,
        },
        sameAs: [
          "https://pinterest.com/securitymood",
          "https://instagram.com/securitymood",
        ],
      },
      {
        "@type": "WebSite",
        "@id": toAbsoluteUrl("/#website"),
        name: siteMeta.name,
        url: localizedAbsoluteUrl("/", locale),
        description: siteMeta.description,
        publisher: { "@id": toAbsoluteUrl("/#organization") },
        inLanguage: locale,
      },
      {
        "@type": "ItemList",
        name: "Featured Security Guides",
        description: "Latest guides for home security, privacy, and emergency readiness.",
        itemListElement: featuredArticles.map((article, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: localizedAbsoluteUrl(`/blog/${article.slug}`, locale),
          name: article.title,
        })),
      },
      {
        "@type": "ItemList",
        name: "Quick Start Paths",
        description: "Fast routes to the most relevant preparedness landing pages.",
        itemListElement: quickStartRoutes.map((route, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: localizedAbsoluteUrl(route.href, locale),
          name: route.title,
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbsJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toJsonLd(homeJsonLd) }}
      />
      {/* -mt pulls the hero behind the header, pt compensates to keep text centered */}
      <section className="relative isolate min-h-[100vh] -mt-[4.5rem] md:-mt-[6rem] pt-[4.5rem] md:pt-[6rem] overflow-hidden border-b border-white/10 bg-[#000000]">
        
        {/* Full-width Ambient Radar Background */}
        <div className="absolute inset-0 z-0 flex items-center justify-center opacity-60 pointer-events-none overflow-hidden">
          <Radar className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-[2.5] md:scale-[3.5]" />
          
          <div className="absolute top-[15%] left-[10%] md:left-[20%]">
            <IconContainer text="Threat Detection" delay={0.2} icon={<HiShieldCheck className="h-8 w-8 text-amber-500" />} />
          </div>
          <div className="absolute top-[20%] right-[10%] md:right-[20%]">
            <IconContainer delay={0.4} text="Access Control" icon={<BsFingerprint className="h-8 w-8 text-amber-500" />} />
          </div>
          <div className="absolute bottom-[20%] left-[15%] md:left-[25%]">
            <IconContainer text="Data Encryption" delay={0.3} icon={<BsShieldLockFill className="h-8 w-8 text-amber-500" />} />
          </div>
          <div className="absolute bottom-[25%] right-[15%] md:right-[25%]">
            <IconContainer text="Server Hardening" delay={0.5} icon={<RiServerFill className="h-8 w-8 text-amber-500" />} />
          </div>
          <div className="absolute top-[50%] left-[5%] hidden md:block">
            <IconContainer text="Zero Trust" delay={0.6} icon={<HiLockClosed className="h-8 w-8 text-amber-500" />} />
          </div>
          <div className="absolute top-[60%] right-[5%] hidden md:block">
            <IconContainer text="Vulnerability Scans" delay={0.8} icon={<AiFillSafetyCertificate className="h-8 w-8 text-amber-500" />} />
          </div>
        </div>

        {/* Foreground Content — Split Layout */}
        <Container className="relative z-10 flex flex-col lg:flex-row min-h-[90vh] items-center justify-center lg:justify-start pt-32 pb-16 lg:py-20">
          
          {/* Left — Text Content */}
          <div className="w-full lg:w-[50%] xl:w-[45%] relative z-10">
            {/* Massive soft black blob behind text to absorb background radar and ensure 100% contrast */}
            <div className="absolute top-1/2 left-1/2 lg:left-0 -translate-x-1/2 lg:translate-x-[-20%] -translate-y-1/2 w-[150vw] h-[70vh] lg:w-[800px] lg:h-[600px] bg-black/90 blur-[100px] rounded-full pointer-events-none -z-10" />
            
            <FadeIn immediate className="flex flex-col items-center text-center lg:items-start lg:text-left space-y-7 pointer-events-auto max-w-xl xl:max-w-2xl mx-auto lg:mx-0">
              <Badge className="bg-amber-500/10 border-amber-500/20 text-amber-500 px-4 py-1.5 backdrop-blur-md uppercase tracking-widest text-xs shadow-[0_0_20px_rgba(0,0,0,0.8)]">
                <T text="Crisis-Ready Affiliate Guides" />
              </Badge>

              <h1
                className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-7xl xl:text-8xl leading-[1.05] text-white font-medium relative z-10"
                style={{ textShadow: "0 0 40px rgba(0,0,0,1), 0 0 20px rgba(0,0,0,1), 0 4px 8px rgba(0,0,0,0.8)" }}
              >
                <span className="mb-4 block font-sans text-sm font-semibold uppercase tracking-[0.18em] text-amber-400 sm:text-base">
                  {locale === "pl"
                    ? "Security Mood: alarmy, blokady drzwi i ochrona domu"
                    : "Security Mood: alarms, door locks and home security"}
                </span>
                <T text="Be Prepared" /> <br className="hidden sm:block" />
                <span className="text-slate-200"><T text="Be Safe." /></span>
              </h1>

              <p
                className="max-w-xl text-lg md:text-xl text-white/95 leading-relaxed relative z-10 font-medium"
                style={{ textShadow: "0 0 20px rgba(0,0,0,1), 0 2px 4px rgba(0,0,0,0.8)" }}
              >
                <T text="Layer your home security and prepare for the unexpected with battle-tested gear. No noise, just the absolute essentials." />
              </p>
              
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                <CTAButton href="/landing/crisis-readiness-kit" label="Start Crisis Prep" />
                <CTAButton href="/landing" label="View Prep Kits" variant="secondary" />
              </div>
            </FadeIn>
          </div>

          {/* Globe (Unified for both Mobile & Desktop to prevent resize vanishing) */}
          <FadeIn immediate delay={0.2} className="relative w-full mt-10 md:mt-16 flex items-center justify-center pointer-events-auto z-0 lg:absolute lg:right-[-8%] xl:right-[-5%] lg:top-1/2 lg:-translate-y-1/2 lg:w-[55%] lg:mt-0 max-w-[500px] lg:max-w-[850px] aspect-square">
            <div className="relative w-full h-full">
              <div className="absolute inset-0 rounded-full bg-amber-500/[0.06] blur-3xl scale-110" />
              <DeferredEarth className="relative z-10 w-full h-full" />
            </div>
          </FadeIn>

        </Container>
      </section>

      <Section className="border-b border-white/10 py-12 md:py-16">
        <Container>
          <Heading
            eyebrow={locale === "pl" ? "Ochrona domu i bezpieczeństwo osobiste" : "Home security and personal safety"}
            title={
              locale === "pl"
                ? "Alarm na okno i drzwi, blokada drzwi, sejf i detektor kamer"
                : "Window alarms, door bars, safes and camera detectors"
            }
            description={
              locale === "pl"
                ? "Security Mood zbiera produkty pod konkretne zakupy: alarm do mieszkania, blokadę drzwi antywłamaniową, sejf domowy, detektor ukrytych kamer i alarm osobisty. Poniżej są kategorie z kartami produktów i poradnikami."
                : "Security Mood groups products around specific purchases: apartment alarms, door barricade locks, home safes, hidden camera detectors and personal alarms. The categories below link to product pages and guides."
            }
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {shopCategories.map((category) => (
              <LocalizedLink
                key={category.id}
                href={`/categories/${category.id}`}
                className="rounded-2xl border border-white/12 bg-white/[0.02] p-5 transition-colors hover:border-accent-gold/50"
              >
                <h3 className="font-heading text-2xl text-text-primary">{category.h1[locale]}</h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">{category.description[locale]}</p>
              </LocalizedLink>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-base leading-relaxed text-text-secondary">
            {locale === "pl" ? (
              <>
                Szukasz alarmu na okno i drzwi? Zobacz{" "}
                <LocalizedLink href="/favorites/window-alarm-kit" className="text-accent-gold hover:text-text-primary">
                  alarm KERUI 90 dB w zestawie 2 sztuk
                </LocalizedLink>
                {" "}albo przejdź do{" "}
                <LocalizedLink href="/favorites" className="text-accent-gold hover:text-text-primary">
                  pełnej listy produktów
                </LocalizedLink>
                .
              </>
            ) : (
              <>
                Looking for a window and door alarm? See the{" "}
                <LocalizedLink href="/favorites/window-alarm-kit" className="text-accent-gold hover:text-text-primary">
                  KERUI 90 dB 2-pack
                </LocalizedLink>
                {" "}or open the{" "}
                <LocalizedLink href="/favorites" className="text-accent-gold hover:text-text-primary">
                  full product list
                </LocalizedLink>
                .
              </>
            )}
          </p>
        </Container>
      </Section>

      <Section className="border-b border-white/10 py-8 md:py-10">
        <Container>
          <ul className="grid gap-3 md:grid-cols-3" aria-label="Trust signals">
            {trustSignals.map((item) => (
              <li key={item.label} className="rounded-2xl border border-white/12 bg-white/[0.02] px-4 py-4">
                <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.15em] text-accent-gold">
                  <item.icon className="size-4" aria-hidden="true" />
                  <T text={item.label} />
                </p>
                <p className="mt-2 text-2xl font-semibold text-text-primary">{item.value}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section className="border-b border-white/10 py-10 md:py-12">
        <Container>
          <Heading
            eyebrow="Choose Your Starting Point"
            title="Pick the path that matches your household"
            description="These quick routes reduce choice overload and send readers straight to the kit that fits their situation best."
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

      <Section className="[content-visibility:auto] [contain-intrinsic-size:1px_1000px]">
        <Container>
          <Heading
            eyebrow="Crisis Preparedness"
            title="Start with the 72-hour kit, then layer your home and vehicle readiness"
            description="These pages are the fastest path to practical preparedness: one page for the kit, one for the house, one for evacuation."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {crisisPages.map((page) => (
              <LandingPageCard key={page.slug} page={page} />
            ))}
          </div>

          <InlineCtaPanel
            className="mt-12"
            eyebrow="Most Important First"
            title="If you only build one thing this week, build the crisis kit first"
            description="A clear 72-hour plan, a home lockdown layer, and an evacuation bag are easier to buy when they are presented as a sequence."
            primaryHref="/landing/crisis-readiness-kit"
            primaryLabel="Open Crisis Kit"
            secondaryHref="/landing/bug-out-bag-essentials"
            secondaryLabel="Open Evacuation Kit"
          />
        </Container>
      </Section>

      <TopPicksSection />

      <PremiumProductsSection />

      <Section id="categories" className="[content-visibility:auto] [contain-intrinsic-size:1px_900px]">
        <Container>
          <Heading
            eyebrow="Operational Categories"
            title="Layer your defense with specialized gear and crisis-prep protocols"
            description="From perimeter hardening to blackout readiness and evacuation prep, our categories are structured for rapid response and practical clarity."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>

          <InlineCtaPanel
            className="mt-12"
            eyebrow="Initial Deployment?"
            title="Start with one protocol, then scale your gear as your needs grow"
            description="Strategic preparedness begins with a single layer. Benchmark your home with our audit guides and deploy gear only where gaps exist, especially before outages or disruptive events."
            primaryHref="/blog"
            primaryLabel="See Deployment Guides"
            secondaryHref="/favorites"
            secondaryLabel="Explore All Essentials"
          />
        </Container>
      </Section>

      <Section id="featured-articles" className="atmosphere-surface [content-visibility:auto] [contain-intrinsic-size:1px_1200px]">
        <Container>
          <Heading
            eyebrow="Operational Guides"
            title="Battle-tested guides for home security and crisis readiness"
            description="Exhaustive, high-performing protocols structured for blackouts, unrest, and everyday preparedness."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featuredArticles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </Container>
      </Section>

      <Section id="landing-pages" className="[content-visibility:auto] [contain-intrinsic-size:1px_900px]">
        <Container>
          <Heading
            eyebrow="Additional Prep Kits"
            title="Focused pages built to convert a specific preparedness need"
            description="These are the supporting pages to send search and Pinterest traffic to when you want a cleaner match between emergency intent, content, and purchase intent."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {otherPages.map((page) => (
              <LandingPageCard key={page.slug} page={page} />
            ))}
          </div>
        </Container>
      </Section>

      <RoutineSection />

      <Section id="amazon-favorites" className="[content-visibility:auto] [contain-intrinsic-size:1px_1200px]">
        <Container>
          <Heading
            eyebrow="Deployment-Ready Gear"
            title="Curated field essentials with proven readiness value"
            description="Professional-grade upgrades chosen for durability, effectiveness, and the fastest path to a more prepared home."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {favorites.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                compact
                urgencyOverride={index < 2 ? "High-demand essential" : undefined}
                detailsHref={`/favorites/${product.id}`}
              />
            ))}
          </div>

          <InlineCtaPanel
            className="mt-12"
            eyebrow="Prepare for tomorrow"
            title="Maintain your readiness momentum while essentials are in stock"
            description="Review your field kit now, compare deployment options, and secure your baseline before supply chains shift."
            primaryHref="/favorites"
            primaryLabel="Browse Gear Collections"
            secondaryHref="/blog"
            secondaryLabel="Review All Guides"
          />
        </Container>
      </Section>

      <NewsletterBlock />
    </>
  );
}
