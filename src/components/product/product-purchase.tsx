'use client';

import * as React from 'react';
import Link from 'next/link';
import { Heart, Minus, Plus, ShoppingBag, Check, Truck, RefreshCw, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import type { Product } from '@/types';
import { getBrand } from '@/lib/data/brands';
import { cn, formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Stars } from '@/components/shared/stars';
import { useCart } from '@/store/cart';
import { useWishlist } from '@/store/wishlist';
import { useMounted } from '@/hooks/use-mounted';

export function ProductPurchase({ product }: { product: Product }) {
  const brand = getBrand(product.brandSlug);
  const mounted = useMounted();
  const [variantId, setVariantId] = React.useState(
    (product.variants.find((v) => v.inStock) ?? product.variants[0]).id,
  );
  const [qty, setQty] = React.useState(1);

  const variant = product.variants.find((v) => v.id === variantId)!;
  const add = useCart((s) => s.add);
  const wishlisted = useWishlist((s) => s.ids.includes(product.id));
  const toggleWish = useWishlist((s) => s.toggle);

  const onAdd = () => {
    add({ productId: product.id, variantId: variant.id, quantity: qty });
    toast.success('Added to your bag', { description: `${product.name} · ${variant.name} × ${qty}` });
  };

  const isShade = product.variants[0]?.type === 'shade';
  const lowStock = variant.stock > 0 && variant.stock <= 10;

  return (
    <div className="flex flex-col">
      {brand && (
        <Link href={`/brands/${brand.slug}`} className="text-xs uppercase tracking-luxe text-muted-foreground transition-colors hover:text-[hsl(var(--gold))]">
          {brand.name}
        </Link>
      )}
      <h1 className="mt-2 font-display text-3xl font-light leading-tight md:text-4xl">{product.name}</h1>
      <p className="mt-1 text-muted-foreground">{product.subtitle}</p>

      <div className="mt-4 flex items-center gap-3">
        <Stars rating={product.rating} size={16} />
        <a href="#reviews" className="text-sm text-muted-foreground underline-offset-4 hover:underline">
          {product.rating.toFixed(1)} · {product.reviewCount.toLocaleString()} reviews
        </a>
      </div>

      <div className="mt-6 flex items-end gap-3">
        <span className="font-display text-3xl">{formatPrice(variant.price)}</span>
        {product.compareAtPrice && (
          <>
            <span className="pb-1 text-base text-muted-foreground line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
            <Badge variant="sale" className="mb-1.5">Save {formatPrice(product.compareAtPrice - product.price)}</Badge>
          </>
        )}
      </div>

      <p className="mt-6 text-pretty leading-relaxed text-muted-foreground">{product.description}</p>

      <Separator className="my-7" />

      {/* Variants */}
      <div>
        <p className="eyebrow mb-3">{isShade ? 'Shade' : 'Size'} — <span className="text-foreground">{variant.name}</span></p>
        <div className="flex flex-wrap gap-2.5">
          {product.variants.map((v) => {
            const selected = v.id === variantId;
            if (isShade) {
              return (
                <button
                  key={v.id}
                  disabled={!v.inStock}
                  onClick={() => setVariantId(v.id)}
                  aria-label={v.name}
                  title={v.name}
                  className={cn(
                    'relative h-10 w-10 rounded-full border transition-all disabled:cursor-not-allowed disabled:opacity-30',
                    selected ? 'border-[hsl(var(--gold))] ring-2 ring-[hsl(var(--gold)/0.3)] ring-offset-2 ring-offset-background' : 'border-border',
                  )}
                  style={{ backgroundColor: v.swatch }}
                >
                  {selected && <Check className="absolute inset-0 m-auto h-4 w-4 text-white mix-blend-difference" />}
                  {!v.inStock && <span className="absolute inset-0 m-auto h-px w-12 rotate-45 bg-muted-foreground/60" />}
                </button>
              );
            }
            return (
              <button
                key={v.id}
                disabled={!v.inStock}
                onClick={() => setVariantId(v.id)}
                className={cn(
                  'min-w-[4.5rem] rounded-md border px-4 py-2.5 text-sm transition-all disabled:cursor-not-allowed disabled:opacity-40',
                  selected ? 'border-[hsl(var(--gold))] bg-accent' : 'border-border hover:border-foreground/40',
                )}
              >
                <span className="block font-medium">{v.name}</span>
                <span className="block text-xs text-muted-foreground">{formatPrice(v.price)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {lowStock && (
        <p className="mt-4 flex items-center gap-2 text-sm text-amber-600 dark:text-amber-400">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500" />
          Only {variant.stock} left — almost gone
        </p>
      )}

      {/* Quantity + actions */}
      <div className="mt-7 flex items-stretch gap-3">
        <div className="flex items-center rounded-md border border-border">
          <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease" className="grid h-12 w-12 place-items-center text-muted-foreground hover:text-foreground">
            <Minus className="h-4 w-4" />
          </button>
          <span className="w-8 text-center tabular-nums">{qty}</span>
          <button onClick={() => setQty((q) => Math.min(variant.stock || 99, q + 1))} aria-label="Increase" className="grid h-12 w-12 place-items-center text-muted-foreground hover:text-foreground">
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <Button variant="gold" size="lg" className="flex-1" onClick={onAdd} disabled={!variant.inStock}>
          <ShoppingBag className="h-4 w-4" />
          {variant.inStock ? 'Add to Bag' : 'Sold Out'}
        </Button>

        <Button
          variant="outline"
          size="icon"
          className="h-12 w-12"
          aria-label="Add to wishlist"
          onClick={() => {
            toggleWish(product.id);
            toast(wishlisted ? 'Removed from wishlist' : 'Saved to wishlist', { description: product.name });
          }}
        >
          <Heart className={cn('h-5 w-5', mounted && wishlisted && 'fill-[hsl(var(--gold))] text-[hsl(var(--gold))]')} />
        </Button>
      </div>

      <Button asChild variant="ghost" size="sm" className="mt-3 self-start text-muted-foreground">
        <Link href="/checkout">Buy now — express checkout →</Link>
      </Button>

      {/* Reassurance */}
      <div className="mt-8 grid grid-cols-1 gap-3 rounded-lg border border-border bg-secondary/30 p-5 sm:grid-cols-3">
        {[
          { icon: Truck, t: 'Free delivery', s: 'Orders over $100' },
          { icon: RefreshCw, t: '30-day returns', s: 'Easy & free' },
          { icon: ShieldCheck, t: '100% authentic', s: 'Guaranteed' },
        ].map(({ icon: Icon, t, s }) => (
          <div key={t} className="flex items-center gap-3">
            <Icon className="h-5 w-5 shrink-0 text-[hsl(var(--gold))]" strokeWidth={1.5} />
            <div>
              <p className="text-xs font-medium">{t}</p>
              <p className="text-xs text-muted-foreground">{s}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
