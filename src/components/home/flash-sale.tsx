'use client';

import * as React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useMounted } from '@/hooks/use-mounted';

function useCountdown(target: number) {
  const [now, setNow] = React.useState(() => Date.now());
  React.useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, target - now);
  return {
    hours: Math.floor(diff / 3.6e6),
    minutes: Math.floor((diff % 3.6e6) / 6e4),
    seconds: Math.floor((diff % 6e4) / 1000),
  };
}

export function FlashSale() {
  const mounted = useMounted();
  // a rolling 18-hour window so the timer is always live
  const target = React.useMemo(() => {
    const d = new Date();
    d.setHours(23, 59, 59, 0);
    return d.getTime();
  }, []);
  const { hours, minutes, seconds } = useCountdown(target);
  const pad = (n: number) => String(n).padStart(2, '0');

  const units = [
    { label: 'Hours', value: pad(hours) },
    { label: 'Minutes', value: pad(minutes) },
    { label: 'Seconds', value: pad(seconds) },
  ];

  return (
    <section className="section container-luxe">
      <div className="relative overflow-hidden rounded-2xl bg-noir px-6 py-14 text-ivory md:px-16 md:py-20">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[hsl(var(--gold)/0.25)] blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-[hsl(38_50%_50%/0.2)] blur-3xl" />

        <div className="relative grid items-center gap-10 md:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[hsl(var(--gold)/0.5)] px-3 py-1.5 text-[0.65rem] uppercase tracking-luxe text-[hsl(var(--gold))]">
              ✦ Special Offers · Limited Time
            </span>
            <h2 className="mt-5 font-display text-4xl font-light leading-tight md:text-5xl">
              Up to 25% off the icons
            </h2>
            <p className="mt-4 max-w-md text-pretty leading-relaxed text-ivory/70">
              For 24 hours only, enjoy an exceptional saving on a curated edit of
              best-selling beauty and fragrance. Use code{' '}
              <span className="font-medium text-[hsl(var(--gold))]">LUXE25</span> at checkout.
            </p>
            <Button asChild variant="gold" size="lg" className="mt-8">
              <Link href="/shop?sale=true">Shop Special Offers</Link>
            </Button>
          </div>

          <div className="flex items-center justify-center gap-4 md:justify-end">
            {units.map((u) => (
              <motion.div
                key={u.label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="grid h-24 w-24 place-content-center rounded-xl border border-ivory/15 bg-ivory/[0.04] text-center backdrop-blur md:h-28 md:w-28"
              >
                <span className="font-display text-4xl tabular-nums text-ivory md:text-5xl">
                  {mounted ? u.value : '00'}
                </span>
                <span className="mt-1 text-[0.6rem] uppercase tracking-luxe text-ivory/50">
                  {u.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
