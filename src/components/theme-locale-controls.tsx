'use client';

import { Moon, Sun } from '@/components/icons';
import { useThemeLocale } from '@/components/providers/theme-locale-provider';
import { Button } from '@/components/ui/button';

export function ThemeLocaleControls() {
  const { locale, theme, setLocale, toggleTheme, t } = useThemeLocale();
  const nextLocale = locale === 'fa' ? 'en' : 'fa';
  const themeLabel = theme === 'dark' ? t('controls.switchToLight') : t('controls.switchToDark');

  return (
    <div className="theme-locale-controls flex items-center gap-1" aria-label={`${t('controls.language')}, ${t('controls.theme')}`}>
      <Button variant="ghost" size="xs" onClick={() => setLocale(nextLocale)} aria-label={locale === 'fa' ? t('controls.switchToEnglish') : t('controls.switchToPersian')}>
        {nextLocale === 'en' ? 'EN' : 'فا'}
      </Button>
      <Button variant="ghost" size="xs" iconOnly onClick={toggleTheme} aria-label={themeLabel}>
        {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
      </Button>
    </div>
  );
}
