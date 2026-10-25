'use client';

import { useMemo, useState } from 'react';
import { categories, products, type Category, type Product } from '@/data/products';
import { Header } from '@/components/header';
import { Hero } from '@/components/hero';
import { CategorySlider } from '@/components/category-slider';
import { BestSellersSection } from '@/components/best-sellers-section';
import { FeaturedProducts } from '@/components/featured-products';
import { PromoBand } from '@/components/promo-band';
import { Footer } from '@/components/footer';
import { useLocale } from '@/components/providers/theme-locale-provider';
import { localizeProduct } from '@/data/product-translations';
import { HomepageSections } from '@/components/homepage-sections';

export function StorefrontHome() {
  const { locale, t } = useLocale();
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<Category>('همه');
  const [cartCount, setCartCount] = useState(0);
  const [notice, setNotice] = useState('');
  const filteredProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = activeCategory === 'همه' || product.category === activeCategory;
     const normalizedQuery = query.trim().toLocaleLowerCase(locale);
     const copy = localizeProduct(product, locale);
     return matchesCategory && (!normalizedQuery || `${copy.name} ${copy.description}`.toLocaleLowerCase(locale).includes(normalizedQuery));
   }), [activeCategory, locale, query]);
   const addToCart = (product: Product) => { setCartCount((count) => count + 1); setNotice(locale === 'fa' ? `${product.name} به سبد شما اضافه شد` : `${localizeProduct(product, locale).name} was added to your bag`); window.setTimeout(() => setNotice(''), 2800); };

    return <><Header query={query} onQueryChange={setQuery} cartCount={cartCount} /><main><Hero /><CategorySlider /><BestSellersSection onAdd={addToCart} /><HomepageSections /><FeaturedProducts products={filteredProducts} activeCategory={activeCategory} onCategoryChange={setActiveCategory} onAdd={addToCart} /><PromoBand /></main><Footer />{notice && <div className="toast" role="status">{notice}</div>}<div className="sr-only">{categories.length} {t('footer.categoryCount')}</div></>;
}
