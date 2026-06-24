import type { Order, Customer, OrderStatus } from '@/types';
import { unsplash, IMAGES } from '@/lib/images';
import { products } from './products';

const img = (i: number) => products[i % products.length].images[0].url;

export const orders: Order[] = [
  {
    id: 'o1',
    number: '#LUM-10428',
    customer: 'Isabelle Moreau',
    email: 'isabelle.m@example.com',
    date: '2025-06-18',
    status: 'processing',
    total: 412,
    shippingMethod: 'Express Concierge',
    items: [
      { productName: 'winoun Noire', variantName: '100ml', quantity: 1, price: 287, image: img(0) },
      { productName: 'Couture Velvet Lipstick', variantName: 'Rouge winoun', quantity: 3, price: 42, image: img(7) },
    ],
  },
  {
    id: 'o2',
    number: '#LUM-10427',
    customer: 'Charlotte Dubois',
    email: 'charlotte.d@example.com',
    date: '2025-06-18',
    status: 'shipped',
    total: 208,
    shippingMethod: 'Signature Delivery',
    trackingNumber: 'LM4837261FR',
    items: [{ productName: 'Midnight Ritual Set', variantName: 'Set', quantity: 1, price: 208, image: img(25) }],
  },
  {
    id: 'o3',
    number: '#LUM-10426',
    customer: 'Amara Okafor',
    email: 'amara.o@example.com',
    date: '2025-06-17',
    status: 'delivered',
    total: 96,
    shippingMethod: 'Signature Delivery',
    trackingNumber: 'LM4837190FR',
    items: [{ productName: 'Rose Renewal Serum', variantName: '50ml', quantity: 1, price: 96, image: img(14) }],
  },
  {
    id: 'o4',
    number: '#LUM-10425',
    customer: 'Sofia Romano',
    email: 'sofia.r@example.com',
    date: '2025-06-17',
    status: 'pending',
    total: 320,
    shippingMethod: 'Next-Day Atelier',
    items: [{ productName: 'Velvet Oud Extrait', variantName: '50ml', quantity: 1, price: 320, image: img(1) }],
  },
  {
    id: 'o5',
    number: '#LUM-10424',
    customer: 'Priya Kapoor',
    email: 'priya.k@example.com',
    date: '2025-06-16',
    status: 'delivered',
    total: 150,
    shippingMethod: 'Express Concierge',
    trackingNumber: 'LM4836882FR',
    items: [{ productName: 'Golden Hour Vitamin C Elixir', variantName: '50ml', quantity: 1, price: 88, image: img(15) }],
  },
  {
    id: 'o6',
    number: '#LUM-10423',
    customer: 'Yara Haddad',
    email: 'yara.h@example.com',
    date: '2025-06-15',
    status: 'cancelled',
    total: 58,
    shippingMethod: 'Signature Delivery',
    items: [{ productName: 'Or Liquide Hair Oil', variantName: '50ml', quantity: 1, price: 58, image: img(20) }],
  },
  {
    id: 'o7',
    number: '#LUM-10422',
    customer: 'Élodie Vidal',
    email: 'elodie.v@example.com',
    date: '2025-06-14',
    status: 'delivered',
    total: 173,
    shippingMethod: 'Signature Delivery',
    trackingNumber: 'LM4836011FR',
    items: [{ productName: 'Fleur de Minuit', variantName: '50ml', quantity: 1, price: 172, image: img(4) }],
  },
  {
    id: 'o8',
    number: '#LUM-10421',
    customer: 'Naomi Adeyemi',
    email: 'naomi.a@example.com',
    date: '2025-06-13',
    status: 'refunded',
    total: 78,
    shippingMethod: 'Express Concierge',
    items: [{ productName: 'Atelier Eyeshadow Palette — Doré', variantName: 'Doré', quantity: 1, price: 78, image: img(9) }],
  },
];

