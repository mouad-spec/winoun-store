import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { categories } from '@/lib/data/categories';
import { SmartImage } from '@/components/shared/smart-image';
import { SectionHeading } from '@/components/shared/section-heading';
import { Reveal } from '@/components/shared/reveal';

export function CategoryGrid() {
  // feature 5 categories in an editorial bento layout
  const feature = categories.filter((c) => c.slug !== 'new-arrivals');

  return (
    <section className="section container-luxe">
      <SectionHeading
        eyebrow="Explore"
        title="Shop by Category"
        description="From the perfumer’s organ to the colour atelier — discover the worlds within the Maison."
      />

      <div className="mt-12 grid auto-rows-[15rem] grid-cols-2 gap-4 md:grid-cols-4 md:auto-rows-[16rem]">
        {feature.map((cat, i) => (
          <Reveal
            key={cat.id}
            delay={i * 0.06}
            className={
              i === 0
                ? 'col-span-2 row-span-2'
                : i === 3
                  ? 'col-span-2'
                  : ''
            }
          >
            <Link
              href={`/category/${cat.slug}`}
              className="group relative block h-full w-full overflow-hidden rounded-lg bg-secondary"
            >
              <SmartImage
                src={cat.image}
                alt={cat.name}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                fallbackLabel={cat.name}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-noir/70 via-noir/10 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-end p-5">
                <p className="text-[0.65rem] uppercase tracking-luxe text-ivory/70">
                  {cat.tagline}
                </p>
                <div className="mt-1 flex items-center justify-between">
                  <h3 className="font-display text-xl text-ivory md:text-2xl">{cat.name}</h3>
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-ivory/15 text-ivory backdrop-blur transition-all group-hover:bg-[hsl(var(--gold))] group-hover:text-noir">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
