'use client';

import * as React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export function NewsletterForm({ className }: { className?: string }) {
  const [email, setEmail] = React.useState('');
  const [status, setStatus] = React.useState<'idle' | 'loading' | 'done'>('idle');

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      toast.error('Please enter a valid email address.');
      return;
    }
    setStatus('loading');
    try {
      await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
    } catch {
      // demo: ignore network errors
    }
    setStatus('done');
    toast.success('Welcome to winoun', {
      description: 'Check your inbox for your 15% welcome offer.',
    });
    setEmail('');
    setTimeout(() => setStatus('idle'), 3000);
  };

  return (
    <form onSubmit={onSubmit} className={cn('w-full', className)}>
      <div className="flex items-center gap-2 border-b border-foreground/30 pb-2 transition-colors focus-within:border-[hsl(var(--gold))]">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          aria-label="Email address"
          className="h-9 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
        <button
          type="submit"
          disabled={status !== 'idle'}
          aria-label="Subscribe"
          className="flex h-9 shrink-0 items-center gap-2 text-xs font-medium uppercase tracking-luxe text-foreground transition-colors hover:text-[hsl(var(--gold))] disabled:opacity-60"
        >
          {status === 'done' ? (
            <>Joined <Check className="h-4 w-4" /></>
          ) : status === 'loading' ? (
            'Joining…'
          ) : (
            <>Subscribe <ArrowRight className="h-4 w-4" /></>
          )}
        </button>
      </div>
      <p className="mt-3 text-xs text-muted-foreground">
        By subscribing you agree to our Privacy Policy. Unsubscribe anytime.
      </p>
    </form>
  );
}
