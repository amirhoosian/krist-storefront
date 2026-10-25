'use client';

import { useState } from 'react';
import { AuthCard, AuthLink } from '@/components/auth/auth-card';
import { AuthMessage } from '@/components/auth/auth-message';
import { isEmail } from '@/components/auth/validation';
import { useLocale } from '@/components/providers/theme-locale-provider';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { register } from '@/lib/api/auth';

type Values = { firstName: string; lastName: string; email: string; password: string; terms: boolean };
type ErrorKey = keyof Values;

export function RegisterForm() {
  const { t } = useLocale();
  const [values, setValues] = useState<Values>({ firstName: '', lastName: '', email: '', password: '', terms: false });
  const [errors, setErrors] = useState<Partial<Record<ErrorKey, string>>>({});
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [pending, setPending] = useState(false);
  const update = <K extends ErrorKey>(key: K, value: Values[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Partial<Record<ErrorKey, string>> = {};
    setError('');
    setSuccess('');
    if (!values.firstName.trim()) nextErrors.firstName = t('auth.validationFirstName');
    if (!values.lastName.trim()) nextErrors.lastName = t('auth.validationLastName');
    if (!values.email.trim()) nextErrors.email = t('auth.validationEmailRequired');
    else if (!isEmail(values.email)) nextErrors.email = t('auth.validationEmail');
    if (!values.password) nextErrors.password = t('auth.validationPasswordRequired');
    else if (values.password.length < 6) nextErrors.password = t('auth.validationPassword');
    if (!values.terms) nextErrors.terms = t('auth.validationTerms');
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setPending(true);
    const result = await register({ firstName: values.firstName.trim(), lastName: values.lastName.trim(), email: values.email.trim(), password: values.password, termsAccepted: values.terms });
    setPending(false);
    if (result.ok) setSuccess(t('auth.registerSuccess'));
    else setError(result.code === 'unavailable' ? t('auth.serviceUnavailable') : result.code === 'invalid' ? t('auth.requestInvalid') : t('auth.requestFailed'));
  }

  return <AuthCard eyebrow={t('auth.registerEyebrow')} title={t('auth.registerTitle')} description={t('auth.registerDescription')} footer={<>{t('auth.hasAccount')} <AuthLink href="/login">{t('auth.loginLink')}</AuthLink></>}>
    <form className="space-y-4" onSubmit={submit} noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label={t('auth.firstName')} value={values.firstName} onChange={(event) => update('firstName', event.target.value)} placeholder={t('auth.firstNamePlaceholder')} autoComplete="given-name" error={errors.firstName} required />
        <Input label={t('auth.lastName')} value={values.lastName} onChange={(event) => update('lastName', event.target.value)} placeholder={t('auth.lastNamePlaceholder')} autoComplete="family-name" error={errors.lastName} required />
      </div>
      <Input label={t('auth.email')} type="email" value={values.email} onChange={(event) => update('email', event.target.value)} placeholder={t('auth.emailPlaceholder')} autoComplete="email" error={errors.email} required />
      <Input label={t('auth.password')} type="password" value={values.password} onChange={(event) => update('password', event.target.value)} placeholder={t('auth.passwordMinPlaceholder')} autoComplete="new-password" error={errors.password} required />
      <Field error={errors.terms}>
        <label className="inline-flex items-start gap-2 text-xs leading-5 text-muted"><input type="checkbox" checked={values.terms} onChange={(event) => update('terms', event.target.checked)} aria-invalid={Boolean(errors.terms)} className="mt-1 size-4 shrink-0 accent-coral" />{t('auth.terms')}</label>
      </Field>
      <AuthMessage>{error}</AuthMessage><AuthMessage tone="success">{success}</AuthMessage>
      <Button type="submit" size="lg" className="h-12 w-full text-sm" disabled={pending}>{pending ? t('auth.pendingRegister') : t('auth.register')}</Button>
    </form>
  </AuthCard>;
}
