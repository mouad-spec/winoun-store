import { Suspense } from 'react';
import type { Metadata } from 'next';
import { Breadcrumb } from '@/components/shared/breadcrumb';
import { ShopView } from '@/components/shop/shop-view';
import { Skeleton } from '@/components/ui/skeleton';

export const metadata: Metadata = {
  title: 'The Boutique — Shop All',
  description:
    'Explore the complete winoun collection — luxury fragrance, makeup, skincare and haircare. Filter by category, maison and price.',
  alternates: { canonical: '/shop' },
};

export default function ShopPage() {
  return (
    <div className="container-luxe py-10 md:py-14">
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'The Boutique' }]} />

      <header className="mt-6 max-w-2xl">
        <p className="eyebrow text-[hsl(var(--gold))]">The Boutique</p>
        <h1 className="mt-3 font-display text-4xl font-light md:text-5xl">Shop the Collection</h1>
        <p className="mt-4 text-muted-foreground">
          Every creation in the Maison, in one place. Use the filters to find your next obsession.
        </p>
      </header>

      <div className="mt-12">
        <Suspense fallback={<ShopSkeleton />}>
          <ShopView />
        </Suspense>
      </div>
    </div>
  );
}

function ShopSkeleton() {
  return (
    <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
      <div className="hidden flex-col gap-6 lg:flex">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-32 w-full" />
        ))}
      </div>
      <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3">
        {Array.from({ length: 9 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-3">
            <Skeleton className="aspect-[3/4] w-full" />
            <Skeleton className="h-3 w-1/3" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        ))}
      </div>
    </div>
  );
}
