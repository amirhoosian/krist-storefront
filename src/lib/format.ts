const tomanFormatter = new Intl.NumberFormat('fa-IR');

export function formatPrice(price: number): string {
  return `${tomanFormatter.format(price)} تومان`;
}
