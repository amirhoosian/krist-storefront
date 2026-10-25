'use client';

import { useEffect, useRef, useState } from 'react';
import { AuthCard, AuthLink } from '@/components/auth/auth-card';
import { AuthMessage } from '@/components/auth/auth-message';
import { isEmail, toLatinDigits } from '@/components/auth/validation';
import { useLocale } from '@/components/providers/theme-locale-provider';
import { Button } from '@/components/ui/button';
import { Field } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { verifyOtp } from '@/lib/api/auth';

const codeLength = 6;

export function OtpForm() {
  const { t } = useLocale();
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [emailError, setEmailError] = useState('');
  const [codeError, setCodeError] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [pending, setPending] = useState(false);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get('email');
    if (value) setEmail(value);
  }, []);

  function updateDigit(index: number, digit: string) {
    const digits = code.padEnd(codeLength, ' ').split('');
    digits[index] = digit;
    setCode(digits.join('').replace(/\s+$/, ''));
    setCodeError('');
  }

  function handlePaste(event: React.ClipboardEvent<HTMLInputElement>) {
    event.preventDefault();
    const digits = toLatinDigits(event.clipboardData.getData('text')).replace(/\D/g, '').slice(0, codeLength);
    setCode(digits);
    inputRefs.current[Math.min(digits.length, codeLength - 1)]?.focus();
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setEmailError('');
    setCodeError('');
    setError('');
    setSuccess('');
    const normalizedCode = toLatinDigits(code);
    if (!isEmail(email)) setEmailError(t('auth.validationEmail'));
    if (!/^\d{6}$/.test(normalizedCode)) setCodeError(t('auth.validationOtp'));
    if (!isEmail(email) || !/^\d{6}$/.test(normalizedCode)) return;
    setPending(true);
    const result = await verifyOtp({ email: email.trim(), code: normalizedCode });
    setPending(false);
    if (result.ok) setSuccess(t('auth.otpSuccess'));
    else setError(result.code === 'unavailable' ? t('auth.serviceUnavailable') : result.code === 'invalid' ? t('auth.requestInvalid') : t('auth.requestFailed'));
  }

  return <AuthCard eyebrow={t('auth.otpEyebrow')} title={t('auth.otpTitle')} description={t('auth.otpDescription')} footer={<>{t('auth.wrongEmail')} <AuthLink href="/forgot-password">{t('auth.editEmail')}</AuthLink></>}>
    <form className="space-y-5" onSubmit={submit} noValidate>
      <Input label={t('auth.email')} type="email" value={email} onChange={(event) => { setEmail(event.target.value); setEmailError(''); }} placeholder={t('auth.emailPlaceholder')} autoComplete="email" error={emailError} required />
      <Field label={t('auth.otp')} error={codeError} required>
        <div className="grid grid-cols-6 gap-2" dir="ltr">
          {Array.from({ length: codeLength }, (_, index) => <Input key={index} ref={(node) => { inputRefs.current[index] = node; }} aria-label={`${t('auth.otp')} ${index + 1}`} value={code[index] ?? ''} onChange={(event) => { const digit = toLatinDigits(event.target.value).replace(/\D/g, '').slice(-1); updateDigit(index, digit); if (digit && index < codeLength - 1) inputRefs.current[index + 1]?.focus(); }} onKeyDown={(event) => { if (event.key === 'Backspace' && !code[index] && index > 0) inputRefs.current[index - 1]?.focus(); }} onPaste={handlePaste} inputMode="numeric" maxLength={1} autoComplete={index === 0 ? 'one-time-code' : 'off'} className="px-0 text-center text-lg" />)}
        </div>
      </Field>
      <AuthMessage>{error}</AuthMessage><AuthMessage tone="success">{success}</AuthMessage>
      <Button type="submit" size="lg" className="h-12 w-full text-sm" disabled={pending}>{pending ? t('auth.pendingVerify') : t('auth.verifyCode')}</Button>
    </form>
  </AuthCard>;
}
