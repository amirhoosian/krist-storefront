'use client';

import { useState } from 'react';
import { Minus, Plus, ShoppingBag } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { useLocale } from '@/components/providers/theme-locale-provider';
import type { Product } from '@/data/products';
import { localizeProduct } from '@/data/product-translations';
import { formatPrice } from '@/lib/format';

export function ProductPurchase({ product }: { product: Product }) {
  const { locale, t } = useLocale();
  const copy = localizeProduct(product, locale);
  const [quantity, setQuantity] = useState(1);
  const [notice, setNotice] = useState(false);
  const add = () => { setNotice(true); window.setTimeout(() => setNotice(false), 2400); };
  return <div className="product-detail__purchase">
    <div className="product-detail__price"><strong>{formatPrice(product.price)}</strong>{product.previousPrice && <del>{formatPrice(product.previousPrice)}</del>}</div>
    <div className="product-detail__actions">
      <div className="quantity-control" aria-label={locale === 'fa' ? 'تعداد' : 'Quantity'}><Button variant="outline" iconOnly size="sm" aria-label={locale === 'fa' ? 'افزایش تعداد' : 'Increase quantity'} onClick={() => setQuantity((value) => value + 1)}><Plus size={15} /></Button><output>{quantity}</output><Button variant="outline" iconOnly size="sm" aria-label={locale === 'fa' ? 'کاهش تعداد' : 'Decrease quantity'} onClick={() => setQuantity((value) => Math.max(1, value - 1))}><Minus size={15} /></Button></div>
      <Button size="lg" className="product-detail__add" onClick={add} leadingIcon={<ShoppingBag size={17} />}>{t('actions.add')}</Button>
    </div>
    {notice && <p className="product-detail__notice" role="status">{locale === 'fa' ? `${copy.name} به سبد شما اضافه شد` : `${copy.name} was added to your bag`}</p>}
  </div>;
}
