import { AuthShell } from '@/components/auth/auth-shell';
import { OtpForm } from '@/components/auth/otp-form';
import { authMedia } from '@/data/auth-media';

export default function EnterOtpPage() {
  return <AuthShell image={authMedia.otp}><OtpForm /></AuthShell>;
}
