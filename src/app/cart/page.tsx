import type { Metadata } from 'next';
import { Breadcrumb } from '@/components/shared/breadcrumb';
import { CartView } from '@/components/cart/cart-view';

export const metadata: Metadata = {
  title: 'Shopping Bag',
  description: 'Review your winoun shopping bag.',
  robots: { index: false, follow: false },
};

export default function CartPage() {
  return (
    <div className="container-luxe py-10 md:py-14">
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Shopping Bag' }]} />
      <h1 className="mt-6 font-display text-4xl font-light md:text-5xl">Your Shopping Bag</h1>
      <div className="mt-10">
        <CartView />
      </div>
    </div>
  );
}
