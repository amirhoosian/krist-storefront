'use client';

import { useLocale } from '@/components/providers/theme-locale-provider';
import { ProductCard } from '@/components/product-card';
import { products, type Product } from '@/data/products';

const curatedBestsellerProducts: Product[] = products.slice(0, 8);

type BestSellersSectionProps = {
  onAdd: (product: Product) => void;
};

export function BestSellersSection({ onAdd }: BestSellersSectionProps) {
  const { t } = useLocale();
  return <section className="bestsellers-section shell" id="bestsellers" aria-labelledby="bestsellers-title">
    <h2 id="bestsellers-title">{t('sections.bestsellersTitle')}</h2>
    <div className="bestsellers-section__grid">
      {curatedBestsellerProducts.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} variant="bestseller" />)}
    </div>
  </section>;
}
