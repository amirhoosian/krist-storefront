'use client';

import Link from 'next/link';
import { useLocale } from '@/components/providers/theme-locale-provider';

const categories = [
  ['Women', 'زنانه', 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=600&q=80'],
  ['Men', 'مردانه', 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=600&q=80'],
  ['Kids', 'کودک', 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=600&q=80'],
  ['Accessories', 'اکسسوری', 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80'],
] as const;

export function HomepageSections() {
  const { locale } = useLocale();
  const copy = locale === 'fa';
  return <>
    <section className="deal-banner shell"><div><span>{copy ? 'پیشنهاد ویژه ماه' : 'Deals of the Month'}</span><h2>{copy ? 'استایل تازه برای روزهای تازه' : 'Refresh your wardrobe'}</h2><p>{copy ? 'انتخاب‌های محبوب با قیمت‌های دوست‌داشتنی.' : 'Curated favorites with thoughtful prices.'}</p><Link href="/explore" className="deal-button">{copy ? 'خرید کنید' : 'Shop now'}</Link></div><img src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85" alt={copy ? 'استایل کریست' : 'Krist fashion collection'} /></section>
    <section className="review-strip shell"><div className="fashion-section-heading"><span>{copy ? 'نظر مشتریان' : 'What Our Customers Say'}</span></div><div className="review-grid">{[1, 2, 3].map((item) => <article key={item}><div className="review-stars">★★★★★</div><p>{copy ? 'کیفیت و بسته‌بندی عالی بود؛ دوباره خرید می‌کنم.' : 'Beautiful quality and thoughtful packaging. I will shop again.'}</p><strong>{copy ? `مشتری کریست ${item}` : `Krist customer ${item}`}</strong></article>)}</div></section>
    <section className="instagram-section shell" id="stories"><div className="fashion-section-heading"><span>{copy ? 'داستان‌های اینستاگرامی ما' : 'Our Instagram Stories'}</span><a href="#contact">@krist</a></div><div className="instagram-grid">{categories.map(([en, fa, image]) => <img key={en} src={image} alt={copy ? `داستان ${fa}` : `${en} story`} />)}</div></section>
  </>;
}
