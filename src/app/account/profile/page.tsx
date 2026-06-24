import type { Metadata } from 'next';
import { AccountDashboard } from '@/components/account/account-dashboard';

export const metadata: Metadata = {
  title: 'Profile',
  robots: { index: false, follow: false },
};

export default function ProfilePage() {
  return (
    <div className="container-luxe py-10 md:py-14">
      <AccountDashboard view="profile" />
    </div>
  );
}
