'use client';

import Link from 'next/link';
import { ArrowLeft } from '@/components/icons';
import { Footer } from '@/components/footer';
import { ProductPageHeader } from '@/components/product-page-header';
import { useLocale } from '@/components/providers/theme-locale-provider';
import { localizeProduct } from '@/data/product-translations';
import { categoryLabels } from '@/data/product-translations';
import { productMedia } from '@/data/product-media';
import { products, type Product } from '@/data/products';
import { ProductGallery } from '@/components/product-gallery';
import { ProductInformation } from '@/components/product-information';
import { ProductPurchase } from '@/components/product-purchase';
import { ProductRelated } from '@/components/product-related';
import { ProductReviews } from '@/components/product-reviews';

export function ProductDetail({ product }: { product: Product }) {
  const { locale } = useLocale();
  const copy = localizeProduct(product, locale);
  const category = categoryLabels[locale][product.category];
  const related = products.filter((item) => item.id !== product.id && item.category === product.category).slice(0, 4);
  const fallbackRelated = related.length ? related : products.filter((item) => item.id !== product.id).slice(0, 4);
  return <><ProductPageHeader /><main className="product-detail-page"><div className="shell">
    <nav className="product-detail__breadcrumb" aria-label={locale === 'fa' ? 'مسیر صفحه' : 'Breadcrumb'}><Link href="/">{locale === 'fa' ? 'خانه' : 'Home'}</Link><ArrowLeft size={14} /><Link href="/#featured">{locale === 'fa' ? 'فروشگاه' : 'Store'}</Link><ArrowLeft size={14} /><span>{copy.name}</span></nav>
    <div className="product-detail__intro"><ProductGallery product={product} media={productMedia[product.id]} /><div className="product-detail__summary"><span className="eyebrow">{category}</span><h1>{copy.name}</h1><p className="product-detail__summary-copy">{copy.description}</p><ProductPurchase product={product} /></div></div>
     <ProductInformation product={product} /><ProductReviews /><ProductRelated products={fallbackRelated} />
  </div></main><Footer /></>;
}
