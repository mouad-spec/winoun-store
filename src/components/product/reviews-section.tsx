'use client';

import * as React from 'react';
import { ThumbsUp, BadgeCheck, Star, PenLine } from 'lucide-react';
import { toast } from 'sonner';
import type { Product, Review } from '@/types';
import { getReviews } from '@/lib/data/reviews';
import { Stars } from '@/components/shared/stars';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { formatDate, cn } from '@/lib/utils';

export function ReviewsSection({ product }: { product: Product }) {
  const [reviews, setReviews] = React.useState<Review[]>(() => getReviews(product.id));
  const [writing, setWriting] = React.useState(false);

  // rating distribution (synthesised from the aggregate)
  const dist = [5, 4, 3, 2, 1].map((star) => {
    const pct =
      star === Math.round(product.rating)
        ? 62
        : star === 5
          ? 70
          : star >= product.rating - 1
            ? 22
            : 4;
    return { star, pct: Math.min(100, pct) };
  });

  return (
    <section id="reviews" className="scroll-mt-28">
      <div className="grid gap-10 lg:grid-cols-[320px_1fr]">
        {/* Summary */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="font-display text-2xl">Reviews</h2>
          <div className="mt-5 flex items-end gap-4">
            <span className="font-display text-6xl font-light">{product.rating.toFixed(1)}</span>
            <div className="pb-1">
              <Stars rating={product.rating} size={18} />
              <p className="mt-1 text-sm text-muted-foreground">{product.reviewCount.toLocaleString()} reviews</p>
            </div>
          </div>

          <div className="mt-6 space-y-2">
            {dist.map(({ star, pct }) => (
              <div key={star} className="flex items-center gap-3 text-xs">
                <span className="flex w-6 items-center gap-0.5 text-muted-foreground">
                  {star}<Star className="h-3 w-3 fill-current" />
                </span>
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full bg-gold-sheen" style={{ width: `${pct}%` }} />
                </div>
                <span className="w-8 text-right text-muted-foreground">{pct}%</span>
              </div>
            ))}
          </div>

          <Button variant="outline" className="mt-6 w-full" onClick={() => setWriting((w) => !w)}>
            <PenLine className="h-4 w-4" /> Write a review
          </Button>
        </div>

        {/* List + form */}
        <div>
          {writing && (
            <ReviewForm
              onSubmit={(r) => {
                setReviews((prev) => [{ ...r, id: `new-${Date.now()}`, productId: product.id }, ...prev]);
                setWriting(false);
                toast.success('Thank you — your review has been submitted', {
                  description: 'It will appear once approved by our team.',
                });
              }}
              onCancel={() => setWriting(false)}
            />
          )}

          <ul className="divide-y divide-border">
            {reviews.map((r) => (
              <li key={r.id} className="py-6 first:pt-0">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-full bg-secondary text-xs font-medium uppercase">
                      {r.author.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <div>
                      <p className="flex items-center gap-1.5 text-sm font-medium">
                        {r.author}
                        {r.verified && <BadgeCheck className="h-3.5 w-3.5 text-[hsl(var(--gold))]" />}
                      </p>
                      <p className="text-xs text-muted-foreground">{formatDate(r.date)}</p>
                    </div>
                  </div>
                  <Stars rating={r.rating} size={13} />
                </div>
                <h3 className="mt-4 font-display text-lg">{r.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.body}</p>
                <button className="mt-3 inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground">
                  <ThumbsUp className="h-3.5 w-3.5" /> Helpful ({r.helpful})
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function ReviewForm({
  onSubmit,
  onCancel,
}: {
  onSubmit: (r: Omit<Review, 'id' | 'productId'>) => void;
  onCancel: () => void;
}) {
  const [rating, setRating] = React.useState(5);
  const [hover, setHover] = React.useState(0);
  const [title, setTitle] = React.useState('');
  const [body, setBody] = React.useState('');
  const [author, setAuthor] = React.useState('');

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!title || !body || !author) {
          toast.error('Please complete all fields.');
          return;
        }
        onSubmit({
          author,
          verified: false,
          rating,
          title,
          body,
          date: new Date().toISOString().slice(0, 10),
          helpful: 0,
          status: 'pending',
        });
      }}
      className="mb-8 rounded-xl border border-border bg-secondary/30 p-6"
    >
      <p className="font-display text-lg">Share your experience</p>
      <div className="mt-4 flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <button
            key={i}
            type="button"
            onMouseEnter={() => setHover(i + 1)}
            onMouseLeave={() => setHover(0)}
            onClick={() => setRating(i + 1)}
            aria-label={`${i + 1} stars`}
          >
            <Star
              className={cn(
                'h-6 w-6 transition-colors',
                (hover || rating) > i ? 'fill-[hsl(var(--gold))] text-[hsl(var(--gold))]' : 'text-muted-foreground/40',
              )}
            />
          </button>
        ))}
      </div>
      <div className="mt-4 grid gap-4">
        <div className="grid gap-1.5">
          <Label htmlFor="r-name">Name</Label>
          <Input id="r-name" value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Your name" />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="r-title">Title</Label>
          <Input id="r-title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Sum up your review" />
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor="r-body">Review</Label>
          <Textarea id="r-body" value={body} onChange={(e) => setBody(e.target.value)} placeholder="What did you love?" />
        </div>
      </div>
      <div className="mt-5 flex gap-3">
        <Button type="submit" variant="gold">Submit review</Button>
        <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
      </div>
    </form>
  );
}
