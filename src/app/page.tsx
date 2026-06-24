import { bestSellers, newArrivals, getProductsByCategory } from '@/lib/data';
import { Hero } from '@/components/home/hero';
import { ValueProps } from '@/components/home/value-props';
import { CategoryGrid } from '@/components/home/category-grid';
import { ProductCarousel } from '@/components/home/product-carousel';
import { EditorialSplit } from '@/components/home/editorial-split';
import { FlashSale } from '@/components/home/flash-sale';
import { BrandShowcase } from '@/components/home/brand-showcase';
import { Testimonials } from '@/components/home/testimonials';
import { InstagramGallery } from '@/components/home/instagram-gallery';
import { SectionHeading } from '@/components/shared/section-heading';
import { JsonLd, organizationSchema, websiteSchema } from '@/components/seo/json-ld';

export default function HomePage() {
  const perfumes = getProductsByCategory('perfumes');
  const makeup = getProductsByCategory('makeup');

  return (
    <>
      <JsonLd data={[organizationSchema(), websiteSchema()]} />
      <Hero />
      <ValueProps />

      <BrandShowcase />
      <CategoryGrid />

      {/* Best sellers */}
      <section className="section border-y border-border bg-secondary/30">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Loved by thousands"
            title="Best Sellers"
            description="The cult icons our community returns to, again and again — across every house."
            href="/shop?sort=bestselling"
            hrefLabel="View all"
            align="left"
          />
          <div className="mt-10">
            <ProductCarousel products={bestSellers} />
          </div>
        </div>
      </section>

      {/* Luxury Perfumes */}
      <section className="section container-luxe">
        <SectionHeading
          eyebrow="Fragrance"
          title="Luxury Perfumes"
          description="From timeless icons to niche treasures — designer and exclusive scents, with complimentary samples on every order."
          href="/category/perfumes"
          hrefLabel="Shop fragrance"
          align="left"
        />
        <div className="mt-10">
          <ProductCarousel products={perfumes} />
        </div>
      </section>

      <EditorialSplit />

      {/* New arrivals */}
      <section className="section border-y border-border bg-secondary/30">
        <div className="container-luxe">
          <SectionHeading
            eyebrow="Just landed"
            title="New Arrivals"
            description="The latest launches from the brands you love — be the first to discover them."
            href="/category/new-arrivals"
            hrefLabel="Shop new in"
            align="left"
          />
          <div className="mt-10">
            <ProductCarousel products={newArrivals} />
          </div>
        </div>
      </section>

      {/* Makeup Collection */}
      <section className="section container-luxe">
        <SectionHeading
          eyebrow="Makeup"
          title="The Makeup Collection"
          description="Couture colour and complexion icons from Charlotte Tilbury, Dior, Armani and YSL — the makeup artists’ choice."
          href="/category/makeup"
          hrefLabel="Shop makeup"
          align="left"
        />
        <div className="mt-10">
          <ProductCarousel products={makeup} />
        </div>
      </section>

      <FlashSale />
      <Testimonials />
      <InstagramGallery />
    </>
  );
}
