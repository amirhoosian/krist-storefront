'use client';

import { useLocale } from '@/components/providers/theme-locale-provider';

export function Brand({ compact = false }: { compact?: boolean }) {
  const { locale } = useLocale();
  return (
    <a className={`brand ${compact ? 'brand--compact' : ''}`} href="/" aria-label={locale === 'fa' ? 'کریست، صفحه اصلی' : 'Krist, home page'}>
      <span className="brand__name">Krist</span>
    </a>
  );
}

// This plain text Krist wordmark is a temporary representation until official brand assets are supplied.
