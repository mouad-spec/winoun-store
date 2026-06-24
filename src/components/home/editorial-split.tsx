import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SmartImage } from '@/components/shared/smart-image';
import { Reveal } from '@/components/shared/reveal';
import { unsplash, IMAGES } from '@/lib/images';

export function EditorialSplit() {
  return (
    <section className="section container-luxe">
      <div className="grid items-center gap-10 overflow-hidden rounded-2xl border border-border bg-secondary/30 lg:grid-cols-2 lg:gap-0">
        <div className="relative aspect-square w-full lg:aspect-auto lg:h-full lg:min-h-[34rem]">
          <SmartImage
            src={unsplash(IMAGES.skincare[2], 1000, 1000)}
            alt="La Mer Crème de la Mer"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            fallbackLabel="La Mer"
            className="object-cover"
          />
        </div>
        <div className="p-8 lg:p-16">
          <Reveal>
            <p className="eyebrow text-[hsl(var(--gold))]">Icon Spotlight · La Mer</p>
            <h2 className="mt-4 font-display text-4xl font-light leading-tight md:text-5xl">
              Crème de la Mer
            </h2>
            <p className="mt-5 max-w-md text-pretty leading-relaxed text-muted-foreground">
              The legendary moisturiser, powered by the cell-renewing Miracle
              Broth™. A benchmark of transformative luxury skincare — now at
              winoun, 100% authentic and beautifully presented.
            </p>

            <ul className="mt-8 space-y-3">
              {['Authentic, sourced directly from the house', 'Complimentary luxury samples with every order', 'Signature gift wrapping available'].map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-[hsl(var(--gold))]" />
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-9 flex items-center gap-4">
              <Button asChild variant="gold" size="lg">
                <Link href="/product/la-mer-creme-de-la-mer">
                  Discover · $380 <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="ghost" size="lg">
                <Link href="/brands/la-mer">Shop La Mer</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
