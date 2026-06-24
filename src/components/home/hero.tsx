'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, BadgeCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SmartImage } from '@/components/shared/smart-image';
import { unsplash, IMAGES } from '@/lib/images';

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ivory-fade">
      {/* decorative glows */}
      <div className="pointer-events-none absolute -left-40 top-0 h-[28rem] w-[28rem] rounded-full bg-[hsl(var(--gold)/0.18)] blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[24rem] w-[24rem] rounded-full bg-[hsl(38_40%_70%/0.25)] blur-3xl" />

      <div className="container-luxe relative grid min-h-[88vh] items-center gap-10 py-16 lg:grid-cols-2 lg:gap-8">
        {/* Copy */}
        <div className="relative z-10 order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="flex items-center gap-3"
          >
            <span className="flex items-center gap-1.5 rounded-full border border-[hsl(var(--gold)/0.4)] bg-background/50 px-3 py-1.5 text-[0.65rem] uppercase tracking-luxe text-foreground/80 backdrop-blur">
              <BadgeCheck className="h-3.5 w-3.5 text-[hsl(var(--gold))]" />
              200+ Luxury Houses · 100% Authentic
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.08, ease }}
            className="mt-6 text-balance font-display text-5xl font-light leading-[1.02] tracking-tight sm:text-6xl lg:text-[5rem]"
          >
            The World’s Most
            <span className="gold-text"> Coveted Beauty</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16, ease }}
            className="mt-6 max-w-md text-pretty text-base leading-relaxed text-muted-foreground"
          >
            Discover authentic luxury fragrance, makeup and skincare from Dior,
            Chanel, Tom Ford, La Mer and more — curated in one destination, with
            complimentary samples on every order.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.24, ease }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Button asChild variant="gold" size="lg">
              <Link href="/shop">
                Shop the Edit <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/brands">Explore Brands</Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-12 flex items-center gap-8"
          >
            {[
              { value: '200+', label: 'Luxury brands' },
              { value: '4.9★', label: '38,000 reviews' },
              { value: '100%', label: 'Authentic, always' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl font-medium">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Visual */}
        <div className="relative order-1 lg:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease }}
            className="relative mx-auto aspect-[4/5] w-full max-w-md"
          >
            <div className="absolute inset-0 rounded-[2rem] border border-[hsl(var(--gold)/0.35)]" />
            <div className="absolute inset-3 overflow-hidden rounded-[1.6rem] shadow-luxe-lg">
              <SmartImage
                src={unsplash(IMAGES.perfume[0], 900, 1125)}
                alt="Luxury fragrance at winoun"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 40vw"
                fallbackLabel="winoun"
                className="object-cover"
              />
            </div>

            {/* floating card */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-6 -left-6 w-52 rounded-xl glass-strong p-4 shadow-luxe"
            >
              <p className="text-[0.65rem] uppercase tracking-luxe text-muted-foreground">
                Bestseller · Chanel
              </p>
              <p className="mt-1 font-display text-lg leading-tight">Chanel N°5</p>
              <p className="mt-1 text-sm text-[hsl(var(--gold))]">Eau de Parfum · $146</p>
            </motion.div>

            {/* authenticity badge */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -right-4 top-10 flex items-center gap-2 rounded-full glass-strong px-4 py-2.5 shadow-luxe"
            >
              <BadgeCheck className="h-4 w-4 text-[hsl(var(--gold))]" />
              <span className="text-xs font-medium">100% Authentic</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
