import { ArrowLeft } from '@/components/icons';
import { useLocale } from '@/components/providers/theme-locale-provider';

export function Hero() {
  const { t, direction } = useLocale();
  return (
    <section className="hero shell" aria-labelledby="hero-title">
      <div className="hero__copy">
        <p className="hero-kicker">{t('hero.kicker')}</p>
        <h1 id="hero-title">{t('hero.titleLeading')}<br /><em>{t('hero.titleEmphasis')}</em></h1>
        <p className="hero-discount">{t('hero.description')}</p>
        <a className="primary-button" href="#featured">
          {t('hero.cta')}
          <ArrowLeft size={16} className={direction === 'ltr' ? 'scale-x-[-1]' : undefined} />
        </a>
      </div>
      <div className="hero-art">
        <img className="hero-art__image" src="/images/hero/krist-home-hero.webp" alt={t('hero.imageAlt')} />
      </div>
    </section>
  );
}
