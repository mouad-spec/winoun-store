import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckoutView } from '@/components/checkout/checkout-view';

export const metadata: Metadata = {
  title: 'Secure Checkout',
  description: 'Complete your winoun order securely.',
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <div className="container-luxe py-10 md:py-14">
      <div className="flex items-center justify-between">
        <Link href="/" className="font-display text-2xl tracking-wider2">winoun</Link>
        <Link href="/cart" className="text-xs uppercase tracking-luxe text-muted-foreground transition-colors hover:text-foreground">
          ← Back to bag
        </Link>
      </div>
      <h1 className="mt-8 font-display text-4xl font-light md:text-5xl">Checkout</h1>
      <div className="mt-10">
        <CheckoutView />
      </div>
    </div>
  );
}
