'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AuthCard, AuthLink } from '@/components/auth/auth-card';
import { isEmail } from '@/components/auth/validation';
import { useLocale } from '@/components/providers/theme-locale-provider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { requestPasswordReset } from '@/lib/api/auth';

export function ForgotPasswordForm() {
  const { t } = useLocale();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    if (!email.trim()) return setError(t('auth.validationEmailRequired'));
    if (!isEmail(email)) return setError(t('auth.validationEmail'));
    setPending(true);
    const normalizedEmail = email.trim();
    const result = await requestPasswordReset({ email: normalizedEmail });
    setPending(false);
    if (result.ok) router.push(`/enter-otp?email=${encodeURIComponent(normalizedEmail)}`);
    else setError(result.code === 'unavailable' ? t('auth.serviceUnavailable') : result.code === 'invalid' ? t('auth.requestInvalid') : t('auth.requestFailed'));
  }

  return <AuthCard eyebrow={t('auth.forgotEyebrow')} title={t('auth.forgotTitle')} description={t('auth.forgotDescription')} footer={<>{t('auth.remembered')} <AuthLink href="/login">{t('auth.backToLogin')}</AuthLink></>}>
    <form className="space-y-5" onSubmit={submit} noValidate>
      <Input label={t('auth.email')} type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder={t('auth.emailPlaceholder')} autoComplete="email" error={error} required />
      <Button type="submit" size="lg" className="h-12 w-full text-sm" disabled={pending}>{pending ? t('auth.pendingSend') : t('auth.sendCode')}</Button>
    </form>
  </AuthCard>;
}
