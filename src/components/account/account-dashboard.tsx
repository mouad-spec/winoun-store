'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutGrid, Package, Heart, User, LogOut, Sparkles, ChevronRight, Truck, BadgeCheck,
} from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '@/store/auth';
import { useMounted } from '@/hooks/use-mounted';
import { AuthCard } from './auth-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { orders, statusColors } from '@/lib/data/admin';
import { formatPrice, formatDate, cn } from '@/lib/utils';

const nav = [
  { label: 'Overview', href: '/account', icon: LayoutGrid },
  { label: 'Orders', href: '/account/orders', icon: Package },
  { label: 'Wishlist', href: '/wishlist', icon: Heart },
  { label: 'Profile', href: '/account/profile', icon: User },
];

export function AccountDashboard({ view }: { view: 'overview' | 'orders' | 'profile' }) {
  const mounted = useMounted();
  const router = useRouter();
  const pathname = usePathname();
  const user = useAuth((s) => s.user);
  const logout = useAuth((s) => s.logout);

  if (!mounted) return <div className="h-96" />;
  if (!user) return <div className="py-10"><AuthCard mode="login" /></div>;

  return (
    <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
      {/* Sidebar */}
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-2xl border border-border bg-card p-6">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-gold-sheen font-display text-lg text-noir">
              {user.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
            </div>
            <div>
              <p className="font-medium">{user.name}</p>
              <p className="text-xs text-muted-foreground">{user.email}</p>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between rounded-lg bg-secondary/50 px-3 py-2.5">
            <span className="flex items-center gap-1.5 text-xs"><Sparkles className="h-3.5 w-3.5 text-[hsl(var(--gold))]" /> {user.tier}</span>
            <span className="text-xs font-medium">{user.points.toLocaleString()} pts</span>
          </div>
        </div>

        <nav className="mt-4 flex flex-col gap-1 rounded-2xl border border-border bg-card p-2">
          {nav.map(({ label, href, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link key={href} href={href} className={cn('flex items-center justify-between rounded-lg px-4 py-3 text-sm transition-colors', active ? 'bg-accent font-medium' : 'text-muted-foreground hover:bg-accent/50 hover:text-foreground')}>
                <span className="flex items-center gap-3"><Icon className="h-4 w-4" /> {label}</span>
                <ChevronRight className="h-4 w-4 opacity-40" />
              </Link>
            );
          })}
          <button onClick={() => { logout(); toast('Signed out'); router.push('/'); }} className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-muted-foreground transition-colors hover:bg-accent/50 hover:text-destructive">
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </nav>
      </aside>

      {/* Content */}
      <div>
        {view === 'overview' && <Overview name={user.name} points={user.points} tier={user.tier} />}
        {view === 'orders' && <Orders />}
        {view === 'profile' && <Profile name={user.name} email={user.email} />}
      </div>
    </div>
  );
}

function Overview({ name, points, tier }: { name: string; points: number; tier: string }) {
  const recent = orders.slice(0, 3);
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-light">Welcome back, {name.split(' ')[0]}</h1>
        <p className="mt-1 text-muted-foreground">Here’s what’s happening with your account.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { icon: Package, label: 'Orders', value: '12', sub: 'lifetime' },
          { icon: Sparkles, label: 'Reward points', value: points.toLocaleString(), sub: `${tier} tier` },
          { icon: BadgeCheck, label: 'Saved', value: '$240', sub: 'with offers' },
        ].map(({ icon: Icon, label, value, sub }) => (
          <div key={label} className="rounded-xl border border-border bg-card p-5">
            <Icon className="h-5 w-5 text-[hsl(var(--gold))]" />
            <p className="mt-3 font-display text-3xl">{value}</p>
            <p className="text-xs text-muted-foreground">{label} · {sub}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-border bg-card p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl">Recent orders</h2>
          <Link href="/account/orders" className="text-xs uppercase tracking-luxe text-[hsl(var(--gold))]">View all</Link>
        </div>
        <ul className="mt-5 divide-y divide-border">
          {recent.map((o) => (
            <li key={o.id} className="flex items-center justify-between gap-4 py-4">
              <div>
                <p className="text-sm font-medium">{o.number}</p>
                <p className="text-xs text-muted-foreground">{formatDate(o.date)} · {o.items.length} item(s)</p>
              </div>
              <div className="flex items-center gap-4">
                <Badge className={cn('border-transparent', statusColors[o.status])}>{o.status}</Badge>
                <span className="text-sm font-medium">{formatPrice(o.total)}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Orders() {
  return (
    <div>
      <h1 className="font-display text-3xl font-light">Order History</h1>
      <p className="mt-1 text-muted-foreground">Track and review your past orders.</p>
      <div className="mt-8 space-y-4">
        {orders.map((o) => (
          <div key={o.id} className="rounded-xl border border-border bg-card p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-medium">{o.number}</p>
                <p className="text-xs text-muted-foreground">Placed {formatDate(o.date)} · {o.shippingMethod}</p>
              </div>
              <Badge className={cn('border-transparent', statusColors[o.status])}>{o.status}</Badge>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
              <p className="text-sm text-muted-foreground">{o.items.map((i) => i.productName).join(', ')}</p>
              <span className="font-medium">{formatPrice(o.total)}</span>
            </div>
            {o.trackingNumber && (
              <p className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                <Truck className="h-3.5 w-3.5 text-[hsl(var(--gold))]" /> Tracking: {o.trackingNumber}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function Profile({ name, email }: { name: string; email: string }) {
  return (
    <div>
      <h1 className="font-display text-3xl font-light">Profile</h1>
      <p className="mt-1 text-muted-foreground">Manage your personal details and preferences.</p>
      <form
        onSubmit={(e) => { e.preventDefault(); toast.success('Profile updated'); }}
        className="mt-8 max-w-xl space-y-5 rounded-2xl border border-border bg-card p-6"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-1.5"><Label htmlFor="p-name">Full name</Label><Input id="p-name" defaultValue={name} /></div>
          <div className="grid gap-1.5"><Label htmlFor="p-email">Email</Label><Input id="p-email" type="email" defaultValue={email} /></div>
          <div className="grid gap-1.5"><Label htmlFor="p-phone">Phone</Label><Input id="p-phone" placeholder="+1 (212) 555-0184" /></div>
          <div className="grid gap-1.5"><Label htmlFor="p-dob">Date of birth</Label><Input id="p-dob" placeholder="DD / MM / YYYY" /></div>
        </div>
        <div className="grid gap-1.5"><Label htmlFor="p-addr">Default shipping address</Label><Input id="p-addr" placeholder="760 Madison Avenue, New York, NY 10065" /></div>
        <Button type="submit" variant="gold">Save changes</Button>
      </form>
    </div>
  );
}
