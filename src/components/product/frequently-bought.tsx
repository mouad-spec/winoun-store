'use client';

import * as React from 'react';
import Link from 'next/link';
import { Plus, Check } from 'lucide-react';
import { toast } from 'sonner';
import type { Product } from '@/types';
import { SmartImage } from '@/components/shared/smart-image';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { useCart } from '@/store/cart';
import { formatPrice } from '@/lib/utils';

export function FrequentlyBought({
  product,
  suggestions,
}: {
  product: Product;
  suggestions: Product[];
}) {
  const bundle = [product, ...suggestions.slice(0, 2)];
  const [selected, setSelected] = React.useState<Record<string, boolean>>(
    Object.fromEntries(bundle.map((p) => [p.id, true])),
  );
  const add = useCart((s) => s.add);

  const total = bundle
    .filter((p) => selected[p.id])
    .reduce((sum, p) => sum + p.price, 0);
  const count = bundle.filter((p) => selected[p.id]).length;

  const addAll = () => {
    bundle
      .filter((p) => selected[p.id])
      .forEach((p) => {
        const v = p.variants.find((x) => x.inStock) ?? p.variants[0];
        add({ productId: p.id, variantId: v.id, quantity: 1 });
      });
    toast.success(`Added ${count} ${count === 1 ? 'item' : 'items'} to your bag`);
  };

  if (suggestions.length < 2) return null;

  return (
    <section className="rounded-2xl border border-border bg-secondary/30 p-6 md:p-8">
      <h2 className="font-display text-2xl">Frequently Bought Together</h2>
      <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-center">
        <div className="flex flex-1 flex-wrap items-center gap-3">
          {bundle.map((p, i) => (
            <React.Fragment key={p.id}>
              <Link href={`/product/${p.slug}`} className="group flex w-32 flex-col gap-2">
                <div className="relative aspect-square overflow-hidden rounded-lg bg-background">
                  <SmartImage src={p.images[0].url} alt={p.name} fill sizes="128px" fallbackLabel={p.name} className="object-cover transition-transform group-hover:scale-105" />
                  <div className="absolute left-2 top-2">
                    <Checkbox
                      checked={selected[p.id]}
                      onCheckedChange={(v) => setSelected((s) => ({ ...s, [p.id]: !!v }))}
                      onClick={(e) => e.preventDefault()}
                    />
                  </div>
                </div>
                <p className="line-clamp-2 text-xs leading-snug">{p.name}</p>
                <p className="text-xs font-medium">{formatPrice(p.price)}</p>
              </Link>
              {i < bundle.length - 1 && <Plus className="h-5 w-5 shrink-0 text-muted-foreground" />}
            </React.Fragment>
          ))}
        </div>

        <div className="flex shrink-0 flex-col gap-3 border-t border-border pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <div>
            <p className="text-xs uppercase tracking-luxe text-muted-foreground">Total for {count}</p>
            <p className="font-display text-3xl">{formatPrice(total)}</p>
          </div>
          <Button variant="gold" onClick={addAll} disabled={count === 0}>
            <Check className="h-4 w-4" /> Add bundle to bag
          </Button>
        </div>
      </div>
    </section>
  );
}
