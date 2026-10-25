import type { Category, Product } from '@/data/products';
import type { Locale } from '@/lib/localization';

export const categoryLabels: Record<Locale, Record<Exclude<Category, 'همه'> | 'همه', string>> = {
  fa: { همه: 'همه', خانه: 'خانه', پوشیدنی: 'پوشیدنی', اکسسوری: 'اکسسوری', هدیه: 'هدیه' },
  en: { همه: 'All', خانه: 'Home', پوشیدنی: 'Clothing', اکسسوری: 'Accessories', هدیه: 'Gifts' },
};

const english: Record<Product['id'], { name: string; description: string; badge?: string }> = {
  'ceramic-vase': { name: 'Aftab ceramic vase', description: 'Handmade with a soft matte glaze', badge: 'Bestseller' },
  'woven-bag': { name: 'Northern woven shoulder bag', description: 'Woven from natural fibers', badge: 'New' },
  'table-lamp': { name: 'Hour table lamp', description: 'Warm light for quiet evenings' },
  'silk-scarf': { name: 'Niloufar silk scarf', description: 'Soft silk with an inspired motif', badge: '20% off' },
  'gift-box': { name: 'Yalda night gift box', description: 'A warm choice for someone dear', badge: 'Popular' },
  'stone-mug': { name: 'Handmade stone mug', description: 'For long morning coffees' },
  'scented-candle': { name: 'Baran scented candle', description: 'The scent of rain-soaked earth' },
  'brass-mirror': { name: 'Small brass mirror', description: 'A small detail with lasting character' },
};

export function localizeProduct(product: Product, locale: Locale) {
  return locale === 'fa' ? product : { ...product, ...english[product.id] };
}