export const customers: Customer[] = [
  { id: 'c1', name: 'Isabelle Moreau', email: 'isabelle.m@example.com', avatar: unsplash(IMAGES.editorial[1], 120, 120), joinedAt: '2022-03-14', orders: 23, lifetimeValue: 4820, tier: 'Maison Privée', status: 'vip' },
  { id: 'c2', name: 'Charlotte Dubois', email: 'charlotte.d@example.com', avatar: unsplash(IMAGES.editorial[3], 120, 120), joinedAt: '2023-07-02', orders: 11, lifetimeValue: 2140, tier: 'Connoisseur', status: 'active' },
  { id: 'c3', name: 'Amara Okafor', email: 'amara.o@example.com', avatar: unsplash(IMAGES.editorial[0], 120, 120), joinedAt: '2024-01-19', orders: 6, lifetimeValue: 912, tier: 'Connoisseur', status: 'active' },
  { id: 'c4', name: 'Sofia Romano', email: 'sofia.r@example.com', avatar: unsplash(IMAGES.editorial[4], 120, 120), joinedAt: '2021-11-08', orders: 31, lifetimeValue: 6730, tier: 'Maison Privée', status: 'vip' },
  { id: 'c5', name: 'Priya Kapoor', email: 'priya.k@example.com', avatar: unsplash(IMAGES.editorial[5], 120, 120), joinedAt: '2024-09-30', orders: 3, lifetimeValue: 384, tier: 'Insider', status: 'active' },
  { id: 'c6', name: 'Yara Haddad', email: 'yara.h@example.com', avatar: unsplash(IMAGES.editorial[2], 120, 120), joinedAt: '2023-02-25', orders: 8, lifetimeValue: 1560, tier: 'Connoisseur', status: 'dormant' },
];

// ── Analytics ────────────────────────────────────────────────
export const revenueByMonth = [
  { month: 'Jan', revenue: 184000, orders: 1240 },
  { month: 'Feb', revenue: 172000, orders: 1180 },
  { month: 'Mar', revenue: 219000, orders: 1460 },
  { month: 'Apr', revenue: 241000, orders: 1590 },
  { month: 'May', revenue: 268000, orders: 1720 },
  { month: 'Jun', revenue: 312000, orders: 1980 },
];

export const trafficSources = [
  { source: 'Organic Search', value: 38, color: 'hsl(38 55% 47%)' },
  { source: 'Direct', value: 24, color: 'hsl(26 14% 25%)' },
  { source: 'Social', value: 21, color: 'hsl(38 34% 70%)' },
  { source: 'Email', value: 11, color: 'hsl(28 8% 45%)' },
  { source: 'Referral', value: 6, color: 'hsl(38 24% 85%)' },
];

export const topProducts = [
  { name: 'winoun Noire', sold: 1284, revenue: 237540 },
  { name: 'Couture Velvet Lipstick', sold: 2041, revenue: 85722 },
  { name: 'Rose Renewal Serum', sold: 1450, revenue: 139200 },
  { name: 'Velvet Oud Extrait', sold: 642, revenue: 205440 },
  { name: 'Signature Discovery Coffret', sold: 1203, revenue: 114285 },
];

export const statusColors: Record<OrderStatus, string> = {
  pending: 'bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300',
  processing: 'bg-blue-100 text-blue-800 dark:bg-blue-500/15 dark:text-blue-300',
  shipped: 'bg-violet-100 text-violet-800 dark:bg-violet-500/15 dark:text-violet-300',
  delivered: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300',
  cancelled: 'bg-rose-100 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300',
  refunded: 'bg-stone-200 text-stone-700 dark:bg-stone-500/15 dark:text-stone-300',
};

export const kpis = {
  revenue: { label: 'Revenue', value: 312480, change: 16.4, prefix: '$' },
  orders: { label: 'Orders', value: 1980, change: 12.1 },
  aov: { label: 'Avg. Order Value', value: 158, change: 3.8, prefix: '$' },
  conversion: { label: 'Conversion Rate', value: 3.42, change: 0.6, suffix: '%' },
};
