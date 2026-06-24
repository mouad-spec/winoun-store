import type { Coupon, ShippingMethod } from '@/types';

export const coupons: Coupon[] = [
  {
    code: 'WELCOME15',
    description: '15% off your first order',
    type: 'percentage',
    value: 15,
    active: true,
    expiresAt: '2026-12-31',
    usageCount: 4821,
  },
  {
    code: 'LUXE25',
    description: '$25 off orders over $200',
    type: 'fixed',
    value: 25,
    minSpend: 200,
    active: true,
    expiresAt: '2026-12-31',
    usageCount: 1203,
  },
  {
    code: 'FREESHIP',
    description: 'Complimentary express shipping',
    type: 'shipping',
    value: 0,
    active: true,
    expiresAt: '2026-12-31',
    usageCount: 8740,
  },
  {
    code: 'MAISON10',
    description: '10% off — Maison Privée members',
    type: 'percentage',
    value: 10,
    active: true,
    expiresAt: '2026-12-31',
    usageCount: 642,
  },
];

export const shippingMethods: ShippingMethod[] = [
  {
    id: 'standard',
    name: 'Signature Delivery',
    description: 'Hand-wrapped in ivory & gold',
    price: 0,
    eta: '4–6 business days',
  },
  {
    id: 'express',
    name: 'Express Concierge',
    description: 'Priority dispatch & tracking',
    price: 12,
    eta: '2–3 business days',
  },
  {
    id: 'nextday',
    name: 'Next-Day Atelier',
    description: 'Order before 1pm',
    price: 25,
    eta: 'Next business day',
  },
];

export const FREE_SHIPPING_THRESHOLD = 100;
export const TAX_RATE = 0.08;

export function findCoupon(code: string) {
  return coupons.find(
    (c) => c.code.toLowerCase() === code.trim().toLowerCase() && c.active,
  );
}
