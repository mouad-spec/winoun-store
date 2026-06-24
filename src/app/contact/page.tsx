import type { Metadata } from 'next';
import { Mail, Phone, MapPin, Clock, Instagram, Youtube, Facebook } from 'lucide-react';
import { siteConfig } from '@/lib/site';
import { Breadcrumb } from '@/components/shared/breadcrumb';
import { ContactForm } from '@/components/shared/contact-form';

export const metadata: Metadata = {
  title: 'Contact Concierge',
  description:
    'Get in touch with the winoun concierge for product advice, fragrance profiling, order help and more. We reply within 24 hours.',
  alternates: { canonical: '/contact' },
};

const details = [
  { icon: Mail, label: 'Email', value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { icon: Phone, label: 'Phone', value: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/\s/g, '')}` },
  { icon: MapPin, label: 'Flagship Boutique', value: siteConfig.address },
  { icon: Clock, label: 'Opening Hours', value: siteConfig.hours },
];

export default function ContactPage() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(siteConfig.address)}&output=embed`;

  return (
    <div className="container-luxe py-10 md:py-14">
      <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />

      <header className="mt-6 max-w-2xl">
        <p className="eyebrow text-[hsl(var(--gold))]">Client Care</p>
        <h1 className="mt-3 font-display text-4xl font-light md:text-5xl">Contact the Concierge</h1>
        <p className="mt-4 text-muted-foreground">
          Whether you need shade advice, a fragrance recommendation or help with an order,
          our beauty experts are here for you — and reply within 24 hours.
        </p>
      </header>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        {/* Info */}
        <div>
          <div className="grid gap-5 sm:grid-cols-2">
            {details.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="rounded-xl border border-border bg-card p-6">
                <span className="grid h-11 w-11 place-items-center rounded-full border border-[hsl(var(--gold)/0.35)] text-[hsl(var(--gold))]">
                  <Icon className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <p className="mt-4 text-xs uppercase tracking-luxe text-muted-foreground">{label}</p>
                {href ? (
                  <a href={href} className="mt-1 block text-sm transition-colors hover:text-[hsl(var(--gold))]">{value}</a>
                ) : (
                  <p className="mt-1 text-sm">{value}</p>
                )}
              </div>
            ))}
          </div>

          {/* Social */}
          <div className="mt-6 rounded-xl border border-border bg-card p-6">
            <p className="text-xs uppercase tracking-luxe text-muted-foreground">Follow the Maison</p>
            <div className="mt-4 flex items-center gap-3">
              {[
                { icon: Instagram, href: siteConfig.social.instagram, label: 'Instagram' },
                { icon: Youtube, href: siteConfig.social.youtube, label: 'YouTube' },
                { icon: Facebook, href: siteConfig.social.facebook, label: 'Facebook' },
              ].map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="grid h-11 w-11 place-items-center rounded-full border border-border text-foreground/70 transition-all hover:border-[hsl(var(--gold))] hover:text-[hsl(var(--gold))]">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Map */}
          <div className="mt-6 overflow-hidden rounded-xl border border-border">
            <iframe
              title="winoun flagship boutique location"
              src={mapSrc}
              className="h-64 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Form */}
        <div className="rounded-2xl border border-border bg-card p-7 md:p-9">
          <h2 className="font-display text-2xl">Send us a message</h2>
          <p className="mt-1 text-sm text-muted-foreground">We typically respond within one business day.</p>
          <div className="mt-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
