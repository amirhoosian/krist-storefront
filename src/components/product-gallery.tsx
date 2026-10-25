'use client';

import { useState } from 'react';
import { ProductVisual } from '@/components/product-visual';
import type { Product } from '@/data/products';
import type { ProductMedia } from '@/data/product-media';

type ProductGalleryProps = { product: Product; media: ProductMedia[] };

export function ProductGallery({ product, media }: ProductGalleryProps) {
  const [selected, setSelected] = useState(0);
  const current = media[selected];
  return (
    <div className="product-detail__gallery">
      <div className="product-detail__main-media" aria-label={current.alt}>
        {current.reference ? <img src={current.reference.imageUrl} alt={current.reference.alt} /> : <ProductVisual product={{ ...product, tone: current.fallbackTone, visual: current.fallbackVisual }} className="product-detail__visual" />}
      </div>
      <div className="product-detail__thumbnails" role="list" aria-label="تصاویر محصول">
        {media.map((item, index) => <button type="button" className={`product-detail__thumbnail ${index === selected ? 'product-detail__thumbnail--active' : ''}`} key={item.id} onClick={() => setSelected(index)} aria-label={item.alt} aria-pressed={index === selected}>
          {item.reference ? <img src={item.reference.imageUrl} alt="" /> : <ProductVisual product={{ ...product, tone: item.fallbackTone, visual: item.fallbackVisual }} />}
        </button>)}
      </div>
    </div>
  );
}
