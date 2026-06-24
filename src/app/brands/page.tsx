import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { brands, getProductsByBrand } from '@/lib/data';
import { Breadcrumb } from '@/components/shared/breadcrumb';
import { SmartImage } from '@/components/shared/smart-image';
import { Reveal } from '@/components/shared/reveal';

export const metadata: Metadata = {
  title: 'The Brands',
  description:
    'winoun is an authorised destination for the world’s most coveted beauty and fragrance houses — Dior, Chanel, Tom Ford, La Mer, Charlotte Tilbury and more.',
  alternates: { canonical: '/brands' },
};

export default function BrandsPage() {
  return (
    <div className="container-luxe py-10 md:py-14">
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Brands' }]} />

      <header className="mt-6 max-w-2xl">
        <p className="eyebrow text-[hsl(var(--gold))]">Featured Brands</p>
        <h1 className="mt-3 font-display text-4xl font-light md:text-5xl">The Houses We Carry</h1>
        <p className="mt-4 text-muted-foreground">
          An authorised retailer for the world’s finest beauty and fragrance maisons.
          Every product is 100% authentic, sourced directly from the houses we represent.
        </p>
      </header>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {brands.map((brand, i) => {
          const count = getProductsByBrand(brand.slug).length;
          return (
            <Reveal key={brand.id} delay={i * 0.05}>
              <Link
                href={`/brands/${brand.slug}`}
                className="group relative block h-72 overflow-hidden rounded-xl bg-secondary"
              >
                <SmartImage
                  src={brand.heroImage}
                  alt={brand.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  fallbackLabel={brand.name}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-noir/85 via-noir/30 to-transparent" />
                <div className="absolute inset-0 flex flex-col justify-end p-6">
                  <p className="font-display text-2xl tracking-wider2 text-ivory">{brand.logoText}</p>
                  <p className="mt-1 text-sm text-ivory/70">{brand.tagline}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-xs uppercase tracking-luxe text-ivory/60">{count} products</span>
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-ivory/15 text-ivory backdrop-blur transition-all group-hover:bg-[hsl(var(--gold))] group-hover:text-noir">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}
