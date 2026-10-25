import type { Metadata } from 'next';
import Script from 'next/script';
import { ThemeLocaleProvider } from '@/components/providers/theme-locale-provider';
import './globals.css';
import './storefront.css';
import './homepage.css';
import './product-detail.css';

export const metadata: Metadata = {
  title: 'Krist | چیزهای دوست‌داشتنی برای زندگی',
  description: 'فروشگاه آنلاین کریست؛ انتخاب‌هایی با معنا برای خانه و زندگی.',
};

const preferenceScript = `(() => { try { const root = document.documentElement; const locale = localStorage.getItem('krist-locale'); const theme = localStorage.getItem('krist-theme'); if (locale === 'fa' || locale === 'en') { root.lang = locale; root.dir = locale === 'fa' ? 'rtl' : 'ltr'; root.dataset.locale = locale; } if (theme === 'light' || theme === 'dark') root.dataset.theme = theme; } catch {} })();`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fa" dir="rtl" suppressHydrationWarning><body><Script id="krist-preferences" strategy="beforeInteractive">{preferenceScript}</Script><ThemeLocaleProvider>{children}</ThemeLocaleProvider></body></html>;
}
