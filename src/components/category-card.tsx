import Link from 'next/link';

type CategoryCardProps = {
  href: string;
  label: string;
  image: string;
  objectPosition: string;
};

export function CategoryCard({ href, label, image, objectPosition }: CategoryCardProps) {
  return <Link className="category-slider__card" href={href}>
    <img src={image} alt={label} style={{ objectPosition }} />
    <span>{label}</span>
  </Link>;
}
