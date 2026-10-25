import Link from 'next/link';
import { Footer } from '@/components/footer';
import { ProductPageHeader } from '@/components/product-page-header';

export default function ProductNotFound() {
  return <><ProductPageHeader /><main className="product-not-found"><div className="shell"><span className="eyebrow">404 / KRIST</span><h1>این محصول پیدا نشد</h1><p>ممکن است محصول حذف شده باشد یا آدرس آن تغییر کرده باشد.</p><Link className="primary-button" href="/">بازگشت به فروشگاه</Link></div></main><Footer /></>;
}
