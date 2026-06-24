'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { Search, ArrowRight, TrendingUp } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog';
import { SmartImage } from '@/components/shared/smart-image';
import { searchProducts } from '@/lib/data';
import { formatPrice } from '@/lib/utils';

const trending = ['winoun Noire', 'Velvet Oud', 'Rose Serum', 'Lipstick', 'Gift Sets'];

export function SearchDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [query, setQuery] = React.useState('');
  const router = useRouter();
  const results = React.useMemo(() => searchProducts(query, 6), [query]);

  const go = (href: string) => {
    onOpenChange(false);
    setQuery('');
    router.push(href);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) go(`/shop?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="top-[12%] translate-y-0 gap-0 overflow-hidden p-0 sm:max-w-xl">
        <DialogTitle className="sr-only">Search products</DialogTitle>
        <form onSubmit={onSubmit} className="flex items-center gap-3 border-b border-border px-5">
          <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search fragrances, makeup, skincare…"
            className="h-14 w-full bg-transparent text-base outline-none placeholder:text-muted-foreground"
          />
        </form>

        <div className="max-h-[60vh] overflow-y-auto p-3">
          {query.trim() === '' ? (
            <div className="p-3">
              <p className="eyebrow mb-3 flex items-center gap-2">
                <TrendingUp className="h-3.5 w-3.5" /> Trending
              </p>
              <div className="flex flex-wrap gap-2">
                {trending.map((t) => (
                  <button
                    key={t}
                    onClick={() => setQuery(t)}
                    className="rounded-full border border-border px-3 py-1.5 text-xs transition-colors hover:border-[hsl(var(--gold))] hover:text-[hsl(var(--gold))]"
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <p className="p-6 text-center text-sm text-muted-foreground">
              No results for “{query}”. Try another search.
            </p>
          ) : (
            <ul className="flex flex-col">
              {results.map((p) => (
                <li key={p.id}>
                  <button
                    onClick={() => go(`/product/${p.slug}`)}
                    className="flex w-full items-center gap-4 rounded-md px-3 py-2.5 text-left transition-colors hover:bg-accent"
                  >
                    <div className="relative h-14 w-12 shrink-0 overflow-hidden rounded bg-secondary">
                      <SmartImage src={p.images[0].url} alt={p.name} fill sizes="48px" fallbackLabel={p.name} className="object-cover" />
                    </div>
                    <div className="flex-1">
                      <p className="font-display text-sm">{p.name}</p>
                      <p className="text-xs text-muted-foreground">{p.subtitle}</p>
                    </div>
                    <span className="text-sm font-medium">{formatPrice(p.price)}</span>
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => go(`/shop?q=${encodeURIComponent(query.trim())}`)}
                  className="mt-1 flex w-full items-center justify-center gap-2 rounded-md border-t border-border px-3 py-3 text-xs font-medium uppercase tracking-luxe text-[hsl(var(--gold))]"
                >
                  View all results <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </li>
            </ul>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
