import type { TranslationKey } from '@/lib/localization';

type Translator = (key: TranslationKey) => string;
type ShopItem = { key: TranslationKey; slug: string; emphasis?: boolean };
type ShopColumn = { key: TranslationKey; items: ShopItem[] };

const shopColumns: ShopColumn[] = [
  {
    key: 'shopMenu.men',
    items: [
      { key: 'shopMenu.tShirts', slug: 't-shirts' },
      { key: 'shopMenu.casualShirts', slug: 'casual-shirts' },
      { key: 'shopMenu.formalShirts', slug: 'formal-shirts' },
      { key: 'shopMenu.jackets', slug: 'jackets' },
      { key: 'shopMenu.blazersCoats', slug: 'blazers-coats' },
      { key: 'shopMenu.indianFestive', slug: 'indian-festive-wear', emphasis: true },
      { key: 'shopMenu.kurtas', slug: 'kurtas-kurta-sets' },
      { key: 'shopMenu.sherwanis', slug: 'sherwanis' },
    ],
  },
  {
    key: 'shopMenu.women',
    items: [
      { key: 'shopMenu.kurtasSuits', slug: 'kurtas-suits' },
      { key: 'shopMenu.sarees', slug: 'sarees' },
      { key: 'shopMenu.ethnicWear', slug: 'ethnic-wear' },
      { key: 'shopMenu.lehengaCholis', slug: 'lehenga-cholis' },
      { key: 'shopMenu.jackets', slug: 'jackets' },
      { key: 'shopMenu.westernWear', slug: 'western-wear', emphasis: true },
      { key: 'shopMenu.dresses', slug: 'dresses' },
      { key: 'shopMenu.jumpsuits', slug: 'jumpsuits' },
    ],
  },
  {
    key: 'shopMenu.footwear',
    items: [
      { key: 'shopMenu.flats', slug: 'flats' },
      { key: 'shopMenu.casualShoes', slug: 'casual-shoes' },
      { key: 'shopMenu.heels', slug: 'heels' },
      { key: 'shopMenu.boots', slug: 'boots' },
      { key: 'shopMenu.sportsFloaters', slug: 'sports-shoes-floaters' },
      { key: 'shopMenu.productFeatures', slug: 'product-features', emphasis: true },
      { key: 'shopMenu.viewer', slug: '360-product-viewer' },
      { key: 'shopMenu.video', slug: 'product-video' },
    ],
  },
  {
    key: 'shopMenu.kids',
    items: [
      { key: 'shopMenu.tShirts', slug: 't-shirts' },
      { key: 'shopMenu.shirts', slug: 'shirts' },
      { key: 'shopMenu.jeans', slug: 'jeans' },
      { key: 'shopMenu.trousers', slug: 'trousers' },
      { key: 'shopMenu.partyWear', slug: 'party-wear' },
      { key: 'shopMenu.innerwearThermal', slug: 'innerwear-thermal' },
      { key: 'shopMenu.trackPants', slug: 'track-pants' },
      { key: 'shopMenu.valuePack', slug: 'value-pack' },
    ],
  },
];

export function ShopDropdown({ t, onNavigate }: { t: Translator; onNavigate: () => void }) {
  return (
    <div className="shop-dropdown" role="menu">
      {shopColumns.map((column) => (
        <section className="shop-dropdown__column" key={column.key}>
          <h2>{t(column.key)}</h2>
          <ul>
            {column.items.map((item) => (
              <li key={item.key} className={item.emphasis ? 'shop-dropdown__emphasis' : undefined}>
                <a href={`/explore?category=${item.slug}`} role="menuitem" onClick={onNavigate}>{t(item.key)}</a>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
