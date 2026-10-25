import type { Product } from '@/data/products';
import type { ImageReference } from '@/lib/api/media';

export type ProductMedia = {
  id: string;
  alt: string;
  fallbackTone: Product['tone'];
  fallbackVisual: Product['visual'];
  reference?: ImageReference;
};

const imageUrls: Record<Product['id'], string> = {
  'ceramic-vase': 'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=900&q=80',
  'woven-bag': 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80',
  'table-lamp': 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80',
  'silk-scarf': 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=80',
  'gift-box': 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&w=900&q=80',
  'stone-mug': 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=900&q=80',
  'scented-candle': 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=900&q=80',
  'brass-mirror': 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=80',
};

const mediaSet = (product: Product): ProductMedia[] => [
  { id: `${product.id}-front`, alt: `${product.name} نمای روبه‌رو`, fallbackTone: product.tone, fallbackVisual: product.visual, reference: { imageUrl: imageUrls[product.id], alt: product.name } },
  { id: `${product.id}-detail`, alt: `${product.name} نمای نزدیک`, fallbackTone: product.tone, fallbackVisual: product.visual },
  { id: `${product.id}-side`, alt: `${product.name} نمای کناری`, fallbackTone: product.tone, fallbackVisual: product.visual },
  { id: `${product.id}-styled`, alt: `${product.name} در فضای زندگی`, fallbackTone: product.tone, fallbackVisual: product.visual },
];

export const productMedia: Record<Product['id'], ProductMedia[]> = {
  'ceramic-vase': mediaSet({ id: 'ceramic-vase', name: 'گلدان سرامیکی آفتاب', category: 'خانه', price: 0, description: '', tone: 'clay', visual: 'vase' }),
  'woven-bag': mediaSet({ id: 'woven-bag', name: 'کیف دوشی بافت شمال', category: 'اکسسوری', price: 0, description: '', tone: 'olive', visual: 'bag' }),
  'table-lamp': mediaSet({ id: 'table-lamp', name: 'چراغ رومیزی هور', category: 'خانه', price: 0, description: '', tone: 'saffron', visual: 'lamp' }),
  'silk-scarf': mediaSet({ id: 'silk-scarf', name: 'روسری ابریشمی نیلوفر', category: 'پوشیدنی', price: 0, description: '', tone: 'midnight', visual: 'scarf' }),
  'gift-box': mediaSet({ id: 'gift-box', name: 'جعبه هدیه شب یلدا', category: 'هدیه', price: 0, description: '', tone: 'rose', visual: 'box' }),
  'stone-mug': mediaSet({ id: 'stone-mug', name: 'ماگ سنگی دست‌ساز', category: 'خانه', price: 0, description: '', tone: 'sky', visual: 'mug' }),
  'scented-candle': mediaSet({ id: 'scented-candle', name: 'شمع معطر باران', category: 'هدیه', price: 0, description: '', tone: 'clay', visual: 'candle' }),
  'brass-mirror': mediaSet({ id: 'brass-mirror', name: 'آینه برنجی کوچک', category: 'اکسسوری', price: 0, description: '', tone: 'saffron', visual: 'mirror' }),
};
