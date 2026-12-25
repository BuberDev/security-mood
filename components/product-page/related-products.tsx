import { getRequestLocale } from "@/lib/i18n/request";
import { translateText } from "@/lib/i18n/messages";
import Image from "next/image";

import { Container } from "@/components/container";
import { LocalizedLink } from "@/components/localized-link";
import { Section } from "@/components/section";
import { T } from "@/components/translated-text";
import { Button } from "@/components/ui/button";
import { getAffiliateRoute } from "@/lib/affiliate";
import { getCommerceCtaLabel } from "@/lib/commerce";
import type { Product } from "@/lib/site-data";

type RelatedProductsProps = {
  products: Product[];
};

export async function RelatedProducts({ products }: RelatedProductsProps) {
  const locale = await getRequestLocale();
  if (products.length === 0) {
    return null;
  }

  return (
    <Section className="[content-visibility:auto] [contain-intrinsic-size:1px_920px]">
      <Container>
        <div className="mb-10 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.2em] text-accent-gold"><T text="You May Also Like" /></p>
          <h2 className="mt-3 font-heading text-3xl leading-tight sm:text-4xl"><T text="Related products worth comparing" /></h2>
          <p className="mt-3 text-base leading-relaxed text-text-secondary">
            <T text="Similar products from the same category to compare before you choose." />
          </p>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4" aria-label="Related products">
          {products.map((product) => (
            <li
              key={product.id}
              className="overflow-hidden rounded-3xl border border-white/12 bg-white/[0.02] transition-all duration-300 hover:-translate-y-1 hover:border-accent-gold/45"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={product.image}
                  alt={translateText(locale, product.imageAlt)}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  className="object-top object-cover"
                />
              </div>

              <div className="space-y-4 p-5">
                <h3 className="font-heading text-2xl leading-tight"><T text={product.name} /></h3>
                <p className="text-sm leading-relaxed text-text-secondary"><T text={product.benefit} /></p>

                <div className="space-y-2">
                  <Button asChild size="sm" variant="secondary" className="w-full">
                    <LocalizedLink href={`/favorites/${product.id}`}>
                      <T text="View details" />
                    </LocalizedLink>
                  </Button>
                  <a
                    href={getAffiliateRoute(product.id, "related-products")}
                    target="_blank"
                    rel="noopener noreferrer sponsored"
                    className="inline-flex text-xs uppercase tracking-[0.14em] text-text-secondary transition-colors hover:text-accent-gold"
                  >
                    {translateText(locale, getCommerceCtaLabel(product))}
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
