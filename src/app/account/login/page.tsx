import type { Metadata } from 'next';
import { AuthCard } from '@/components/account/auth-card';

export const metadata: Metadata = {
  title: 'Sign In',
  description: 'Sign in to your winoun account.',
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <div className="container-luxe flex min-h-[70vh] items-center py-12">
      <AuthCard mode="login" />
    </div>
  );
}
