import { orders, statusColors } from '@/lib/data/admin';
import { AdminHeader, Table } from '@/components/admin/ui';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatPrice, formatDate, cn } from '@/lib/utils';

export default function AdminOrdersPage() {
  return (
    <div>
      <AdminHeader
        title="Orders"
        subtitle={`${orders.length} orders · ${orders.filter((o) => o.status === 'pending' || o.status === 'processing').length} need attention`}
        action={<Button variant="outline" size="sm">Export CSV</Button>}
      />
      <Table head={['Order', 'Customer', 'Date', 'Items', 'Status', 'Total']}>
        {orders.map((o) => (
          <tr key={o.id} className="transition-colors hover:bg-secondary/30">
            <td className="px-5 py-4 font-medium">{o.number}</td>
            <td className="px-5 py-4">
              <p>{o.customer}</p>
              <p className="text-xs text-muted-foreground">{o.email}</p>
            </td>
            <td className="px-5 py-4 text-muted-foreground">{formatDate(o.date)}</td>
            <td className="px-5 py-4 text-muted-foreground">{o.items.reduce((n, i) => n + i.quantity, 0)}</td>
            <td className="px-5 py-4"><Badge className={cn('border-transparent', statusColors[o.status])}>{o.status}</Badge></td>
            <td className="px-5 py-4 font-medium">{formatPrice(o.total)}</td>
          </tr>
        ))}
      </Table>
    </div>
  );
}
