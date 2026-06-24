import { coupons } from '@/lib/data/commerce';
import { AdminHeader, Table } from '@/components/admin/ui';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatDate } from '@/lib/utils';

export default function AdminCouponsPage() {
  return (
    <div>
      <AdminHeader
        title="Coupons"
        subtitle={`${coupons.filter((c) => c.active).length} active codes`}
        action={<Button variant="gold" size="sm">+ Create Coupon</Button>}
      />
      <Table head={['Code', 'Description', 'Type', 'Value', 'Used', 'Expires', 'Status']}>
        {coupons.map((c) => (
          <tr key={c.code} className="transition-colors hover:bg-secondary/30">
            <td className="px-5 py-4">
              <span className="rounded-md border border-dashed border-border px-2 py-1 font-mono text-xs font-medium">{c.code}</span>
            </td>
            <td className="px-5 py-4 text-muted-foreground">{c.description}</td>
            <td className="px-5 py-4 capitalize text-muted-foreground">{c.type}</td>
            <td className="px-5 py-4 font-medium">
              {c.type === 'percentage' ? `${c.value}%` : c.type === 'fixed' ? `$${c.value}` : 'Free ship'}
            </td>
            <td className="px-5 py-4 text-muted-foreground">{c.usageCount.toLocaleString()}</td>
            <td className="px-5 py-4 text-muted-foreground">{formatDate(c.expiresAt)}</td>
            <td className="px-5 py-4">
              <Badge variant={c.active ? 'default' : 'muted'} className="border-transparent">{c.active ? 'Active' : 'Inactive'}</Badge>
            </td>
          </tr>
        ))}
      </Table>
    </div>
  );
}
