'use client';

import { useLocale } from '@/components/providers/theme-locale-provider';
import { CategoryCard } from '@/components/category-card';
import { Slider, SliderControls, type SliderNavigation } from '@/components/ui/slider';

const categories = [
  { key: 'casual', image: '/images/categories/casual-wear.webp', position: 'center 34%' },
  { key: 'western', image: '/images/categories/western-wear.webp', position: 'center 28%' },
  { key: 'ethnic', image: '/images/categories/ethnic-wear.webp', position: 'center 25%' },
  { key: 'kids', image: '/images/categories/kids-wear.webp', position: 'center 22%' },
  { key: 'accessories', image: '/images/categories/accessories.webp', position: 'center 46%' },
  { key: 'footwear', image: '/images/categories/footwear.webp', position: 'center 48%' },
  { key: 'formal', image: '/images/categories/formal-wear.webp', position: 'center 28%' },
] as const;

export function CategorySlider() {
  const { t } = useLocale();
  const title = t('categorySlider.title');
  const navigation = (controls: SliderNavigation) => <div className="category-slider__heading">
    <h2 id="category-slider-title">{title}</h2>
    <SliderControls canPrevious={controls.canPrevious} canNext={controls.canNext} previousLabel={controls.previousLabel} nextLabel={controls.nextLabel} onPrevious={controls.previous} onNext={controls.next} />
  </div>;

  return <section className="category-slider shell" aria-labelledby="category-slider-title">
    <Slider ariaLabel={title} previousLabel={t('categorySlider.previous')} nextLabel={t('categorySlider.next')} slideClassName="category-slider__slide" renderHeader={navigation}>
      {categories.map((category) => <CategoryCard key={category.key} href={`/explore?category=${category.key}`} label={t(`categorySlider.${category.key}`)} image={category.image} objectPosition={category.position} />)}
    </Slider>
  </section>;
}
