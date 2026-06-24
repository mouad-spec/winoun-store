'use client';

import * as React from 'react';
import Image, { type ImageProps } from 'next/image';
import { cn, seededRandom } from '@/lib/utils';

type SmartImageProps = Omit<ImageProps, 'onError'> & {
  /** Short label used for the elegant fallback (e.g. brand or product name) */
  fallbackLabel?: string;
  wrapperClassName?: string;
};

/**
 * next/image with a graceful, on-brand fallback. Renders high-quality
 * photography; if a remote image fails OR stalls on a poor connection,
 * we swap in a deterministic champagne→gold gradient with a serif monogram
 * — so the layout always looks intentional instead of showing a broken
 * image or an endless spinner.
 */
export function SmartImage({
  fallbackLabel,
  wrapperClassName,
  className,
  alt,
  ...props
}: SmartImageProps) {
  const [errored, setErrored] = React.useState(false);
  const imgRef = React.useRef<HTMLImageElement>(null);

  React.useEffect(() => {
    const el = imgRef.current;
    if (!el) return;
    let timer: ReturnType<typeof setTimeout>;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          io.disconnect();
          timer = setTimeout(() => {
            if (!(el.complete && el.naturalWidth > 0)) setErrored(true);
          }, 9000);
        }
      },
      { rootMargin: '250px' },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(timer);
    };
  }, []);

  const seed = seededRandom(String(props.src) + (alt ?? ''));
  const hue = 28 + Math.floor(seed * 22);
  const monogram = (fallbackLabel ?? alt ?? 'L').trim().charAt(0).toUpperCase();

  if (errored) {
    return (
      <div
        className={cn(
          'relative flex h-full w-full items-center justify-center overflow-hidden',
          wrapperClassName,
          className,
        )}
        style={{
          background: `radial-gradient(120% 120% at 30% 20%, hsl(${hue} 45% 90%), hsl(${hue} 35% 80%) 45%, hsl(${hue} 40% 68%))`,
        }}
        aria-label={alt}
        role="img"
      >
        <span className="font-display text-4xl font-light tracking-luxe text-noir/40">
          {monogram}
        </span>
        <span className="absolute bottom-3 text-[0.6rem] uppercase tracking-luxe text-noir/40">
          winoun
        </span>
      </div>
    );
  }

  return (
    <Image
      ref={imgRef}
      alt={alt}
      className={cn(className)}
      onError={() => setErrored(true)}
      {...props}
    />
  );
}
