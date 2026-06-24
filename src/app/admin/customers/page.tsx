import { customers } from '@/lib/data/admin';
import { AdminHeader, Table } from '@/components/admin/ui';
import { Badge } from '@/components/ui/badge';
import { SmartImage } from '@/components/shared/smart-image';
import { formatPrice, formatDate, cn } from '@/lib/utils';

const tierColors: Record<string, string> = {
  vip: 'bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300',
  active: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300',
  dormant: 'bg-stone-200 text-stone-700 dark:bg-stone-500/15 dark:text-stone-300',
};

export default function AdminCustomersPage() {
  return (
    <div>
      <AdminHeader
        title="Customers"
        subtitle={`${customers.length} customers · ${customers.filter((c) => c.status === 'vip').length} VIP`}
      />
      <Table head={['Customer', 'Tier', 'Orders', 'Lifetime Value', 'Joined', 'Status']}>
        {customers.map((c) => (
          <tr key={c.id} className="transition-colors hover:bg-secondary/30">
            <td className="px-5 py-3">
              <div className="flex items-center gap-3">
                <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-secondary">
                  <SmartImage src={c.avatar} alt={c.name} fill sizes="40px" fallbackLabel={c.name} className="object-cover" />
                </div>
                <div>
                  <p className="font-medium">{c.name}</p>
                  <p className="text-xs text-muted-foreground">{c.email}</p>
                </div>
              </div>
            </td>
            <td className="px-5 py-3 text-muted-foreground">{c.tier}</td>
            <td className="px-5 py-3">{c.orders}</td>
            <td className="px-5 py-3 font-medium">{formatPrice(c.lifetimeValue)}</td>
            <td className="px-5 py-3 text-muted-foreground">{formatDate(c.joinedAt)}</td>
            <td className="px-5 py-3"><Badge className={cn('border-transparent capitalize', tierColors[c.status])}>{c.status}</Badge></td>
          </tr>
        ))}
      </Table>
    </div>
  );
}
