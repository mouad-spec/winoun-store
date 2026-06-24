'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard, ShoppingCart, Package, Users, Ticket, Star, ArrowLeft, Store,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const nav = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Orders', href: '/admin/orders', icon: ShoppingCart },
  { label: 'Products', href: '/admin/products', icon: Package },
  { label: 'Customers', href: '/admin/customers', icon: Users },
  { label: 'Coupons', href: '/admin/coupons', icon: Ticket },
  { label: 'Reviews', href: '/admin/reviews', icon: Star },
];

export function AdminSidebar() {
  const pathname = usePathname();
  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-border bg-card lg:flex">
      <div className="flex h-16 items-center border-b border-border px-6">
        <Link href="/admin" className="font-display text-xl tracking-wider2">winoun</Link>
        <span className="ml-2 rounded bg-gold-sheen px-1.5 py-0.5 text-[0.55rem] font-semibold uppercase tracking-luxe text-noir">Admin</span>
      </div>

      <nav className="flex-1 space-y-1 p-3">
        {nav.map(({ label, href, icon: Icon }) => {
          const active = href === '/admin' ? pathname === '/admin' : pathname.startsWith(href);
          return (
            <Link key={href} href={href} className={cn('flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors', active ? 'bg-accent font-medium text-foreground' : 'text-muted-foreground hover:bg-accent/50 hover:text-foreground')}>
              <Icon className="h-4 w-4" /> {label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-3">
        <Link href="/" className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-accent/50 hover:text-foreground">
          <ArrowLeft className="h-4 w-4" /> Back to store
        </Link>
        <div className="mt-2 flex items-center gap-3 rounded-lg bg-secondary/50 px-3 py-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-foreground text-xs font-medium text-background">AD</span>
          <div className="text-xs">
            <p className="font-medium text-foreground">Admin User</p>
            <p className="text-muted-foreground">admin@winoun</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

export function AdminMobileBar() {
  return (
    <div className="flex items-center gap-2 border-b border-border bg-card px-4 py-3 lg:hidden">
      <Store className="h-5 w-5 text-[hsl(var(--gold))]" />
      <span className="font-display text-lg tracking-wider2">winoun Admin</span>
    </div>
  );
}
