import type { Metadata } from 'next';
import { Breadcrumb } from '@/components/shared/breadcrumb';
import { WishlistView } from '@/components/wishlist/wishlist-view';

export const metadata: Metadata = {
  title: 'My Wishlist',
  description: 'Your saved winoun favourites.',
  robots: { index: false, follow: false },
};

export default function WishlistPage() {
  return (
    <div className="container-luxe py-10 md:py-14">
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Wishlist' }]} />
      <h1 className="mt-6 font-display text-4xl font-light md:text-5xl">My Wishlist</h1>
      <p className="mt-3 text-muted-foreground">Your saved favourites, ready whenever you are.</p>
      <div className="mt-10">
        <WishlistView />
      </div>
    </div>
  );
}
