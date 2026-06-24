import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { MapPin, Calendar } from 'lucide-react';
import { brands, getBrand, getProductsByBrand } from '@/lib/data';
import { Breadcrumb } from '@/components/shared/breadcrumb';
import { SmartImage } from '@/components/shared/smart-image';
import { ProductCard } from '@/components/product/product-card';
import { Reveal } from '@/components/shared/reveal';
import { JsonLd, breadcrumbSchema } from '@/components/seo/json-ld';

export function generateStaticParams() {
  return brands.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const brand = getBrand(slug);
  if (!brand) return { title: 'Brand not found' };
  return {
    title: brand.name,
    description: `Shop ${brand.name} at winoun — ${brand.tagline}. 100% authentic, with complimentary samples on every order.`,
    alternates: { canonical: `/brands/${brand.slug}` },
    openGraph: { title: `${brand.name} — winoun`, description: brand.tagline, images: [brand.heroImage] },
  };
}

export default async function BrandPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const brand = getBrand(slug);
  if (!brand) notFound();

  const list = getProductsByBrand(brand.slug);

  return (
    <div>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: 'Brands', url: '/brands' },
          { name: brand.name, url: `/brands/${brand.slug}` },
        ])}
      />

      {/* Hero */}
      <section className="relative h-[48vh] min-h-[22rem] w-full overflow-hidden">
        <SmartImage src={brand.heroImage} alt={brand.name} fill priority sizes="100vw" fallbackLabel={brand.name} className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-noir/85 via-noir/40 to-noir/20" />
        <div className="container-luxe relative flex h-full flex-col items-center justify-center text-center">
          <p className="eyebrow text-ivory/70">Authorised Retailer</p>
          <h1 className="mt-4 font-display text-5xl tracking-wider2 text-ivory md:text-7xl">{brand.logoText}</h1>
          <p className="mt-4 max-w-xl text-pretty text-ivory/80">{brand.tagline}</p>
          <div className="mt-6 flex items-center gap-6 text-xs uppercase tracking-luxe text-ivory/70">
            <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> Est. {brand.founded}</span>
            <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {brand.origin}</span>
          </div>
        </div>
      </section>

      <div className="container-luxe py-10">
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Brands', href: '/brands' }, { label: brand.name }]} />

        {/* Story */}
        <div className="mx-auto mt-10 max-w-3xl text-center">
          <Reveal>
            <p className="eyebrow text-[hsl(var(--gold))]">The House</p>
            <div className="mt-5 space-y-4">
              {brand.story.map((para, i) => (
                <p key={i} className="text-pretty leading-relaxed text-muted-foreground">{para}</p>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Products */}
        <div className="mt-16">
          <h2 className="font-display text-3xl font-light">Shop {brand.name}</h2>
          <p className="mt-2 text-sm text-muted-foreground">{list.length} products · 100% authentic</p>
          <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
            {list.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
