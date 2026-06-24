'use client';

import * as React from 'react';
import { ZoomIn } from 'lucide-react';
import type { Product } from '@/types';
import { SmartImage } from '@/components/shared/smart-image';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export function ProductGallery({ product }: { product: Product }) {
  const images = product.images.length ? product.images : [{ url: '', alt: product.name }];
  const [active, setActive] = React.useState(0);
  const [zoom, setZoom] = React.useState(false);
  const [origin, setOrigin] = React.useState('50% 50%');

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setOrigin(`${x}% ${y}%`);
  };

  return (
    <div className="flex flex-col-reverse gap-4 md:flex-row">
      {/* Thumbnails */}
      <div className="flex gap-3 md:flex-col">
        {images.map((img, i) => (
          <button
            key={i}
            onMouseEnter={() => setActive(i)}
            onClick={() => setActive(i)}
            aria-label={`View ${i + 1}`}
            className={cn(
              'relative h-20 w-16 shrink-0 overflow-hidden rounded-md border-2 bg-secondary transition-all md:h-24 md:w-20',
              active === i ? 'border-[hsl(var(--gold))]' : 'border-transparent opacity-70 hover:opacity-100',
            )}
          >
            <SmartImage src={img.url} alt={img.alt} fill sizes="80px" fallbackLabel={product.name} className="object-cover" />
          </button>
        ))}
      </div>

      {/* Main stage */}
      <div className="relative flex-1">
        <div
          className="group relative aspect-square w-full cursor-zoom-in overflow-hidden rounded-xl bg-secondary"
          onMouseEnter={() => setZoom(true)}
          onMouseLeave={() => setZoom(false)}
          onMouseMove={onMove}
        >
          <div
            className="h-full w-full transition-transform duration-200 ease-out"
            style={{ transform: zoom ? 'scale(1.8)' : 'scale(1)', transformOrigin: origin }}
          >
            <SmartImage
              src={images[active].url}
              alt={images[active].alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              fallbackLabel={product.name}
              className="object-cover"
            />
          </div>

          <div className="pointer-events-none absolute right-4 top-4 flex flex-col gap-2">
            {product.badges.slice(0, 2).map((b) => (
              <Badge key={b} variant={b === 'Sale' ? 'sale' : b === 'New' ? 'new' : 'gold'}>
                {b}
              </Badge>
            ))}
          </div>

          <div className="pointer-events-none absolute bottom-4 right-4 flex items-center gap-1.5 rounded-full glass px-3 py-1.5 text-[0.65rem] uppercase tracking-luxe text-foreground/70 opacity-0 transition-opacity group-hover:opacity-100">
            <ZoomIn className="h-3.5 w-3.5" /> Hover to zoom
          </div>
        </div>
      </div>
    </div>
  );
}
