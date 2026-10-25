import { authEn, authFa } from '@/lib/translations/auth';
import { storefrontEn, storefrontFa } from '@/lib/translations/storefront';

export type Locale = 'fa' | 'en';
const fa = { ...storefrontFa, ...authFa };
const en = { ...storefrontEn, ...authEn } satisfies Record<keyof typeof fa, string>;
export type TranslationKey = keyof typeof fa;
export const translations: Record<Locale, Record<TranslationKey, string>> = { fa, en };

export function isLocale(value: string | null): value is Locale {
  return value === 'fa' || value === 'en';
}
