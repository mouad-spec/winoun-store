import type { Metadata } from 'next';
import { AuthCard } from '@/components/account/auth-card';

export const metadata: Metadata = {
  title: 'Reset Password',
  robots: { index: false, follow: false },
};

export default function ForgotPasswordPage() {
  return (
    <div className="container-luxe flex min-h-[70vh] items-center py-12">
      <AuthCard mode="forgot" />
    </div>
  );
}
