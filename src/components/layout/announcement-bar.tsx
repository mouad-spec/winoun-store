'use client';

import * as React from 'react';
import { X } from 'lucide-react';

const messages = [
  'Complimentary signature delivery on orders over $100',
  'Receive three samples with every order',
  'Members earn double points this week — join Maison Privée',
  'Hand-wrapped gifting in ivory & gold, always',
];

export function AnnouncementBar() {
  const [hidden, setHidden] = React.useState(false);
  if (hidden) return null;

  return (
    <div className="relative bg-noir text-ivory">
      <div className="container-luxe flex h-9 items-center justify-center overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap [animation-duration:36s]">
          {[...messages, ...messages].map((m, i) => (
            <span
              key={i}
              className="mx-8 inline-flex items-center text-[0.7rem] uppercase tracking-luxe text-ivory/90"
            >
              <span className="mr-8 text-[hsl(var(--gold))]">✦</span>
              {m}
            </span>
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setHidden(true)}
        aria-label="Dismiss announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 text-ivory/60 transition-colors hover:text-ivory"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
