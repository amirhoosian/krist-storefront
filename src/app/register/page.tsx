import { AuthShell } from '@/components/auth/auth-shell';
import { RegisterForm } from '@/components/auth/register-form';
import { authMedia } from '@/data/auth-media';

export default function RegisterPage() {
  return <AuthShell image={authMedia.register}><RegisterForm /></AuthShell>;
}
