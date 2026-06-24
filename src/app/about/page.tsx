import type { Metadata } from 'next';
import Link from 'next/link';
import { BadgeCheck, Globe2, Gem, HeartHandshake, Leaf, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SmartImage } from '@/components/shared/smart-image';
import { Reveal } from '@/components/shared/reveal';
import { SectionHeading } from '@/components/shared/section-heading';
import { Breadcrumb } from '@/components/shared/breadcrumb';
import { unsplash, IMAGES } from '@/lib/images';

export const metadata: Metadata = {
  title: 'Our Story',
  description:
    'winoun is the destination for authentic luxury beauty and fragrance — a curated home for the world’s finest houses, built on authenticity, expertise and exceptional service.',
  alternates: { canonical: '/about' },
};

const values = [
  { icon: BadgeCheck, title: '100% Authentic', desc: 'Every product is sourced directly from authorised partners and the houses themselves — guaranteed genuine, always.' },
  { icon: Gem, title: 'Curated with Expertise', desc: 'Our beauty editors hand-select only the finest products across fragrance, makeup, skincare and hair.' },
  { icon: HeartHandshake, title: 'Concierge Service', desc: 'Personal advice, shade matching and fragrance profiling from real beauty experts, whenever you need it.' },
  { icon: Leaf, title: 'Conscious Luxury', desc: 'Recyclable packaging, carbon-neutral delivery and a growing edit of clean and refillable beauty.' },
];

const stats = [
  { value: '200+', label: 'Luxury brands' },
  { value: '15k+', label: 'Products curated' },
  { value: '2M+', label: 'Happy clients' },
  { value: '4.9★', label: 'Average rating' },
];

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-[52vh] min-h-[24rem] w-full overflow-hidden">
        <SmartImage src={unsplash(IMAGES.editorial[2], 1600)} alt="winoun" fill priority sizes="100vw" fallbackLabel="winoun" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-noir/80 via-noir/40 to-noir/30" />
        <div className="container-luxe relative flex h-full flex-col items-center justify-center text-center">
          <p className="eyebrow text-ivory/70">Our Story</p>
          <h1 className="mt-4 max-w-3xl text-balance font-display text-4xl font-light text-ivory md:text-6xl">
            The destination for the world’s most coveted beauty
          </h1>
        </div>
      </section>

      <div className="container-luxe py-6">
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'About' }]} />
      </div>

      {/* Intro */}
      <section className="container-luxe pb-8">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2 md:items-center">
          <Reveal>
            <p className="eyebrow text-[hsl(var(--gold))]">Founded 2018 · New York</p>
            <h2 className="mt-4 font-display text-3xl font-light leading-tight md:text-4xl">
              A new kind of luxury beauty house
            </h2>
            <div className="mt-5 space-y-4 text-pretty leading-relaxed text-muted-foreground">
              <p>
                winoun was born from a simple belief: that discovering and buying luxury
                beauty online should feel as special as stepping into the world’s finest
                boutiques. We are not a brand that makes products — we are a curator and
                trusted destination for the houses that do it best.
              </p>
              <p>
                From the legendary flacons of Chanel and Dior to the transformative rituals
                of La Mer and the artistry of Charlotte Tilbury, we bring the icons of beauty
                together in one beautifully considered place — every product authentic, every
                detail elevated.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-luxe">
              <SmartImage src={unsplash(IMAGES.makeup[3], 900, 1125)} alt="Luxury beauty curation" fill sizes="(max-width:768px) 100vw, 40vw" fallbackLabel="winoun" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-secondary/30">
        <div className="container-luxe grid grid-cols-2 gap-8 py-12 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-4xl font-light md:text-5xl">{s.value}</p>
              <p className="mt-2 text-xs uppercase tracking-luxe text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="section container-luxe">
        <SectionHeading eyebrow="What we stand for" title="The winoun Promise" description="Four commitments that shape every order, every interaction and every product we carry." />
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {values.map(({ icon: Icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 0.06}>
              <div className="flex h-full gap-5 rounded-xl border border-border bg-card p-7">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-[hsl(var(--gold)/0.35)] text-[hsl(var(--gold))]">
                  <Icon className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <div>
                  <h3 className="font-display text-xl">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Authenticity band */}
      <section className="border-y border-border bg-noir text-ivory">
        <div className="container-luxe grid gap-8 py-16 md:grid-cols-3 md:items-center">
          <div className="md:col-span-2">
            <p className="eyebrow text-[hsl(var(--gold))]">The Authenticity Promise</p>
            <h2 className="mt-4 font-display text-3xl font-light md:text-4xl">
              Guaranteed genuine. Every product, every time.
            </h2>
            <p className="mt-4 max-w-xl text-ivory/70">
              We work exclusively with authorised partners and the houses themselves. If a
              product ever falls short of authentic, we’ll refund you in full — no questions asked.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 md:justify-end">
            {[Globe2, Truck, BadgeCheck].map((Icon, i) => (
              <span key={i} className="grid h-16 w-16 place-items-center rounded-full border border-ivory/15 text-[hsl(var(--gold))]">
                <Icon className="h-6 w-6" strokeWidth={1.5} />
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section container-luxe text-center">
        <Reveal>
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-light md:text-4xl">
            Discover beauty worth falling in love with
          </h2>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button asChild variant="gold" size="lg"><Link href="/shop">Shop the Collection</Link></Button>
            <Button asChild variant="outline" size="lg"><Link href="/brands">Explore Brands</Link></Button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
