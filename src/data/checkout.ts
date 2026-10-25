import { products, type Product } from '@/data/products';

export type CheckoutItem = {
  product: Product;
  quantity: number;
};

export const demoCheckoutItems: CheckoutItem[] = [
  { product: products[0], quantity: 1 },
  { product: products[1], quantity: 1 },
  { product: products[4], quantity: 2 },
];

export const demoDeliveryCharge = 85000;
