import { Heart, ShoppingBag } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { useLocale } from '@/components/providers/theme-locale-provider';
import type { Product } from '@/data/products';
import { localizeProduct } from '@/data/product-translations';
import { productMedia } from '@/data/product-media';
import { formatPrice } from '@/lib/format';
import { ProductVisual } from '@/components/product-visual';
import Link from 'next/link';

type ProductCardProps = { product: Product; onAdd: (product: Product) => void; variant?: 'default' | 'bestseller' };

export function ProductCard({ product, onAdd, variant = 'default' }: ProductCardProps) {
  const { locale, t } = useLocale();
  const copy = localizeProduct(product, locale);
  return (
    <article className={`product-card${variant === 'bestseller' ? ' product-card--bestseller' : ''}`}>
      <div className="product-card__visual-wrap">
        <Link href={`/products/${product.id}`} aria-label={`${copy.name}؛ ${locale === 'fa' ? 'مشاهده محصول' : 'View product'}`}><ProductVisual product={product} imageUrl={productMedia[product.id][0]?.reference?.imageUrl} /></Link>
        {variant === 'default' && copy.badge && <span className="product-badge">{copy.badge}</span>}
        <Button variant="unstyled" iconOnly className="favorite-button" aria-label={`${locale === 'fa' ? 'افزودن' : 'Add'} ${copy.name} ${t('actions.favorites')}`}><Heart size={18} /></Button>
        {variant === 'bestseller' && <Button variant="unstyled" className="add-button" onClick={() => onAdd(product)} aria-label={`${t('actions.add')} ${copy.name}`}><ShoppingBag size={17} /><span>{t('actions.add')}</span></Button>}
      </div>
      <div className="product-card__body">
        {variant === 'default' && <div className="product-card__meta"><span>{categoryLabel(locale, product.category)}</span><span className="product-code">K / {product.id.slice(0, 3).toUpperCase()}</span></div>}
        <h3><Link href={`/products/${product.id}`}>{copy.name}</Link></h3>
        <p>{copy.description}</p>
        <div className="product-card__footer">
          <div className="price"><strong>{formatPrice(product.price)}</strong>{product.previousPrice && <del>{formatPrice(product.previousPrice)}</del>}</div>
          {variant === 'default' && <Button variant="unstyled" className="add-button" onClick={() => onAdd(product)} aria-label={`${t('actions.add')} ${copy.name}`}><ShoppingBag size={17} /><span>{t('actions.add')}</span></Button>}
        </div>
      </div>
    </article>
  );
}

function categoryLabel(locale: 'fa' | 'en', category: Product['category']) {
  const labels = { fa: { خانه: 'خانه', پوشیدنی: 'پوشیدنی', اکسسوری: 'اکسسوری', هدیه: 'هدیه' }, en: { خانه: 'Home', پوشیدنی: 'Clothing', اکسسوری: 'Accessories', هدیه: 'Gifts' } };
  return labels[locale][category];
}
