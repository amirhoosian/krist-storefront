'use client';

import { useState } from 'react';
import { UserRound } from '@/components/icons';
import { useLocale } from '@/components/providers/theme-locale-provider';
import { AuthCard, AuthLink } from '@/components/auth/auth-card';
import { AuthMessage } from '@/components/auth/auth-message';
import { isEmail } from '@/components/auth/validation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { login } from '@/lib/api/auth';

export function LoginForm() {
  const { t } = useLocale();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<'email' | 'password', string>>>({});
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [pending, setPending] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Partial<Record<'email' | 'password', string>> = {};
    setError('');
    setSuccess('');
    if (!email.trim()) nextErrors.email = t('auth.validationEmailRequired');
    else if (!isEmail(email)) nextErrors.email = t('auth.validationEmail');
    if (!password) nextErrors.password = t('auth.validationPasswordRequired');
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setPending(true);
    const result = await login({ identifier: email.trim(), password, remember });
    setPending(false);
    if (result.ok) setSuccess(t('auth.loginSuccess'));
    else setError(result.code === 'unavailable' ? t('auth.serviceUnavailable') : result.code === 'invalid' ? t('auth.requestInvalid') : t('auth.requestFailed'));
  }

  return (
     <AuthCard eyebrow={t('auth.welcome')} title={t('auth.loginTitle')} description={t('auth.loginDescription')} footer={<>{t('auth.noAccount')} <AuthLink href="/register">{t('auth.registerLink')}</AuthLink></>}>
      <form className="space-y-5" onSubmit={submit} noValidate>
         <Input label={t('auth.email')} type="email" value={email} onChange={(event) => { setEmail(event.target.value); setErrors((current) => ({ ...current, email: undefined })); }} placeholder={t('auth.emailPlaceholder')} leadingIcon={<UserRound size={18} />} autoComplete="email" error={errors.email} required />
         <Input label={t('auth.password')} type="password" value={password} onChange={(event) => { setPassword(event.target.value); setErrors((current) => ({ ...current, password: undefined })); }} placeholder={t('auth.passwordPlaceholder')} autoComplete="current-password" error={errors.password} required />
         <div className="flex items-center justify-between gap-4 text-xs">
           <label className="inline-flex items-center gap-2 text-muted"><input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} className="size-4 accent-coral" />{t('auth.rememberMe')}</label>
           <AuthLink href="/forgot-password">{t('auth.forgotPassword')}</AuthLink>
         </div>
        <AuthMessage>{error}</AuthMessage>
        <AuthMessage tone="success">{success}</AuthMessage>
         <Button type="submit" size="lg" className="h-12 w-full text-sm" disabled={pending}>{pending ? t('auth.pendingLogin') : t('auth.login')}</Button>
      </form>
    </AuthCard>
  );
}
