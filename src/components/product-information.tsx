import type { Product } from '@/data/products';
import { useLocale } from '@/components/providers/theme-locale-provider';
import { categoryLabels, localizeProduct } from '@/data/product-translations';

export function ProductInformation({ product }: { product: Product }) {
  const { locale } = useLocale();
  const copy = localizeProduct(product, locale);
  const category = categoryLabels[locale][product.category];
  const isPersian = locale === 'fa';
  return <div className="product-detail__information">
    <section><h2>{isPersian ? 'توضیحات' : 'Description'}</h2><p>{copy.description}. {isPersian ? `این ${copy.name} با دقت انتخاب شده تا گوشه‌ای از خانه و زندگی شما را زیباتر کند.` : `The ${copy.name} is thoughtfully selected to bring character to your everyday spaces.`}</p></section>
    <section><h2>{isPersian ? 'اطلاعات تکمیلی' : 'Additional information'}</h2><dl><div><dt>{isPersian ? 'دسته‌بندی' : 'Category'}</dt><dd>{category}</dd></div><div><dt>{isPersian ? 'کد محصول' : 'Product code'}</dt><dd>K / {product.id.slice(0, 3).toUpperCase()}</dd></div><div><dt>{isPersian ? 'وضعیت' : 'Availability'}</dt><dd>{isPersian ? 'موجود' : 'In stock'}</dd></div></dl></section>
  </div>;
}
