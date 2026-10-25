'use client';

import { Brand } from '@/components/brand';
import { ArrowLeft, InstagramLogo, PinterestLogo, TelegramLogo } from '@/components/icons';
import { useLocale } from '@/components/providers/theme-locale-provider';
import styles from './footer.module.css';

export function Footer() {
  const { locale, t } = useLocale();

  return (
    <footer className={`site-footer ${styles.footer}`}>
      <div className={`shell footer-main ${styles.main}`}>
        <div className={styles.brand} id="contact">
          <Brand compact />
          <p>{t('footer.tagline')}</p>
          <a href="mailto:hello@krist.ir">hello@krist.ir</a>
        </div>
        <div className={styles.column}>
          <h2>{t('footer.information')}</h2>
          <a href="/login">{t('footer.account')}</a>
          <a href="/login">{t('auth.login')}</a>
          <a href="/register">{t('footer.register')}</a>
          <a href="#featured">{t('footer.store')}</a>
        </div>
        <div className={styles.column}>
          <h2>{t('footer.service')}</h2>
          <a href="#hero-title">{t('footer.about')}</a>
          <a href="#categories">{t('footer.categories')}</a>
          <a href="#featured">{t('actions.viewAll')}</a>
          <a href="#email">{t('footer.joinUs')}</a>
        </div>
        <div className={styles.subscribe}>
          <h2>{t('footer.subscribe')}</h2>
          <p>{t('newsletter.description')}</p>
          <a className={styles.subscribeLink} href="#email"><span>{t('newsletter.emailLabel')}</span><ArrowLeft size={19} aria-hidden="true" /></a>
        </div>
      </div>
      <div className={`shell footer-bottom ${styles.bottom}`}>
         <span className={styles.socials} aria-label={t('footer.socials')}><InstagramLogo size={18} /><TelegramLogo size={18} /><PinterestLogo size={18} /></span>
        <span>© {new Date().getFullYear()} Krist. {t('footer.rights')}</span>
        <span>{t('footer.madeInIran')}</span>
      </div>
    </footer>
  );
}
