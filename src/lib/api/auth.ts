export type AuthUser = {
  id: string;
  name?: string;
  email?: string;
  phone?: string;
};

export type LoginRequest = { identifier: string; password: string; remember?: boolean };
export type RegisterRequest = { firstName: string; lastName: string; email: string; password: string; termsAccepted: boolean };
export type ForgotPasswordRequest = { email: string };
export type VerifyOtpRequest = { email: string; code: string };

export type LoginResponse = { user: AuthUser; token?: string };
export type RegisterResponse = { user: AuthUser; token?: string };
export type ForgotPasswordResponse = { requestId?: string; email: string };
export type VerifyOtpResponse = { verified: boolean; token?: string };

export type AuthResult<T> =
  | { ok: true; data: T }
  | { ok: false; code: 'unavailable' | 'invalid' | 'error'; message: string };

const unavailableMessage = 'سرویس احراز هویت در دسترس نیست.';

async function request<T>(path: string, body: unknown, validate: (value: unknown) => value is T): Promise<AuthResult<T>> {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL?.trim();
  if (!baseUrl) return { ok: false, code: 'unavailable', message: unavailableMessage };

  try {
    const response = await fetch(`${baseUrl.replace(/\/$/, '')}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    });
    const payload = (await response.json().catch(() => undefined)) as { data?: unknown; message?: string } | undefined;
    if (!response.ok) {
      return { ok: false, code: response.status === 400 ? 'invalid' : 'error', message: payload?.message ?? 'درخواست شما انجام نشد.' };
    }
    const data: unknown = payload?.data ?? payload;
    if (!validate(data)) return { ok: false, code: 'error', message: 'پاسخ سرویس احراز هویت معتبر نیست.' };
    return { ok: true, data };
  } catch {
    return { ok: false, code: 'error', message: 'ارتباط با سرویس احراز هویت برقرار نشد.' };
  }
}

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null;
const hasUser = (value: unknown): value is LoginResponse => isRecord(value) && isRecord(value.user) && typeof value.user.id === 'string';
const hasEmail = (value: unknown): value is ForgotPasswordResponse => isRecord(value) && typeof value.email === 'string';
const isVerified = (value: unknown): value is VerifyOtpResponse => isRecord(value) && value.verified === true;

export function login(requestBody: LoginRequest) {
  return request<LoginResponse>('/auth/login', requestBody, hasUser);
}

export function register(requestBody: RegisterRequest) {
  return request<RegisterResponse>('/auth/register', requestBody, hasUser);
}

export function requestPasswordReset(requestBody: ForgotPasswordRequest) {
  return request<ForgotPasswordResponse>('/auth/forgot-password', requestBody, hasEmail);
}

export function verifyOtp(requestBody: VerifyOtpRequest) {
  return request<VerifyOtpResponse>('/auth/verify-otp', requestBody, isVerified);
}
