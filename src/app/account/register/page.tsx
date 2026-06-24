import type { Metadata } from 'next';
import { AuthCard } from '@/components/account/auth-card';

export const metadata: Metadata = {
  title: 'Create Account',
  description: 'Join winoun and enjoy 15% off your first order.',
  robots: { index: false, follow: false },
};

export default function RegisterPage() {
  return (
    <div className="container-luxe flex min-h-[70vh] items-center py-12">
      <AuthCard mode="register" />
    </div>
  );
}
