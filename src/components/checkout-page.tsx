'use client';

import { useState } from 'react';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { CheckoutCart } from '@/components/checkout-cart';
import { CheckoutSummary } from '@/components/checkout-summary';
import { demoCheckoutItems, demoDeliveryCharge, type CheckoutItem } from '@/data/checkout';
import { useLocale } from '@/components/providers/theme-locale-provider';
import styles from '@/app/checkout.module.css';

export function CheckoutPage() {
  const { locale } = useLocale();
  const [query, setQuery] = useState('');
  const [items, setItems] = useState<CheckoutItem[]>(demoCheckoutItems);
  const [notice, setNotice] = useState('');
  const cartCount = items.reduce((count, item) => count + item.quantity, 0);
  const copy = locale === 'fa' ? { eyebrow: 'پیش‌نمایش خرید', title: 'سبد خرید', intro: 'انتخاب‌های شما برای یک خرید ساده و دوست‌داشتنی آماده‌اند.', demo: 'این سبد نمونه از محصولات فعلی کریست ساخته شده است.', paymentNotice: 'پرداخت واقعی در این پیش‌نمایش در دسترس نیست.' } : { eyebrow: 'Checkout preview', title: 'Shopping bag', intro: 'Your selections are ready for a simple, thoughtful purchase.', demo: 'This sample bag uses the current Krist product data.', paymentNotice: 'Real payment is not available in this preview.' };

  const updateQuantity = (id: string, quantity: number) => setItems((current) => current.map((item) => item.product.id === id ? { ...item, quantity } : item));
  const removeItem = (id: string) => setItems((current) => current.filter((item) => item.product.id !== id));
  const showPaymentNotice = () => setNotice(copy.paymentNotice);

  return <><Header query={query} onQueryChange={setQuery} cartCount={cartCount} /><main className={styles.page}><div className={`shell ${styles.shell}`}><div className={styles.heading}><span className="eyebrow">{copy.eyebrow}</span><h1>{copy.title}</h1><p>{copy.intro}</p><span className={styles.demoNote}>{copy.demo}</span></div>{items.length ? <div className={styles.layout}><CheckoutCart items={items} locale={locale} onQuantityChange={updateQuantity} onRemove={removeItem} /><CheckoutSummary items={items} deliveryCharge={demoDeliveryCharge} locale={locale} onPayment={showPaymentNotice} /></div> : <EmptyCart locale={locale} />}</div></main><Footer />{notice && <div className="toast" role="status">{notice}</div>}</>;
}

function EmptyCart({ locale }: { locale: 'fa' | 'en' }) { return <div className={styles.emptyCart}><span>◌</span><h2>{locale === 'fa' ? 'سبد شما خالی است' : 'Your bag is empty'}</h2><p>{locale === 'fa' ? 'برای ادامه، یک محصول را از فروشگاه انتخاب کنید.' : 'Choose a product from the store to continue.'}</p></div>; }
