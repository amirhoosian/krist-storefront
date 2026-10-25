import { ArrowLeft } from '@/components/icons';
import { useLocale } from '@/components/providers/theme-locale-provider';
import { Button } from '@/components/ui/button';
import type { Category, Product } from '@/data/products';
import { ProductCard } from '@/components/product-card';
import { categoryLabels } from '@/data/product-translations';

type FeaturedProductsProps = { products: Product[]; activeCategory: Category; onCategoryChange: (category: Category) => void; onAdd: (product: Product) => void };

export function FeaturedProducts({ products, activeCategory, onCategoryChange, onAdd }: FeaturedProductsProps) {
  const { locale, t, direction } = useLocale();
  const filterCategories: Exclude<Category, 'همه'>[] = ['خانه', 'پوشیدنی', 'اکسسوری', 'هدیه'];
  return (
    <section className="featured-section" id="featured" aria-labelledby="featured-title"><div className="shell"><div className="section-heading section-heading--products"><div><span className="eyebrow">{t('sections.featuredEyebrow')}</span><h2 id="featured-title">{t('sections.featuredTitle')}</h2></div><a className="text-link" href="#featured">{t('actions.viewAll')} <ArrowLeft size={16} className={direction === 'ltr' ? 'scale-x-[-1]' : undefined} /></a></div><div className="filter-row" role="group" aria-label={locale === 'fa' ? 'فیلتر محصولات' : 'Product filters'}><Button size="sm" variant={activeCategory === 'همه' ? 'solid' : 'outline'} onClick={() => onCategoryChange('همه')}>{categoryLabels[locale].همه}</Button>{filterCategories.map((category) => <Button size="sm" variant={activeCategory === category ? 'solid' : 'outline'} onClick={() => onCategoryChange(category)} key={category}>{categoryLabels[locale][category]}</Button>)}</div>{products.length ? <div className="products-grid">{products.map((product) => <ProductCard product={product} onAdd={onAdd} key={product.id} />)}</div> : <div className="empty-state"><span>⌕</span><h3>{t('empty.title')}</h3><p>{t('empty.description')}</p></div>}</div></section>
  );
}
