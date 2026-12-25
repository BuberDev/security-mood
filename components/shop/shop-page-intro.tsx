import { ArrowRight } from "lucide-react";

import { Container } from "@/components/container";
import { LocalizedLink } from "@/components/localized-link";
import { Section } from "@/components/section";
import { getEditorialArticle } from "@/lib/editorial-articles";
import type { Locale } from "@/lib/i18n/config";
import { translateText } from "@/lib/i18n/messages";
import { shopPageSeo } from "@/lib/product-seo";
import { articles, landingPages } from "@/lib/site-data";

function guideInfo(slug: string, locale: Locale) {
  const editorial = getEditorialArticle(slug);
  if (editorial) return { href: `/blog/${slug}`, title: editorial.locales[locale].title };
  const article = articles.find((item) => item.slug === slug);
  if (article) return { href: `/blog/${slug}`, title: translateText(locale, article.title) };
  const landing = landingPages.find((item) => item.slug === slug);
  if (landing) return { href: `/landing/${slug}`, title: translateText(locale, landing.title) };
  return null;
}

export function ShopPageIntro({ productId, locale }: { productId: string; locale: Locale }) {
  const seo = shopPageSeo[productId];
  if (!seo) return null;
  const pl = locale === "pl";
  const guides = seo.guides.map((slug) => guideInfo(slug, locale)).filter((g) => g !== null);

  return (
    <Section className="border-t border-white/10">
      <Container>
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl leading-tight">{pl ? `${seo.name.pl}: najważniejsze informacje` : `${seo.name.en}: key information`}</h2>
          <p className="mt-4 text-base leading-relaxed text-text-secondary">{seo.intro[locale]}</p>
          {guides.length > 0 ? (
            <ul className="mt-6 space-y-3">
              {guides.map((guide) => (
                <li key={guide.href}>
                  <LocalizedLink href={guide.href} className="inline-flex items-start gap-2 text-sm text-accent-gold hover:text-text-primary">
                    <ArrowRight className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    <span>{guide.title}</span>
                  </LocalizedLink>
                </li>
              ))}
            </ul>
          ) : null}
          <p className="mt-6 text-sm text-text-secondary">
            <LocalizedLink href="/shop" className="underline underline-offset-4 hover:text-text-primary">{pl ? "Wróć do sklepu" : "Back to the shop"}</LocalizedLink>
            {" · "}
            <LocalizedLink href="/favorites" className="underline underline-offset-4 hover:text-text-primary">{pl ? "Wszystkie produkty" : "All products"}</LocalizedLink>
          </p>
        </div>
      </Container>
    </Section>
  );
}
