import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { categories, getCategory, getProductsByCategory, products } from '@/lib/data';
import { Breadcrumb } from '@/components/shared/breadcrumb';
import { SmartImage } from '@/components/shared/smart-image';
import { ProductCard } from '@/components/product/product-card';
import { Button } from '@/components/ui/button';
import { JsonLd, breadcrumbSchema } from '@/components/seo/json-ld';

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return { title: 'Category not found' };
  return {
    title: category.name,
    description: category.description,
    alternates: { canonical: `/category/${category.slug}` },
    openGraph: { title: `${category.name} — winoun`, description: category.description, images: [category.image] },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const list =
    slug === 'new-arrivals'
      ? [...products].sort((a, b) => +new Date(b.releasedAt) - +new Date(a.releasedAt)).slice(0, 12)
      : getProductsByCategory(slug);

  return (
    <div>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', url: '/' },
          { name: category.name, url: `/category/${category.slug}` },
        ])}
      />

      {/* Hero */}
      <section className="relative h-[42vh] min-h-[20rem] w-full overflow-hidden">
        <SmartImage
          src={category.image}
          alt={category.name}
          fill
          priority
          sizes="100vw"
          fallbackLabel={category.name}
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-noir/80 via-noir/30 to-noir/20" />
        <div className="container-luxe relative flex h-full flex-col items-start justify-end pb-12">
          <p className="eyebrow text-ivory/80">{category.tagline}</p>
          <h1 className="mt-3 font-display text-5xl font-light text-ivory md:text-6xl">{category.name}</h1>
          <p className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-ivory/80 md:text-base">
            {category.description}
          </p>
        </div>
      </section>

      <div className="container-luxe py-10">
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: category.name }]} />

        <div className="mt-6 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">{list.length} products</p>
          <Button asChild variant="ghost" size="sm">
            <Link href={`/shop?category=${slug === 'new-arrivals' ? '' : slug}`}>
              Filter & sort all <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {list.length === 0 ? (
          <p className="py-24 text-center text-muted-foreground">No products in this category yet.</p>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
            {list.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
