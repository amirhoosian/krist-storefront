import { AuthShell } from '@/components/auth/auth-shell';
import { LoginForm } from '@/components/auth/login-form';
import { authMedia } from '@/data/auth-media';

export default function LoginPage() {
  return <AuthShell image={authMedia.login}><LoginForm /></AuthShell>;
}
