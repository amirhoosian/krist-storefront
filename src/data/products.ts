export type Category = 'همه' | 'خانه' | 'پوشیدنی' | 'اکسسوری' | 'هدیه';

export type Product = {
  id: string;
  name: string;
  category: Exclude<Category, 'همه'>;
  price: number;
  previousPrice?: number;
  badge?: string;
  description: string;
  tone: 'clay' | 'olive' | 'saffron' | 'midnight' | 'rose' | 'sky';
  visual: 'vase' | 'bag' | 'lamp' | 'scarf' | 'box' | 'mug' | 'candle' | 'mirror';
};

export const categories: { name: Exclude<Category, 'همه'>; icon: string; count: string }[] = [
  { name: 'خانه', icon: '⌂', count: '۲۴ محصول' },
  { name: 'پوشیدنی', icon: '✦', count: '۱۸ محصول' },
  { name: 'اکسسوری', icon: '◈', count: '۳۲ محصول' },
  { name: 'هدیه', icon: '♧', count: '۱۲ محصول' },
];

export const products: Product[] = [
  { id: 'ceramic-vase', name: 'گلدان سرامیکی آفتاب', category: 'خانه', price: 780000, previousPrice: 920000, badge: 'پرفروش', description: 'دست‌ساز با لعاب نیمه‌مات', tone: 'clay', visual: 'vase' },
  { id: 'woven-bag', name: 'کیف دوشی بافت شمال', category: 'اکسسوری', price: 1240000, badge: 'جدید', description: 'بافته‌شده از الیاف طبیعی', tone: 'olive', visual: 'bag' },
  { id: 'table-lamp', name: 'چراغ رومیزی هور', category: 'خانه', price: 1890000, description: 'نور گرم برای عصرهای آرام', tone: 'saffron', visual: 'lamp' },
  { id: 'silk-scarf', name: 'روسری ابریشمی نیلوفر', category: 'پوشیدنی', price: 960000, previousPrice: 1100000, badge: '۲۰٪ تخفیف', description: 'ابریشم لطیف با نقش اصیل', tone: 'midnight', visual: 'scarf' },
  { id: 'gift-box', name: 'جعبه هدیه شب یلدا', category: 'هدیه', price: 680000, badge: 'محبوب', description: 'انتخابی گرم برای عزیزان شما', tone: 'rose', visual: 'box' },
  { id: 'stone-mug', name: 'ماگ سنگی دست‌ساز', category: 'خانه', price: 420000, description: 'برای قهوه‌های طولانی صبح', tone: 'sky', visual: 'mug' },
  { id: 'scented-candle', name: 'شمع معطر باران', category: 'هدیه', price: 350000, description: 'رایحه خاک باران‌خورده', tone: 'clay', visual: 'candle' },
  { id: 'brass-mirror', name: 'آینه برنجی کوچک', category: 'اکسسوری', price: 890000, description: 'جزئی کوچک با جلوه‌ای ماندگار', tone: 'saffron', visual: 'mirror' },
];
