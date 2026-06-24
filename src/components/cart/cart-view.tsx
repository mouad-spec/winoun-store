'use client';

import * as React from 'react';
import Link from 'next/link';
import { Minus, Plus, Trash2, Tag, ArrowRight, ShoppingBag, Check, X } from 'lucide-react';
import { toast } from 'sonner';
import { SmartImage } from '@/components/shared/smart-image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/store/cart';
import { useCartTotals } from '@/hooks/use-cart-totals';
import { useMounted } from '@/hooks/use-mounted';
import { findCoupon } from '@/lib/data/commerce';
import { formatPrice } from '@/lib/utils';

export function CartView() {
  const mounted = useMounted();
  const updateQty = useCart((s) => s.updateQty);
  const remove = useCart((s) => s.remove);
  const applyCoupon = useCart((s) => s.applyCoupon);
  const couponCode = useCart((s) => s.couponCode);
  const [code, setCode] = React.useState('');

  const { hydrated, subtotal, discount, tax, total, freeShipping, coupon } = useCartTotals();

  const onApply = () => {
    const found = findCoupon(code);
    if (!found) {
      toast.error('Invalid or expired code');
      return;
    }
    applyCoupon(found.code);
    toast.success(`“${found.code}” applied`, { description: found.description });
    setCode('');
  };

  if (!mounted) {
    return <div className="h-64" />;
  }

  if (hydrated.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-5 py-24 text-center">
        <div className="grid h-20 w-20 place-items-center rounded-full bg-secondary">
          <ShoppingBag className="h-8 w-8 text-muted-foreground" />
        </div>
        <div>
          <h2 className="font-display text-2xl">Your bag is empty</h2>
          <p className="mt-2 text-muted-foreground">Discover the world’s most coveted beauty.</p>
        </div>
        <Button asChild variant="gold" size="lg"><Link href="/shop">Start Shopping</Link></Button>
      </div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
      {/* Items */}
      <div>
        <ul className="divide-y divide-border">
          {hydrated.map((item) => (
            <li key={`${item.productId}-${item.variantId}`} className="flex gap-5 py-6 first:pt-0">
              <Link href={`/product/${item.product.slug}`} className="relative h-32 w-28 shrink-0 overflow-hidden rounded-lg bg-secondary">
                <SmartImage src={item.product.images[0].url} alt={item.product.name} fill sizes="112px" fallbackLabel={item.product.name} className="object-cover" />
              </Link>
              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Link href={`/product/${item.product.slug}`} className="font-display text-lg leading-snug transition-colors hover:text-[hsl(var(--gold))]">
                      {item.product.name}
                    </Link>
                    <p className="text-sm text-muted-foreground">{item.variant.name}</p>
                  </div>
                  <button onClick={() => remove(item.productId, item.variantId)} aria-label="Remove" className="text-muted-foreground transition-colors hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-auto flex items-center justify-between pt-4">
                  <div className="flex items-center rounded-md border border-border">
                    <button onClick={() => updateQty(item.productId, item.variantId, item.quantity - 1)} aria-label="Decrease" className="grid h-9 w-9 place-items-center text-muted-foreground hover:text-foreground">
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm tabular-nums">{item.quantity}</span>
                    <button onClick={() => updateQty(item.productId, item.variantId, item.quantity + 1)} aria-label="Increase" className="grid h-9 w-9 place-items-center text-muted-foreground hover:text-foreground">
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <span className="font-medium">{formatPrice(item.lineTotal)}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <Link href="/shop" className="mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground">
          <ArrowRight className="h-4 w-4 rotate-180" /> Continue shopping
        </Link>
      </div>

      {/* Summary */}
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-2xl border border-border bg-card p-6">
          <h2 className="font-display text-xl">Order Summary</h2>

          {/* Coupon */}
          <div className="mt-5">
            {coupon ? (
              <div className="flex items-center justify-between rounded-md border border-[hsl(var(--gold)/0.4)] bg-[hsl(var(--gold)/0.08)] px-3 py-2.5">
                <span className="flex items-center gap-2 text-sm">
                  <Check className="h-4 w-4 text-[hsl(var(--gold))]" />
                  <span className="font-medium">{coupon.code}</span>
                  <span className="text-muted-foreground">applied</span>
                </span>
                <button onClick={() => applyCoupon(null)} aria-label="Remove coupon" className="text-muted-foreground hover:text-foreground">
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} placeholder="Promo code" className="pl-9" />
                </div>
                <Button variant="outline" onClick={onApply}>Apply</Button>
              </div>
            )}
            <p className="mt-2 text-xs text-muted-foreground">Try <button onClick={() => setCode('WELCOME15')} className="text-[hsl(var(--gold))]">WELCOME15</button> or <button onClick={() => setCode('LUXE25')} className="text-[hsl(var(--gold))]">LUXE25</button></p>
          </div>

          <Separator className="my-5" />

          <dl className="space-y-3 text-sm">
            <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
            {discount > 0 && <div className="flex justify-between text-[hsl(var(--gold))]"><dt>Discount</dt><dd>−{formatPrice(discount)}</dd></div>}
            <div className="flex justify-between"><dt className="text-muted-foreground">Shipping</dt><dd>{freeShipping ? 'Complimentary' : 'Calculated at checkout'}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">Estimated tax</dt><dd>{formatPrice(tax)}</dd></div>
          </dl>

          <Separator className="my-5" />

          <div className="flex items-baseline justify-between">
            <span className="font-display text-lg">Total</span>
            <span className="font-display text-2xl">{formatPrice(total)}</span>
          </div>

          <Button asChild variant="gold" size="lg" className="mt-6 w-full">
            <Link href="/checkout">Secure Checkout <ArrowRight className="h-4 w-4" /></Link>
          </Button>
          <p className="mt-3 text-center text-xs text-muted-foreground">Complimentary samples & gift wrap with every order</p>
        </div>
      </div>
    </div>
  );
}
