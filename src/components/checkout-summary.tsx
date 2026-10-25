'use client';

import { useState } from 'react';
import { ArrowLeft, Ticket } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { CheckoutItem } from '@/data/checkout';
import { formatPrice } from '@/lib/format';
import styles from '@/app/checkout.module.css';

type CheckoutSummaryProps = { items: CheckoutItem[]; deliveryCharge: number; locale: 'fa' | 'en'; onPayment: () => void };

export function CheckoutSummary({ items, deliveryCharge, locale, onPayment }: CheckoutSummaryProps) {
  const [coupon, setCoupon] = useState('');
  const [couponMessage, setCouponMessage] = useState('');
  const subtotal = items.reduce((total, item) => total + item.product.price * item.quantity, 0);
  const total = subtotal + deliveryCharge;
  const copy = locale === 'fa' ? { title: 'خلاصه سفارش', subtotal: 'جمع محصولات', delivery: 'هزینه ارسال نمایشی', total: 'مبلغ نهایی', coupon: 'کد تخفیف', placeholder: 'کد تخفیف را وارد کنید', apply: 'اعمال', preview: 'این صفحه فقط پیش‌نمایش رابط کاربری است؛ سفارش و پرداخت واقعی انجام نمی‌شود.', pay: 'ادامه به پرداخت نمایشی', couponMessage: 'کد تخفیف در این پیش‌نمایش فعال نیست.' } : { title: 'Order summary', subtotal: 'Products subtotal', delivery: 'Demo delivery charge', total: 'Grand total', coupon: 'Discount code', placeholder: 'Enter discount code', apply: 'Apply', preview: 'This page is a frontend preview; no order or real payment is processed.', pay: 'Continue to demo payment', couponMessage: 'Discount codes are not active in this preview.' };

  const applyCoupon = (event: React.FormEvent<HTMLFormElement>) => { event.preventDefault(); setCouponMessage(coupon.trim() ? copy.couponMessage : (locale === 'fa' ? 'ابتدا کد تخفیف را وارد کنید.' : 'Enter a discount code first.')); };

  return <aside className={styles.summaryPanel} aria-labelledby="order-summary-title">
    <h2 id="order-summary-title">{copy.title}</h2>
    <div className={styles.summaryLines}><SummaryLine label={copy.subtotal} value={formatPrice(subtotal)} /><SummaryLine label={copy.delivery} value={formatPrice(deliveryCharge)} /></div>
    <div className={styles.couponBlock}><span className={styles.couponLabel}>{copy.coupon}</span><form className={styles.couponForm} onSubmit={applyCoupon}><Input value={coupon} onChange={(event) => setCoupon(event.target.value)} placeholder={copy.placeholder} aria-label={copy.coupon} leadingIcon={<Ticket size={17} />} /><Button type="submit" size="sm" variant="outline">{copy.apply}</Button></form>{couponMessage && <p className={styles.couponMessage} role="status">{couponMessage}</p>}</div>
    <div className={styles.totalLine}><span>{copy.total}</span><strong>{formatPrice(total)}</strong></div>
    <p className={styles.previewNote}>{copy.preview}</p>
    <Button className={styles.paymentButton} size="lg" onClick={onPayment} trailingIcon={<ArrowLeft size={17} />}>{copy.pay}</Button>
  </aside>;
}

function SummaryLine({ label, value }: { label: string; value: string }) { return <div className={styles.summaryLine}><span>{label}</span><strong>{value}</strong></div>; }
