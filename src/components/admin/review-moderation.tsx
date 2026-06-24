'use client';

import * as React from 'react';
import { Check, X, Flag, ShieldCheck } from 'lucide-react';
import { toast } from 'sonner';
import type { Review } from '@/types';
import { allReviews } from '@/lib/data/reviews';
import { Stars } from '@/components/shared/stars';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatDate, cn } from '@/lib/utils';

const statusStyles: Record<Review['status'], string> = {
  published: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300',
  pending: 'bg-amber-100 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300',
  flagged: 'bg-rose-100 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300',
};

export function ReviewModeration() {
  const [reviews, setReviews] = React.useState<Review[]>(() =>
    allReviews.map((r, i) => ({ ...r, id: `${r.id}-${i}` })),
  );
  const [filter, setFilter] = React.useState<'all' | Review['status']>('all');

  const setStatus = (id: string, status: Review['status'], label: string) => {
    setReviews((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
    toast.success(label);
  };

  const filtered = filter === 'all' ? reviews : reviews.filter((r) => r.status === filter);
  const counts = {
    all: reviews.length,
    pending: reviews.filter((r) => r.status === 'pending').length,
    flagged: reviews.filter((r) => r.status === 'flagged').length,
    published: reviews.filter((r) => r.status === 'published').length,
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        {(['all', 'pending', 'flagged', 'published'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              'rounded-full border px-4 py-1.5 text-xs font-medium capitalize transition-colors',
              filter === f ? 'border-[hsl(var(--gold))] bg-accent' : 'border-border text-muted-foreground hover:text-foreground',
            )}
          >
            {f} ({counts[f]})
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((r) => (
          <div key={r.id} className="rounded-xl border border-border bg-card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-secondary text-xs font-medium uppercase">
                  {r.author.split(' ').map((n) => n[0]).join('')}
                </div>
                <div>
                  <p className="flex items-center gap-1.5 text-sm font-medium">
                    {r.author}
                    {r.verified && <ShieldCheck className="h-3.5 w-3.5 text-[hsl(var(--gold))]" />}
                  </p>
                  <p className="text-xs text-muted-foreground">{formatDate(r.date)}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Stars rating={r.rating} size={13} />
                <Badge className={cn('border-transparent capitalize', statusStyles[r.status])}>{r.status}</Badge>
              </div>
            </div>

            <h3 className="mt-3 font-display text-lg">{r.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{r.body}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {r.status !== 'published' && (
                <Button size="sm" variant="gold" onClick={() => setStatus(r.id, 'published', 'Review approved & published')}>
                  <Check className="h-4 w-4" /> Approve
                </Button>
              )}
              {r.status !== 'flagged' && (
                <Button size="sm" variant="outline" onClick={() => setStatus(r.id, 'flagged', 'Review flagged')}>
                  <Flag className="h-4 w-4" /> Flag
                </Button>
              )}
              <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive" onClick={() => { setReviews((p) => p.filter((x) => x.id !== r.id)); toast('Review removed'); }}>
                <X className="h-4 w-4" /> Remove
              </Button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && <p className="py-12 text-center text-sm text-muted-foreground">No reviews in this view.</p>}
      </div>
    </div>
  );
}
