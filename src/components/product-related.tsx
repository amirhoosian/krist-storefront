import { ProductCard } from '@/components/product-card';
import type { Product } from '@/data/products';
import { useLocale } from '@/components/providers/theme-locale-provider';

export function ProductRelated({ products }: { products: Product[] }) {
  const { locale } = useLocale();
  return <section className="product-detail__related" aria-labelledby="related-products"><div className="section-heading"><div><span className="eyebrow">{locale === 'fa' ? 'پیشنهاد کریست' : 'Krist selection'}</span><h2 id="related-products">{locale === 'fa' ? 'محصولات مرتبط' : 'Related products'}</h2></div></div><div className="products-grid">{products.map((product) => <ProductCard key={product.id} product={product} onAdd={() => undefined} />)}</div></section>;
}
