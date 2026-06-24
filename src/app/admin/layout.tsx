import type { Metadata } from 'next';
import { AdminSidebar, AdminMobileBar } from '@/components/admin/admin-sidebar';

export const metadata: Metadata = {
  title: 'Admin',
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-secondary/20">
      <AdminSidebar />
      <div className="flex-1">
        <AdminMobileBar />
        <main className="p-5 md:p-8">{children}</main>
      </div>
    </div>
  );
}
