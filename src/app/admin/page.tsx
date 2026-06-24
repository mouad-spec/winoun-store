import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { kpis, orders, topProducts, statusColors } from '@/lib/data/admin';
import { StatCard, AdminHeader } from '@/components/admin/ui';
import { RevenueChart, TrafficDonut } from '@/components/admin/charts';
import { Badge } from '@/components/ui/badge';
import { formatPrice, formatDate, cn } from '@/lib/utils';

export default function AdminDashboard() {
  return (
    <div>
      <AdminHeader title="Dashboard" subtitle="Welcome back — here’s your store at a glance." />

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard {...kpis.revenue} />
        <StatCard {...kpis.orders} />
        <StatCard {...kpis.aov} />
        <StatCard {...kpis.conversion} />
      </div>

      {/* Charts */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <RevenueChart />
        <TrafficDonut />
      </div>

      {/* Recent orders + top products */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="rounded-xl border border-border bg-card p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg">Recent Orders</h3>
            <Link href="/admin/orders" className="flex items-center gap-1 text-xs uppercase tracking-luxe text-[hsl(var(--gold))]">
              View all <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-border">
            {orders.slice(0, 5).map((o) => (
              <li key={o.id} className="flex items-center justify-between gap-4 py-3">
                <div>
                  <p className="text-sm font-medium">{o.number}</p>
                  <p className="text-xs text-muted-foreground">{o.customer} · {formatDate(o.date)}</p>
                </div>
                <div className="flex items-center gap-4">
                  <Badge className={cn('border-transparent', statusColors[o.status])}>{o.status}</Badge>
                  <span className="w-16 text-right text-sm font-medium">{formatPrice(o.total)}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="font-display text-lg">Top Products</h3>
          <ul className="mt-4 space-y-4">
            {topProducts.map((p, i) => (
              <li key={p.name} className="flex items-center gap-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-secondary text-xs font-medium">{i + 1}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{p.name}</p>
                  <p className="text-xs text-muted-foreground">{p.sold.toLocaleString()} sold</p>
                </div>
                <span className="text-sm font-medium">{formatPrice(p.revenue)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
