'use client';

import * as React from 'react';
import Link from 'next/link';
import { Heart, ShoppingBag, BarChart3 } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import type { Product } from '@/types';
import { cn, formatPrice } from '@/lib/utils';
import { getBrand } from '@/lib/data/brands';
import { SmartImage } from '@/components/shared/smart-image';
import { Stars } from '@/components/shared/stars';
import { Badge } from '@/components/ui/badge';
import { useWishlist, useCompare } from '@/store/wishlist';
import { useCart } from '@/store/cart';
import { useMounted } from '@/hooks/use-mounted';

export function ProductCard({
  product,
  index = 0,
}: {
  product: Product;
  index?: number;
}) {
  const brand = getBrand(product.brandSlug);
  const mounted = useMounted();
  const wishlisted = useWishlist((s) => s.ids.includes(product.id));
  const toggleWish = useWishlist((s) => s.toggle);
  const compared = useCompare((s) => s.ids.includes(product.id));
  const toggleCompare = useCompare((s) => s.toggle);
  const addToCart = useCart((s) => s.add);

  const onQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    const variant = product.variants.find((v) => v.inStock) ?? product.variants[0];
    addToCart({ productId: product.id, variantId: variant.id, quantity: 1 });
    toast.success('Added to your bag', {
      description: `${product.name} — ${variant.name}`,
    });
  };

  const onWish = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleWish(product.id);
    toast(wishlisted ? 'Removed from wishlist' : 'Saved to wishlist', {
      description: product.name,
    });
  };

  const onCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleCompare(product.id);
    toast(compared ? 'Removed from comparison' : 'Added to comparison', {
      description: product.name,
    });
  };

  const primaryBadge = product.badges[0];
  const soldOut = product.stock <= 0;

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.3), ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
    >
      <Link href={`/product/${product.slug}`} className="block">
        {/* Image */}
        <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-secondary">
          <SmartImage
            src={product.images[0].url}
            alt={product.images[0].alt}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            fallbackLabel={product.name}
            className="object-cover transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-0"
          />
          {product.images[1] && (
            <SmartImage
              src={product.images[1].url}
              alt={product.images[1].alt}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              fallbackLabel={product.name}
              className="object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
            />
          )}
          {/* sheen sweep on hover */}
          <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-1000 ease-out group-hover:translate-x-full" />

          {/* Badges */}
          <div className="absolute left-3 top-3 flex flex-col gap-1.5">
            {primaryBadge && (
              <Badge variant={primaryBadge === 'Sale' ? 'sale' : primaryBadge === 'New' ? 'new' : 'gold'}>
                {primaryBadge}
              </Badge>
            )}
            {soldOut && <Badge variant="muted">Sold Out</Badge>}
          </div>

          {/* Top-right actions */}
          <div className="absolute right-3 top-3 flex flex-col gap-2">
            <button
              type="button"
              onClick={onWish}
              aria-label="Add to wishlist"
              className="grid h-9 w-9 place-items-center rounded-full glass text-foreground/80 transition-all hover:text-[hsl(var(--gold))] hover:shadow-soft"
            >
              <Heart className={cn('h-4 w-4 transition-all', mounted && wishlisted && 'fill-[hsl(var(--gold))] text-[hsl(var(--gold))]')} />
            </button>
            <button
              type="button"
              onClick={onCompare}
              aria-label="Add to comparison"
              className={cn(
                'grid h-9 w-9 place-items-center rounded-full glass text-foreground/80 opacity-0 transition-all duration-300 hover:text-[hsl(var(--gold))] group-hover:opacity-100',
                mounted && compared && 'text-[hsl(var(--gold))] opacity-100',
              )}
            >
              <BarChart3 className="h-4 w-4" />
            </button>
          </div>

          {/* Quick add */}
          {!soldOut && (
            <div className="absolute inset-x-3 bottom-3 translate-y-3 opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100">
              <button
                type="button"
                onClick={onQuickAdd}
                className="flex w-full items-center justify-center gap-2 rounded-md bg-background/90 py-3 text-xs font-medium uppercase tracking-luxe text-foreground shadow-luxe backdrop-blur-md transition-colors hover:bg-foreground hover:text-background"
              >
                <ShoppingBag className="h-4 w-4" />
                Add to Bag
              </button>
            </div>
          )}
        </div>

        {/* Details */}
        <div className="mt-4 flex flex-col gap-1.5 px-0.5">
          {brand && (
            <span className="text-[0.65rem] uppercase tracking-luxe text-muted-foreground">
              {brand.name}
            </span>
          )}
          <h3 className="font-display text-base font-medium leading-snug transition-colors group-hover:text-[hsl(var(--gold))]">
            {product.name}
          </h3>
          <div className="flex items-center gap-2">
            <Stars rating={product.rating} size={13} />
            <span className="text-xs text-muted-foreground">({product.reviewCount.toLocaleString()})</span>
          </div>
          <div className="mt-1 flex items-center gap-2">
            <span className="font-medium tracking-tight">{formatPrice(product.price)}</span>
            {product.compareAtPrice && (
              <span className="text-xs text-muted-foreground line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
