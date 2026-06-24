import type { Metadata } from 'next';
import { AccountDashboard } from '@/components/account/account-dashboard';

export const metadata: Metadata = {
  title: 'Order History',
  robots: { index: false, follow: false },
};

export default function OrdersPage() {
  return (
    <div className="container-luxe py-10 md:py-14">
      <AccountDashboard view="orders" />
    </div>
  );
}
