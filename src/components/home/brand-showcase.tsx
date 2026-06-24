import Link from 'next/link';
import { featuredBrands } from '@/lib/data/brands';
import { SectionHeading } from '@/components/shared/section-heading';
import { Reveal } from '@/components/shared/reveal';

export function BrandShowcase() {
  return (
    <section className="section border-y border-border bg-secondary/30">
      <div className="container-luxe">
        <SectionHeading
          eyebrow="Featured Brands"
          title="The Houses We Carry"
          description="An authorised destination for the world’s most coveted beauty and fragrance houses — every product 100% authentic, guaranteed."
          href="/brands"
          hrefLabel="All brands"
        />

        <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-4">
          {featuredBrands.map((brand, i) => (
            <Reveal key={brand.id} delay={i * 0.05}>
              <Link
                href={`/brands/${brand.slug}`}
                className="group flex h-full min-h-[12rem] flex-col items-center justify-center gap-3 bg-background p-8 text-center transition-colors hover:bg-secondary/50"
              >
                <span
                  className="font-display text-2xl tracking-wider2 transition-colors group-hover:text-[hsl(var(--gold))]"
                  style={{ color: undefined }}
                >
                  {brand.logoText}
                </span>
                <span className="text-xs text-muted-foreground">{brand.origin}</span>
                <span className="mt-2 text-[0.7rem] uppercase tracking-luxe text-[hsl(var(--gold))] opacity-0 transition-opacity group-hover:opacity-100">
                  Discover →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
