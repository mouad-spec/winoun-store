'use client';

import { useMemo } from 'react';
import { useCart } from '@/store/cart';
import { products } from '@/lib/data/products';
import {
  findCoupon,
  FREE_SHIPPING_THRESHOLD,
  TAX_RATE,
} from '@/lib/data/commerce';
import type { HydratedCartItem } from '@/types';

export function useCartTotals(shippingPrice = 0) {
  const items = useCart((s) => s.items);
  const couponCode = useCart((s) => s.couponCode);

  return useMemo(() => {
    const hydrated: HydratedCartItem[] = items
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        const variant = product?.variants.find((v) => v.id === item.variantId);
        if (!product || !variant) return null;
        return {
          ...item,
          product,
          variant,
          lineTotal: variant.price * item.quantity,
        };
      })
      .filter(Boolean) as HydratedCartItem[];

    const subtotal = hydrated.reduce((sum, i) => sum + i.lineTotal, 0);

    const coupon = couponCode ? findCoupon(couponCode) : undefined;
    let discount = 0;
    let shippingWaived = false;

    if (coupon && (!coupon.minSpend || subtotal >= coupon.minSpend)) {
      if (coupon.type === 'percentage') discount = (subtotal * coupon.value) / 100;
      else if (coupon.type === 'fixed') discount = coupon.value;
      else if (coupon.type === 'shipping') shippingWaived = true;
    }

    const freeShipping = subtotal >= FREE_SHIPPING_THRESHOLD || shippingWaived;
    const shipping = freeShipping ? 0 : shippingPrice;
    const taxable = Math.max(subtotal - discount, 0);
    const tax = +(taxable * TAX_RATE).toFixed(2);
    const total = +(taxable + shipping + tax).toFixed(2);

    return {
      hydrated,
      subtotal,
      discount,
      shipping,
      tax,
      total,
      coupon,
      freeShipping,
      freeShippingRemaining: Math.max(FREE_SHIPPING_THRESHOLD - subtotal, 0),
      itemCount: hydrated.reduce((n, i) => n + i.quantity, 0),
    };
  }, [items, couponCode, shippingPrice]);
}
