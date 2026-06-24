import { products, getBrand } from '@/lib/data';
import { AdminHeader, Table } from '@/components/admin/ui';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { SmartImage } from '@/components/shared/smart-image';
import { formatPrice } from '@/lib/utils';

export default function AdminProductsPage() {
  const lowStock = products.filter((p) => p.stock <= 30).length;

  return (
    <div>
      <AdminHeader
        title="Products & Inventory"
        subtitle={`${products.length} products · ${lowStock} low on stock`}
        action={<Button variant="gold" size="sm">+ Add Product</Button>}
      />
      <Table head={['Product', 'Brand', 'Category', 'Price', 'Stock', 'Status']}>
        {products.map((p) => {
          const brand = getBrand(p.brandSlug);
          const status = p.stock <= 0 ? 'out' : p.stock <= 30 ? 'low' : 'in';
          return (
            <tr key={p.id} className="transition-colors hover:bg-secondary/30">
              <td className="px-5 py-3">
                <div className="flex items-center gap-3">
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-md bg-secondary">
                    <SmartImage src={p.images[0].url} alt={p.name} fill sizes="44px" fallbackLabel={p.name} className="object-cover" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-medium">{p.name}</p>
                    <p className="text-xs text-muted-foreground">{p.sku}</p>
                  </div>
                </div>
              </td>
              <td className="px-5 py-3 text-muted-foreground">{brand?.name}</td>
              <td className="px-5 py-3 capitalize text-muted-foreground">{p.category.replace('-', ' ')}</td>
              <td className="px-5 py-3 font-medium">{formatPrice(p.price)}</td>
              <td className="px-5 py-3">{p.stock}</td>
              <td className="px-5 py-3">
                <Badge
                  className="border-transparent"
                  variant={status === 'out' ? 'sale' : status === 'low' ? 'muted' : 'default'}
                >
                  {status === 'out' ? 'Out of stock' : status === 'low' ? 'Low stock' : 'In stock'}
                </Badge>
              </td>
            </tr>
          );
        })}
      </Table>
    </div>
  );
}
