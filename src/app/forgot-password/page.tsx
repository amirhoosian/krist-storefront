import { AuthShell } from '@/components/auth/auth-shell';
import { ForgotPasswordForm } from '@/components/auth/forgot-password-form';
import { authMedia } from '@/data/auth-media';

export default function ForgotPasswordPage() {
  return <AuthShell image={authMedia.forgot}><ForgotPasswordForm /></AuthShell>;
}
