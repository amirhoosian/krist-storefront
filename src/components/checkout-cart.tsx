'use client';

import { Minus, Plus, X } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { localizeProduct } from '@/data/product-translations';
import type { CheckoutItem } from '@/data/checkout';
import { formatPrice } from '@/lib/format';
import { ProductVisual } from '@/components/product-visual';
import styles from '@/app/checkout.module.css';

type CheckoutCartProps = {
  items: CheckoutItem[];
  locale: 'fa' | 'en';
  onQuantityChange: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
};

type CheckoutRowProps = Omit<CheckoutCartProps, 'items'> & { item: CheckoutItem };

export function CheckoutCart({ items, locale, onQuantityChange, onRemove }: CheckoutCartProps) {
  return <section className={styles.cartPanel} aria-labelledby="checkout-items-title">
    <div className={styles.panelHeading}>
      <div><span className="eyebrow">{locale === 'fa' ? 'سبد انتخابی' : 'Selected items'}</span><h2 id="checkout-items-title">{locale === 'fa' ? 'محصولات شما' : 'Your products'}</h2></div>
      <span className={styles.itemCount}>{items.length} {locale === 'fa' ? 'آیتم' : 'items'}</span>
    </div>
    <div className={styles.cartList}>
      {items.map((item) => <CheckoutRow key={item.product.id} item={item} locale={locale} onQuantityChange={onQuantityChange} onRemove={onRemove} />)}
    </div>
  </section>;
}

function CheckoutRow({ item, locale, onQuantityChange, onRemove }: CheckoutRowProps) {
  const copy = localizeProduct(item.product, locale);
  return <article className={styles.cartRow}>
    <ProductVisual product={item.product} className={styles.rowVisual} />
    <div className={styles.rowDetails}>
      <div className={styles.rowTopline}><span className="eyebrow">{locale === 'fa' ? 'کریست' : 'Krist'}</span><Button variant="unstyled" iconOnly className={styles.removeButton} aria-label={`${locale === 'fa' ? 'حذف' : 'Remove'} ${copy.name}`} onClick={() => onRemove(item.product.id)}><X size={15} /></Button></div>
      <h3>{copy.name}</h3>
      <p>{copy.description}</p>
      <div className={styles.rowBottom}><QuantityControl quantity={item.quantity} locale={locale} onChange={(quantity) => onQuantityChange(item.product.id, quantity)} /><strong>{formatPrice(item.product.price * item.quantity)}</strong></div>
    </div>
  </article>;
}

function QuantityControl({ quantity, locale, onChange }: { quantity: number; locale: 'fa' | 'en'; onChange: (quantity: number) => void }) {
  return <div className={styles.quantityControl} aria-label={locale === 'fa' ? 'تعداد محصول' : 'Product quantity'}>
    <Button variant="unstyled" iconOnly className={styles.quantityButton} aria-label={locale === 'fa' ? 'افزایش تعداد' : 'Increase quantity'} onClick={() => onChange(quantity + 1)}><Plus size={14} /></Button>
    <output>{quantity}</output>
    <Button variant="unstyled" iconOnly className={styles.quantityButton} aria-label={locale === 'fa' ? 'کاهش تعداد' : 'Decrease quantity'} disabled={quantity <= 1} onClick={() => onChange(quantity - 1)}><Minus size={14} /></Button>
  </div>;
}
