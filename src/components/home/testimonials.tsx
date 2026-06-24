'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote } from 'lucide-react';
import { testimonials } from '@/lib/data/testimonials';
import { SmartImage } from '@/components/shared/smart-image';

export function Testimonials() {
  const [active, setActive] = React.useState(0);

  React.useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % testimonials.length), 6000);
    return () => clearInterval(id);
  }, []);

  const t = testimonials[active];

  return (
    <section className="section container-luxe">
      <div className="mx-auto max-w-3xl text-center">
        <Quote className="mx-auto h-10 w-10 text-[hsl(var(--gold)/0.5)]" />

        <div className="relative mt-8 min-h-[12rem]">
          <AnimatePresence mode="wait">
            <motion.figure
              key={t.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <blockquote className="text-balance font-display text-2xl font-light leading-snug md:text-[1.9rem]">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-8 flex items-center justify-center gap-4">
                <div className="relative h-12 w-12 overflow-hidden rounded-full">
                  <SmartImage src={t.avatar} alt={t.author} fill sizes="48px" fallbackLabel={t.author} className="object-cover" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium">{t.author}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2">
          {testimonials.map((item, i) => (
            <button
              key={item.id}
              aria-label={`Show testimonial ${i + 1}`}
              onClick={() => setActive(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === active ? 'w-8 bg-[hsl(var(--gold))]' : 'w-2 bg-border'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
