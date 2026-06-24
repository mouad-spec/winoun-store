'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { useAuth } from '@/store/auth';

type Mode = 'login' | 'register' | 'forgot';

const copy: Record<Mode, { title: string; subtitle: string; cta: string }> = {
  login: { title: 'Welcome back', subtitle: 'Sign in to your winoun account', cta: 'Sign In' },
  register: { title: 'Join winoun', subtitle: 'Create an account & enjoy 15% off your first order', cta: 'Create Account' },
  forgot: { title: 'Reset password', subtitle: 'We’ll email you a secure reset link', cta: 'Send Reset Link' },
};

export function AuthCard({ mode }: { mode: Mode }) {
  const router = useRouter();
  const login = useAuth((s) => s.login);
  const register = useAuth((s) => s.register);
  const [loading, setLoading] = React.useState(false);
  const c = copy[mode];

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (mode === 'forgot') {
        toast.success('Check your inbox', { description: 'A reset link is on its way.' });
        router.push('/account/login');
        return;
      }
      if (mode === 'register') {
        register(data.name, data.email);
        toast.success('Welcome to winoun', { description: 'Your 15% offer is in your inbox.' });
      } else {
        login(data.email);
        toast.success('Signed in');
      }
      router.push('/account');
    }, 900);
  };

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="rounded-2xl border border-border bg-card p-8 shadow-soft md:p-10">
        <div className="text-center">
          <Link href="/" className="font-display text-2xl tracking-wider2">winoun</Link>
          <h1 className="mt-6 font-display text-3xl font-light">{c.title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{c.subtitle}</p>
        </div>

        <form onSubmit={onSubmit} className="mt-8 space-y-4">
          {mode === 'register' && (
            <Field id="name" label="Full name" icon={<User className="h-4 w-4" />} placeholder="Isabelle Moreau" />
          )}
          <Field id="email" label="Email" type="email" icon={<Mail className="h-4 w-4" />} placeholder="you@email.com" />
          {mode !== 'forgot' && (
            <div>
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                {mode === 'login' && (
                  <Link href="/account/forgot-password" className="text-xs text-muted-foreground transition-colors hover:text-[hsl(var(--gold))]">
                    Forgot?
                  </Link>
                )}
              </div>
              <div className="relative mt-1.5">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"><Lock className="h-4 w-4" /></span>
                <Input id="password" name="password" type="password" required placeholder="••••••••" className="pl-9" />
              </div>
            </div>
          )}

          <Button type="submit" variant="gold" size="lg" className="w-full" disabled={loading}>
            {loading ? 'Please wait…' : <>{c.cta} <ArrowRight className="h-4 w-4" /></>}
          </Button>
        </form>

        {mode !== 'forgot' && (
          <>
            <div className="my-6 flex items-center gap-3">
              <Separator className="flex-1" />
              <span className="text-xs uppercase tracking-luxe text-muted-foreground">or</span>
              <Separator className="flex-1" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" type="button" onClick={() => toast('Social sign-in is a demo')}>Google</Button>
              <Button variant="outline" type="button" onClick={() => toast('Social sign-in is a demo')}>Apple</Button>
            </div>
          </>
        )}

        <p className="mt-8 text-center text-sm text-muted-foreground">
          {mode === 'login' ? (
            <>New to winoun? <Link href="/account/register" className="text-[hsl(var(--gold))] hover:underline">Create an account</Link></>
          ) : mode === 'register' ? (
            <>Already have an account? <Link href="/account/login" className="text-[hsl(var(--gold))] hover:underline">Sign in</Link></>
          ) : (
            <Link href="/account/login" className="text-[hsl(var(--gold))] hover:underline">Back to sign in</Link>
          )}
        </p>
      </div>
    </div>
  );
}

function Field({
  id,
  label,
  icon,
  ...props
}: React.ComponentProps<typeof Input> & { label: string; icon: React.ReactNode }) {
  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      <div className="relative mt-1.5">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">{icon}</span>
        <Input id={id} name={id} required className="pl-9" {...props} />
      </div>
    </div>
  );
}
