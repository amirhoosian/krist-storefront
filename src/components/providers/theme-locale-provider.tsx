'use client';

import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { isLocale, translations, type Locale, type TranslationKey } from '@/lib/localization';

export type Theme = 'light' | 'dark';

type ThemeLocaleContextValue = {
  locale: Locale;
  theme: Theme;
  direction: 'rtl' | 'ltr';
  ready: boolean;
  setLocale: (locale: Locale) => void;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  t: (key: TranslationKey) => string;
};

const context = createContext<ThemeLocaleContextValue | undefined>(undefined);
const localeStorageKey = 'krist-locale';
const themeStorageKey = 'krist-theme';
const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

function readLocale(): Locale {
  if (typeof window === 'undefined') return 'fa';
  try {
    const value = window.localStorage.getItem(localeStorageKey);
    return isLocale(value) ? value : 'fa';
  } catch {
    return 'fa';
  }
}

function readTheme(): Theme {
  if (typeof window === 'undefined') return 'light';
  try {
    const value = window.localStorage.getItem(themeStorageKey);
    return value === 'dark' || value === 'light' ? value : 'light';
  } catch {
    return 'light';
  }
}

export function ThemeLocaleProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  const [locale, setLocale] = useState<Locale>('fa');
  const [theme, setTheme] = useState<Theme>('light');
  const [ready, setReady] = useState(false);

  useIsoLayoutEffect(() => {
    setLocale(readLocale());
    setTheme(readTheme());
    setReady(true);
  }, []);

  useIsoLayoutEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = locale === 'fa' ? 'rtl' : 'ltr';
    root.dataset.locale = locale;
    root.dataset.theme = theme;
  }, [locale, theme]);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(localeStorageKey, locale);
      window.localStorage.setItem(themeStorageKey, theme);
    } catch {
      return undefined;
    }
  }, [locale, theme, ready]);

  const value = useMemo<ThemeLocaleContextValue>(() => ({
    locale,
    theme,
    direction: locale === 'fa' ? 'rtl' : 'ltr',
    ready,
    setLocale,
    setTheme,
    toggleTheme: () => setTheme((current) => current === 'light' ? 'dark' : 'light'),
    t: (key) => translations[locale][key],
  }), [locale, theme, ready]);

  return <context.Provider value={value}>{children}</context.Provider>;
}

export function useThemeLocale() {
  const value = useContext(context);
  if (!value) throw new Error('useThemeLocale must be used within ThemeLocaleProvider');
  return value;
}

export function useLocale() {
  const { locale, direction, ready, setLocale, t } = useThemeLocale();
  return { locale, direction, ready, setLocale, t };
}

export function useTheme() {
  const { theme, ready, setTheme, toggleTheme } = useThemeLocale();
  return { theme, ready, setTheme, toggleTheme };
}
