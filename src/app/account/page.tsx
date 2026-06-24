import type { Metadata } from 'next';
import { AccountDashboard } from '@/components/account/account-dashboard';

export const metadata: Metadata = {
  title: 'My Account',
  description: 'Manage your winoun account, orders and rewards.',
  robots: { index: false, follow: false },
};

export default function AccountPage() {
  return (
    <div className="container-luxe py-10 md:py-14">
      <AccountDashboard view="overview" />
    </div>
  );
}
