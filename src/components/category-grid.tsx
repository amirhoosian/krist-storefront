import { ArrowUpLeft } from '@/components/icons';
import { useLocale } from '@/components/providers/theme-locale-provider';
import { Button } from '@/components/ui/button';
import { categories, type Category } from '@/data/products';
import { categoryLabels } from '@/data/product-translations';

export function CategoryGrid({ activeCategory, onSelect }: { activeCategory: Category; onSelect: (category: Category) => void }) {
  const { locale, t, direction } = useLocale();
  const englishCounts: Record<Exclude<Category, 'همه'>, string> = { خانه: '24 products', پوشیدنی: '18 products', اکسسوری: '32 products', هدیه: '12 products' };
  return (
    <section className="shell categories-section" id="categories" aria-labelledby="categories-title">
      <div className="section-heading"><div><span className="eyebrow">{t('sections.categoriesEyebrow')}</span><h2 id="categories-title">{t('sections.categoriesTitle')}</h2></div><p>{t('sections.categoriesDescription')}</p></div>
      <div className="category-grid">
        {categories.map((category, index) => <Button variant="unstyled" className={`category-card category-card--${index + 1} ${activeCategory === category.name ? 'category-card--active' : ''}`} key={category.name} onClick={() => onSelect(category.name)}><span className="category-icon">{category.icon}</span><span className="category-card__name">{categoryLabels[locale][category.name]}</span><span className="category-card__count">{locale === 'fa' ? category.count : englishCounts[category.name]}</span><ArrowUpLeft size={17} className={direction === 'ltr' ? 'scale-x-[-1]' : undefined} /></Button>)}
      </div>
    </section>
  );
}
