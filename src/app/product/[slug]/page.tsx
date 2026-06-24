import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProduct, products, getBrand, relatedProducts } from '@/lib/data';
import { Breadcrumb } from '@/components/shared/breadcrumb';
import { ProductGallery } from '@/components/product/product-gallery';
import { ProductPurchase } from '@/components/product/product-purchase';
import { ProductTabs } from '@/components/product/product-tabs';
import { FrequentlyBought } from '@/components/product/frequently-bought';
import { ReviewsSection } from '@/components/product/reviews-section';
import { ProductCarousel } from '@/components/home/product-carousel';
import { SectionHeading } from '@/components/shared/section-heading';
import { JsonLd, productSchema, breadcrumbSchema } from '@/components/seo/json-ld';

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: 'Product not found' };
  const brand = getBrand(product.brandSlug);
  return {
    title: `${product.name} — ${brand?.name ?? ''}`.trim(),
    description: product.description.slice(0, 160),
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title: `${product.name} — ${brand?.name ?? 'winoun'}`,
      description: product.description.slice(0, 200),
      images: [product.images[0].url],
      type: 'website',
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const brand = getBrand(product.brandSlug);
  const related = relatedProducts(product, 8);

  return (
    <div className="container-luxe py-8 md:py-12">
      <JsonLd
        data={[
          productSchema(product),
          breadcrumbSchema([
            { name: 'Home', url: '/' },
            { name: 'Shop', url: '/shop' },
            { name: product.name, url: `/product/${product.slug}` },
          ]),
        ]}
      />

      <Breadcrumb
        items={[
          { label: 'Home', href: '/' },
          { label: 'Shop', href: '/shop' },
          { label: brand?.name ?? 'Brand', href: brand ? `/brands/${brand.slug}` : '/brands' },
          { label: product.name },
        ]}
      />

      {/* Gallery + purchase */}
      <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
        <ProductGallery product={product} />
        <ProductPurchase product={product} />
      </div>

      {/* Tabs */}
      <div className="mt-16 border-t border-border pt-12">
        <ProductTabs product={product} />
      </div>

      {/* Frequently bought together */}
      {related.length >= 2 && (
        <div className="mt-16">
          <FrequentlyBought product={product} suggestions={related} />
        </div>
      )}

      {/* Reviews */}
      <div className="mt-16 border-t border-border pt-12">
        <ReviewsSection product={product} />
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div className="mt-20 border-t border-border pt-12">
          <SectionHeading
            eyebrow="You may also love"
            title="Complete the Edit"
            align="left"
            href="/shop"
            hrefLabel="Shop all"
          />
          <div className="mt-10">
            <ProductCarousel products={related} />
          </div>
        </div>
      )}
    </div>
  );
}
