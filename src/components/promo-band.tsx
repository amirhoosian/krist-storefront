import { ArrowLeft } from '@/components/icons';
import { useLocale } from '@/components/providers/theme-locale-provider';
import { Button } from '@/components/ui/button';

export function PromoBand() {
  const { locale, t, direction } = useLocale();
  return <section className="promo-band shell"><div><span className="eyebrow eyebrow--light">{t('newsletter.eyebrow')}</span><h2>{t('newsletter.titleLeading')}<br /><em>{t('newsletter.titleEmphasis')}</em>{t('newsletter.suffix')}</h2></div><div className="promo-signup"><p>{t('newsletter.description')}</p><form><label className="sr-only" htmlFor="email">{t('newsletter.emailLabel')}</label><input id="email" type="email" placeholder={t('newsletter.emailLabel')} /><Button variant="unstyled" iconOnly type="submit" aria-label={t('actions.submit')}><ArrowLeft size={18} className={direction === 'ltr' ? 'scale-x-[-1]' : undefined} /></Button></form></div></section>;
}
