import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ProductDetail } from '@/components/product-detail';
import { products } from '@/data/products';

type ProductPageProps = { params: { slug: string } };

export function generateStaticParams() { return products.map((product) => ({ slug: product.id })); }

export function generateMetadata({ params }: ProductPageProps): Metadata {
  const product = products.find((item) => item.id === params.slug);
  return product ? { title: `${product.name} | Krist`, description: product.description } : { title: 'محصول پیدا نشد | Krist' };
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = products.find((item) => item.id === params.slug);
  if (!product) notFound();
  return <ProductDetail product={product} />;
}
