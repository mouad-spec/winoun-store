'use client';

import * as React from 'react';
import Link from 'next/link';
import { Lock, CheckCircle2, CreditCard, Truck, ShoppingBag } from 'lucide-react';
import { toast } from 'sonner';
import { SmartImage } from '@/components/shared/smart-image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { useCart } from '@/store/cart';
import { useCartTotals } from '@/hooks/use-cart-totals';
import { useMounted } from '@/hooks/use-mounted';
import { shippingMethods } from '@/lib/data/commerce';
import { formatPrice, cn } from '@/lib/utils';

export function CheckoutView() {
  const mounted = useMounted();
  const clear = useCart((s) => s.clear);
  const [shippingId, setShippingId] = React.useState('standard');
  const [placed, setPlaced] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);

  const method = shippingMethods.find((m) => m.id === shippingId)!;
  const { hydrated, subtotal, discount, shipping, tax, total, freeShipping } = useCartTotals(method.price);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      const orderNo = `LUM-${Math.floor(10000 + Math.random() * 89999)}`;
      setPlaced(orderNo);
      clear();
      setSubmitting(false);
      toast.success('Order confirmed', { description: `Order ${orderNo}` });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1400);
  };

  if (!mounted) return <div className="h-96" />;

  if (placed) {
    return (
      <div className="mx-auto max-w-xl py-16 text-center">
        <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[hsl(var(--gold)/0.12)]">
          <CheckCircle2 className="h-10 w-10 text-[hsl(var(--gold))]" />
        </div>
        <h1 className="mt-6 font-display text-4xl font-light">Thank you</h1>
        <p className="mt-3 text-muted-foreground">
          Your order <span className="font-medium text-foreground">{placed}</span> has been confirmed.
          A confirmation email is on its way, with three complimentary samples in your parcel.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button asChild variant="gold" size="lg"><Link href="/account/orders">Track Your Order</Link></Button>
          <Button asChild variant="outline" size="lg"><Link href="/shop">Continue Shopping</Link></Button>
        </div>
      </div>
    );
  }

  if (hydrated.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-5 py-24 text-center">
        <div className="grid h-20 w-20 place-items-center rounded-full bg-secondary"><ShoppingBag className="h-8 w-8 text-muted-foreground" /></div>
        <h2 className="font-display text-2xl">Your bag is empty</h2>
        <Button asChild variant="gold"><Link href="/shop">Start Shopping</Link></Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-10 lg:grid-cols-[1fr_400px]">
      {/* Forms */}
      <div className="space-y-10">
        <Section step={1} title="Contact">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="email" label="Email" type="email" placeholder="you@email.com" className="sm:col-span-2" />
            <Field id="phone" label="Phone" type="tel" placeholder="+1 (212) 555-0184" className="sm:col-span-2" />
          </div>
        </Section>

        <Section step={2} title="Shipping Address">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="first" label="First name" placeholder="Isabelle" />
            <Field id="last" label="Last name" placeholder="Moreau" />
            <Field id="address" label="Address" placeholder="760 Madison Avenue" className="sm:col-span-2" />
            <Field id="city" label="City" placeholder="New York" />
            <Field id="zip" label="Postal code" placeholder="10065" />
            <Field id="country" label="Country" placeholder="United States" defaultValue="United States" className="sm:col-span-2" />
          </div>
        </Section>

        <Section step={3} title="Delivery Method">
          <div className="space-y-3">
            {shippingMethods.map((m) => {
              const isFree = m.id === 'standard' && freeShipping;
              return (
                <label key={m.id} className={cn('flex cursor-pointer items-center justify-between rounded-lg border p-4 transition-all', shippingId === m.id ? 'border-[hsl(var(--gold))] bg-accent/50' : 'border-border hover:border-foreground/30')}>
                  <div className="flex items-center gap-3">
                    <span className={cn('grid h-4 w-4 place-items-center rounded-full border', shippingId === m.id ? 'border-[hsl(var(--gold))]' : 'border-muted-foreground')}>
                      {shippingId === m.id && <span className="h-2 w-2 rounded-full bg-gold-sheen" />}
                    </span>
                    <input type="radio" name="shipping" value={m.id} checked={shippingId === m.id} onChange={() => setShippingId(m.id)} className="sr-only" />
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-secondary text-[hsl(var(--gold))]"><Truck className="h-4 w-4" /></span>
                    <div>
                      <p className="text-sm font-medium">{m.name}</p>
                      <p className="text-xs text-muted-foreground">{m.description} · {m.eta}</p>
                    </div>
                  </div>
                  <span className="text-sm font-medium">{m.price === 0 || isFree ? 'Free' : formatPrice(m.price)}</span>
                </label>
              );
            })}
          </div>
        </Section>

        <Section step={4} title="Payment">
          <div className="rounded-lg border border-border bg-secondary/30 p-4">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Lock className="h-3.5 w-3.5 text-[hsl(var(--gold))]" /> Encrypted & secure. This is a demo — no real payment is taken.
            </div>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field id="card" label="Card number" placeholder="4242 4242 4242 4242" className="sm:col-span-2" icon={<CreditCard className="h-4 w-4" />} />
            <Field id="exp" label="Expiry" placeholder="12 / 28" />
            <Field id="cvc" label="CVC" placeholder="123" />
            <Field id="cardname" label="Name on card" placeholder="Isabelle Moreau" className="sm:col-span-2" />
          </div>
        </Section>
      </div>

      {/* Summary */}
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-2xl border border-border bg-card p-6">
          <h2 className="font-display text-xl">Your Order</h2>
          <ul className="mt-5 max-h-72 space-y-4 overflow-y-auto pr-1">
            {hydrated.map((item) => (
              <li key={`${item.productId}-${item.variantId}`} className="flex gap-3">
                <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-md bg-secondary">
                  <SmartImage src={item.product.images[0].url} alt={item.product.name} fill sizes="56px" fallbackLabel={item.product.name} className="object-cover" />
                  <span className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-foreground text-[0.6rem] font-medium text-background">{item.quantity}</span>
                </div>
                <div className="flex flex-1 items-center justify-between gap-2">
                  <div>
                    <p className="line-clamp-1 text-sm font-medium">{item.product.name}</p>
                    <p className="text-xs text-muted-foreground">{item.variant.name}</p>
                  </div>
                  <span className="text-sm">{formatPrice(item.lineTotal)}</span>
                </div>
              </li>
            ))}
          </ul>

          <Separator className="my-5" />
          <dl className="space-y-2.5 text-sm">
            <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
            {discount > 0 && <div className="flex justify-between text-[hsl(var(--gold))]"><dt>Discount</dt><dd>−{formatPrice(discount)}</dd></div>}
            <div className="flex justify-between"><dt className="text-muted-foreground">Shipping</dt><dd>{shipping === 0 ? 'Free' : formatPrice(shipping)}</dd></div>
            <div className="flex justify-between"><dt className="text-muted-foreground">Tax</dt><dd>{formatPrice(tax)}</dd></div>
          </dl>
          <Separator className="my-5" />
          <div className="flex items-baseline justify-between">
            <span className="font-display text-lg">Total</span>
            <span className="font-display text-2xl">{formatPrice(total)}</span>
          </div>

          <Button type="submit" variant="gold" size="lg" className="mt-6 w-full" disabled={submitting}>
            {submitting ? 'Processing…' : <>Place Order · {formatPrice(total)}</>}
          </Button>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
            <Lock className="h-3 w-3" /> Secure SSL checkout
          </p>
        </div>
      </div>
    </form>
  );
}

function Section({ step, title, children }: { step: number; title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-5 flex items-center gap-3 font-display text-xl">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-foreground text-xs font-medium text-background">{step}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Field({
  id,
  label,
  className,
  icon,
  ...props
}: React.ComponentProps<typeof Input> & { label: string; icon?: React.ReactNode }) {
  return (
    <div className={cn('grid gap-1.5', className)}>
      <Label htmlFor={id}>{label}</Label>
      <div className="relative">
        {icon && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">{icon}</span>}
        <Input id={id} name={id} required className={cn(icon && 'pl-9')} {...props} />
      </div>
    </div>
  );
}
