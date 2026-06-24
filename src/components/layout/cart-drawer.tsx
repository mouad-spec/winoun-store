'use client';

import * as React from 'react';
import Link from 'next/link';
import { Minus, Plus, ShoppingBag, Trash2, Truck } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { SmartImage } from '@/components/shared/smart-image';
import { useCart } from '@/store/cart';
import { useCartTotals } from '@/hooks/use-cart-totals';
import { formatPrice } from '@/lib/utils';
import { FREE_SHIPPING_THRESHOLD } from '@/lib/data/commerce';

export function CartDrawer() {
  const isOpen = useCart((s) => s.isOpen);
  const setOpen = useCart((s) => s.setOpen);
  const updateQty = useCart((s) => s.updateQty);
  const remove = useCart((s) => s.remove);
  const { hydrated, subtotal, freeShipping, freeShippingRemaining, itemCount } =
    useCartTotals();

  const progress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent side="right" className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b border-border px-6 py-5">
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4" />
            Your Bag {itemCount > 0 && <span className="text-muted-foreground">({itemCount})</span>}
          </SheetTitle>
        </SheetHeader>

        {/* Free shipping progress */}
        <div className="border-b border-border bg-secondary/40 px-6 py-4">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Truck className="h-3.5 w-3.5 text-[hsl(var(--gold))]" />
            {freeShipping ? (
              <span className="text-foreground">You’ve unlocked complimentary delivery ✦</span>
            ) : (
              <span>
                Add <strong className="text-foreground">{formatPrice(freeShippingRemaining)}</strong> for free delivery
              </span>
            )}
          </div>
          <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-gold-sheen transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {hydrated.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <div className="grid h-16 w-16 place-items-center rounded-full bg-secondary">
              <ShoppingBag className="h-6 w-6 text-muted-foreground" />
            </div>
            <div>
              <p className="font-display text-lg">Your bag is empty</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Discover our most coveted creations.
              </p>
            </div>
            <Button asChild variant="gold" onClick={() => setOpen(false)}>
              <Link href="/shop">Explore the Boutique</Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              <ul className="flex flex-col divide-y divide-border">
                {hydrated.map((item) => (
                  <li key={`${item.productId}-${item.variantId}`} className="flex gap-4 py-4">
                    <Link
                      href={`/product/${item.product.slug}`}
                      onClick={() => setOpen(false)}
                      className="relative h-24 w-20 shrink-0 overflow-hidden rounded-md bg-secondary"
                    >
                      <SmartImage
                        src={item.product.images[0].url}
                        alt={item.product.name}
                        fill
                        sizes="80px"
                        fallbackLabel={item.product.name}
                        className="object-cover"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col">
                      <div className="flex justify-between gap-2">
                        <div>
                          <p className="font-display text-sm leading-snug">{item.product.name}</p>
                          <p className="text-xs text-muted-foreground">{item.variant.name}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => remove(item.productId, item.variantId)}
                          aria-label="Remove item"
                          className="text-muted-foreground transition-colors hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="mt-auto flex items-center justify-between">
                        <div className="flex items-center rounded-md border border-border">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() => updateQty(item.productId, item.variantId, item.quantity - 1)}
                            className="grid h-8 w-8 place-items-center text-muted-foreground transition-colors hover:text-foreground"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-7 text-center text-sm tabular-nums">{item.quantity}</span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() => updateQty(item.productId, item.variantId, item.quantity + 1)}
                            className="grid h-8 w-8 place-items-center text-muted-foreground transition-colors hover:text-foreground"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="text-sm font-medium">{formatPrice(item.lineTotal)}</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-border px-6 py-5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">{formatPrice(subtotal)}</span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Shipping & taxes calculated at checkout.
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <Button asChild variant="gold" size="lg" onClick={() => setOpen(false)}>
                  <Link href="/checkout">Secure Checkout</Link>
                </Button>
                <Button asChild variant="outline" onClick={() => setOpen(false)}>
                  <Link href="/cart">View Bag</Link>
                </Button>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
