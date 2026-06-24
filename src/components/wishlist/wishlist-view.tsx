'use client';

import Link from 'next/link';
import { Heart, X, ShoppingBag } from 'lucide-react';
import { toast } from 'sonner';
import { SmartImage } from '@/components/shared/smart-image';
import { Button } from '@/components/ui/button';
import { Stars } from '@/components/shared/stars';
import { useWishlist } from '@/store/wishlist';
import { useCart } from '@/store/cart';
import { useMounted } from '@/hooks/use-mounted';
import { products } from '@/lib/data/products';
import { getBrand } from '@/lib/data/brands';
import { formatPrice } from '@/lib/utils';

export function WishlistView() {
  const mounted = useMounted();
  const ids = useWishlist((s) => s.ids);
  const remove = useWishlist((s) => s.remove);
  const add = useCart((s) => s.add);

  const items = ids.map((id) => products.find((p) => p.id === id)).filter(Boolean) as typeof products;

  if (!mounted) return <div className="h-64" />;

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-5 py-24 text-center">
        <div className="grid h-20 w-20 place-items-center rounded-full bg-secondary"><Heart className="h-8 w-8 text-muted-foreground" /></div>
        <div>
          <h2 className="font-display text-2xl">Your wishlist is empty</h2>
          <p className="mt-2 text-muted-foreground">Save your favourites and never lose track of them.</p>
        </div>
        <Button asChild variant="gold" size="lg"><Link href="/shop">Discover Products</Link></Button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((p) => {
        const brand = getBrand(p.brandSlug);
        return (
          <div key={p.id} className="group relative flex flex-col">
            <button onClick={() => { remove(p.id); toast('Removed from wishlist', { description: p.name }); }} aria-label="Remove" className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full glass text-foreground/70 transition-colors hover:text-destructive">
              <X className="h-4 w-4" />
            </button>
            <Link href={`/product/${p.slug}`} className="relative aspect-[3/4] overflow-hidden rounded-lg bg-secondary">
              <SmartImage src={p.images[0].url} alt={p.name} fill sizes="(max-width:768px) 50vw, 33vw" fallbackLabel={p.name} className="object-cover transition-transform duration-700 group-hover:scale-105" />
            </Link>
            <div className="mt-4 flex flex-1 flex-col">
              {brand && <span className="text-[0.65rem] uppercase tracking-luxe text-muted-foreground">{brand.name}</span>}
              <Link href={`/product/${p.slug}`} className="mt-1 font-display text-base transition-colors hover:text-[hsl(var(--gold))]">{p.name}</Link>
              <div className="mt-1 flex items-center gap-2"><Stars rating={p.rating} size={12} /><span className="text-xs text-muted-foreground">({p.reviewCount})</span></div>
              <span className="mt-1 font-medium">{formatPrice(p.price)}</span>
              <Button
                variant="outline"
                className="mt-3"
                onClick={() => {
                  const v = p.variants.find((x) => x.inStock) ?? p.variants[0];
                  add({ productId: p.id, variantId: v.id, quantity: 1 });
                  toast.success('Added to your bag', { description: p.name });
                }}
              >
                <ShoppingBag className="h-4 w-4" /> Add to Bag
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
