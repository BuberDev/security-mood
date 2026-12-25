import type { Metadata } from "next";

import { Container } from "@/components/container";
import { LocalizedLink } from "@/components/localized-link";
import { Section } from "@/components/section";
import { getRequestLocale } from "@/lib/i18n/request";
import { localizePathname } from "@/lib/i18n/path";
import { buildPageMetadata } from "@/lib/page-metadata";
import { breadcrumbLabels, generateBreadcrumbsJsonLd, toAbsoluteUrl, toJsonLd } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  return buildPageMetadata({
    locale,
    path: "/about",
    title: locale === "pl" ? "O nas – kim jest Security Mood" : "About Security Mood",
    description:
      locale === "pl"
        ? "Security Mood to poradniki i wybrane produkty do ochrony domu, bezpieczeństwa osobistego, prywatności cyfrowej i przygotowania awaryjnego. Poznaj zasady redakcji i kontakt."
        : "Security Mood publishes guides and selected products for home security, personal safety, digital privacy and emergency preparedness. Learn about our editorial approach and contact.",
  });
}

export default async function AboutPage() {
  const locale = await getRequestLocale();
  const pl = locale === "pl";
  const pageUrl = toAbsoluteUrl(localizePathname("/about", locale));

  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": pageUrl,
    url: pageUrl,
    name: pl ? "O nas – Security Mood" : "About Security Mood",
    inLanguage: locale,
    about: { "@id": toAbsoluteUrl("/#organization") },
    publisher: { "@id": toAbsoluteUrl("/#organization") },
  };

  const breadcrumbsJsonLd = generateBreadcrumbsJsonLd(
    [
      { name: breadcrumbLabels.home[locale], item: "/" },
      { name: breadcrumbLabels.about[locale], item: "/about" },
    ],
    locale
  );

  const sections = pl
    ? [
        {
          title: "Czym jest Security Mood",
          body: "Security Mood to serwis z praktycznymi poradnikami i wybranymi produktami dotyczącymi ochrony domu, bezpieczeństwa osobistego, prywatności cyfrowej i przygotowania na sytuacje awaryjne. Publikujemy treści po polsku i po angielsku. Nasze hasło to „Bądź gotowy. Bądź bezpieczny”.",
        },
        {
          title: "Jak przygotowujemy poradniki",
          body: "Nowsze poradniki opieramy na publicznych źródłach, m.in. gov.pl, CERT Polska, CISA, Ready.gov i FTC. Przy każdym takim artykule podajemy źródła, datę publikacji i aktualizacji oraz krótką odpowiedź na główne pytanie. Nie publikujemy zmyślonych statystyk ani obietnic stuprocentowej ochrony.",
        },
        {
          title: "Jak działają linki do produktów",
          body: "Większość przycisków zakupu prowadzi do ofert sprzedawców zewnętrznych, głównie Amazon, przez linki partnerskie. Security Mood może otrzymać prowizję od zakupu, bez dodatkowych kosztów dla kupującego. Ceny, dostępność, dostawę i zwroty określa sprzedawca.",
        },
        {
          title: "Kontakt",
          body: "Napisz do nas: hello@securitymood.com. Chętnie przyjmiemy uwagi dotyczące treści, błędów lub nieaktualnych informacji.",
        },
      ]
    : [
        {
          title: "What Security Mood is",
          body: "Security Mood is a site with practical guides and selected products for home security, personal safety, digital privacy and emergency preparedness. We publish in Polish and English. Our motto is “Be prepared. Be safe.”",
        },
        {
          title: "How we prepare guides",
          body: "Our newer guides are based on public sources such as gov.pl, CERT Polska, CISA, Ready.gov and the FTC. Each of those articles lists its sources, publication and update dates, and a short answer to the main question. We do not publish invented statistics or promises of complete protection.",
        },
        {
          title: "How product links work",
          body: "Most buy buttons lead to third-party sellers, mainly Amazon, through affiliate links. Security Mood may earn a commission on purchases at no extra cost to the buyer. Prices, availability, shipping and returns are set by the seller.",
        },
        {
          title: "Contact",
          body: "Write to us at hello@securitymood.com. We welcome comments about our content, errors or outdated information.",
        },
      ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(aboutJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(breadcrumbsJsonLd) }} />
      <Section className="pt-16 md:pt-20">
        <Container>
          <article className="mx-auto max-w-3xl">
            <p className="text-xs uppercase tracking-[0.2em] text-accent-gold">{pl ? "O nas" : "About"}</p>
            <h1 className="mt-3 font-heading text-4xl leading-tight sm:text-5xl">
              {pl ? "O Security Mood" : "About Security Mood"}
            </h1>
            {sections.map((section) => (
              <section key={section.title} className="mt-10">
                <h2 className="font-heading text-2xl">{section.title}</h2>
                <p className="mt-3 text-base leading-relaxed text-text-secondary">{section.body}</p>
              </section>
            ))}
            <p className="mt-10 text-sm text-text-secondary">
              <LocalizedLink href="/blog" className="text-accent-gold hover:text-text-primary">
                {pl ? "Przejdź do poradników →" : "Browse the guides →"}
              </LocalizedLink>
            </p>
          </article>
        </Container>
      </Section>
    </>
  );
}
