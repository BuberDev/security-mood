import { LocalizedLink } from "@/components/localized-link";
import { getProductSeo } from "@/lib/product-seo";
import { getShopCategoriesForArticle } from "@/lib/shop-categories";
import { getProductById } from "@/lib/site-data";
import { translateText } from "@/lib/i18n/messages";
import type { Locale } from "@/lib/i18n/config";

type RelatedCommerceBlockProps = {
  locale: Locale;
  categoryId?: string;
  productIds?: string[];
  slug?: string;
};

export function RelatedCommerceBlock({ locale, categoryId, productIds = [], slug }: RelatedCommerceBlockProps) {
  const categories = getShopCategoriesForArticle({ categoryId, productIds, slug });
  const products = [...new Set(productIds)]
    .map((id) => getProductById(id))
    .filter((product): product is NonNullable<typeof product> => Boolean(product))
    .slice(0, 4);

  if (categories.length === 0 && products.length === 0) {
    return null;
  }

  return (
    <aside className="mt-12 rounded-3xl border border-white/12 bg-white/[0.02] p-6 md:p-8">
      <h2 className="font-heading text-3xl text-text-primary">
        {locale === "pl" ? "Powiązane produkty i kategorie" : "Related products and categories"}
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-text-secondary">
        {locale === "pl"
          ? "Przejdź do kart produktów i kategorii zakupowych dopasowanych do tematu tego poradnika."
          : "Open the product pages and buying categories that match the topic of this guide."}
      </p>

      {categories.length > 0 ? (
        <div className="mt-6">
          <p className="text-xs uppercase tracking-[0.16em] text-accent-gold">
            {locale === "pl" ? "Kategorie" : "Categories"}
          </p>
          <ul className="mt-3 flex flex-wrap gap-3">
            {categories.map((category) => (
              <li key={category.id}>
                <LocalizedLink
                  href={`/categories/${category.id}`}
                  className="inline-flex rounded-full border border-white/15 px-4 py-2 text-sm text-text-primary hover:border-accent-gold hover:text-accent-gold"
                >
                  {category.h1[locale]}
                </LocalizedLink>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {products.length > 0 ? (
        <div className="mt-6">
          <p className="text-xs uppercase tracking-[0.16em] text-accent-gold">
            {locale === "pl" ? "Produkty" : "Products"}
          </p>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {products.map((product) => (
              <li key={product.id}>
                <LocalizedLink
                  href={`/favorites/${product.id}`}
                  className="block rounded-2xl border border-white/10 px-4 py-3 text-sm text-text-primary hover:border-accent-gold/50"
                >
                  {getProductSeo(product.id)?.name[locale] ?? translateText(locale, product.name)}
                </LocalizedLink>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </aside>
  );
}
