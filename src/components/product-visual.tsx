import type { Product } from '@/data/products';

export function ProductVisual({ product, className, imageUrl }: { product: Product; className?: string; imageUrl?: string }) {
  return (
    <div className={`product-visual product-visual--${product.tone} product-visual--${product.visual}${className ? ` ${className}` : ''}`} aria-hidden="true">
      {imageUrl ? <img className="product-visual__image" src={imageUrl} alt="" /> : <><span className="visual-sun" /><span className="visual-shape">{product.visual === 'vase' ? '◒' : product.visual === 'bag' ? '◓' : product.visual === 'lamp' ? '◈' : product.visual === 'scarf' ? '≈' : product.visual === 'box' ? '▣' : product.visual === 'mug' ? '◡' : product.visual === 'candle' ? '▥' : '◎'}</span><span className="visual-caption">KRIST / ۰۱</span></>}
    </div>
  );
}
