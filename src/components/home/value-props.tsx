import { Truck, Sparkles, ShieldCheck, Gift } from 'lucide-react';

const props = [
  { icon: Truck, title: 'Complimentary Delivery', desc: 'On all orders over $100' },
  { icon: Sparkles, title: 'Three Free Samples', desc: 'With every single order' },
  { icon: Gift, title: 'Signature Gift Wrap', desc: 'Hand-wrapped, always free' },
  { icon: ShieldCheck, title: 'Authenticity Promise', desc: '100% genuine, guaranteed' },
];

export function ValueProps() {
  return (
    <section className="border-y border-border bg-background">
      <div className="container-luxe grid grid-cols-2 gap-x-6 gap-y-8 py-10 md:grid-cols-4">
        {props.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="flex items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[hsl(var(--gold)/0.35)] text-[hsl(var(--gold))]">
              <Icon className="h-5 w-5" strokeWidth={1.5} />
            </span>
            <div>
              <p className="text-sm font-medium">{title}</p>
              <p className="text-xs text-muted-foreground">{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
