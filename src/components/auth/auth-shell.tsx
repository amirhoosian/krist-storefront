'use client';

import Link from 'next/link';
import { ArrowLeft } from '@/components/icons';
import { AuthArtwork } from '@/components/auth/auth-artwork';
import { ThemeLocaleControls } from '@/components/theme-locale-controls';
import { useLocale } from '@/components/providers/theme-locale-provider';
import type { ImageReference } from '@/lib/api/media';

type AuthShellProps = {
  children: React.ReactNode;
  image?: ImageReference;
  backHref?: string;
  backLabel?: string;
};

export function AuthShell({ children, image, backHref = '/', backLabel = 'بازگشت به فروشگاه' }: AuthShellProps) {
  const { locale, t } = useLocale();
  return (
    <main className="auth-shell min-h-screen bg-paper text-ink">
      <div className="grid min-h-screen lg:grid-cols-2" dir="ltr">
        <AuthArtwork imageUrl={image?.imageUrl} alt={locale === 'fa' ? t('auth.artAlt') : image?.alt ?? t('auth.artAlt')} />
        <section className="flex min-h-screen flex-col px-6 py-7 sm:px-12 lg:px-20 lg:py-12" dir={locale}>
          <div className="flex items-center justify-between">
            <div className="auth-shell-actions flex w-full items-center justify-end gap-4">
              <ThemeLocaleControls />
              <Link href={backHref} className="inline-flex items-center gap-2 text-xs text-muted transition-colors hover:text-coral">
                {backLabel === 'بازگشت به فروشگاه' ? t('auth.back') : backLabel}
                <ArrowLeft size={16} aria-hidden="true" className="rtl:rotate-180" />
              </Link>
            </div>
          </div>
          <div className="flex flex-1 items-center justify-center py-12 lg:py-8">{children}</div>
        </section>
      </div>
    </main>
  );
}
