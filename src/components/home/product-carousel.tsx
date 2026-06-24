'use client';

import * as React from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Product } from '@/types';
import { ProductCard } from '@/components/product/product-card';
import { cn } from '@/lib/utils';

export function ProductCarousel({ products }: { products: Product[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    loop: false,
    dragFree: true,
  });
  const [canPrev, setCanPrev] = React.useState(false);
  const [canNext, setCanNext] = React.useState(true);

  const onSelect = React.useCallback(() => {
    if (!emblaApi) return;
    setCanPrev(emblaApi.canScrollPrev());
    setCanNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  React.useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect).on('reInit', onSelect);
  }, [emblaApi, onSelect]);

  return (
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="-ml-4 flex md:-ml-6">
          {products.map((p, i) => (
            <div
              key={p.id}
              className="min-w-0 shrink-0 grow-0 basis-[78%] pl-4 sm:basis-[44%] md:basis-[32%] md:pl-6 lg:basis-[25%]"
            >
              <ProductCard product={p} index={i} />
            </div>
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-8 flex items-center justify-center gap-3">
        <button
          type="button"
          aria-label="Previous"
          onClick={() => emblaApi?.scrollPrev()}
          disabled={!canPrev}
          className={cn(
            'grid h-11 w-11 place-items-center rounded-full border border-border transition-all hover:border-[hsl(var(--gold))] hover:text-[hsl(var(--gold))] disabled:opacity-30 disabled:hover:border-border disabled:hover:text-foreground',
          )}
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Next"
          onClick={() => emblaApi?.scrollNext()}
          disabled={!canNext}
          className={cn(
            'grid h-11 w-11 place-items-center rounded-full border border-border transition-all hover:border-[hsl(var(--gold))] hover:text-[hsl(var(--gold))] disabled:opacity-30 disabled:hover:border-border disabled:hover:text-foreground',
          )}
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
