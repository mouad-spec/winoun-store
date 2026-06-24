import Link from 'next/link';
import { Instagram, Youtube, Facebook } from 'lucide-react';
import { siteConfig, footerColumns } from '@/lib/site';
import { NewsletterForm } from '@/components/shared/newsletter-form';

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/30">
      {/* Newsletter */}
      <div className="border-b border-border">
        <div className="container-luxe grid gap-8 py-14 md:grid-cols-2 md:items-center md:py-16">
          <div>
            <p className="eyebrow text-[hsl(var(--gold))]">The winoun List</p>
            <h2 className="mt-3 max-w-md font-display text-3xl font-light leading-tight">
              Become an insider
            </h2>
            <p className="mt-3 max-w-md text-sm text-muted-foreground">
              Be the first to discover new launches, private events and receive
              <span className="text-foreground"> 15% off</span> your first order.
            </p>
          </div>
          <div className="md:justify-self-end md:w-full md:max-w-md">
            <NewsletterForm />
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="container-luxe grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <Link href="/" className="font-display text-2xl tracking-wider2">
            winoun
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            {siteConfig.tagline}. A maison of rare fragrance, couture makeup and
            high-performance skincare, crafted in Paris since 1947.
          </p>
          <div className="mt-6 flex items-center gap-3">
            {[
              { icon: Instagram, href: siteConfig.social.instagram, label: 'Instagram' },
              { icon: Youtube, href: siteConfig.social.youtube, label: 'YouTube' },
              { icon: Facebook, href: siteConfig.social.facebook, label: 'Facebook' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full border border-border text-foreground/70 transition-all hover:border-[hsl(var(--gold))] hover:text-[hsl(var(--gold))]"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 md:col-span-8 md:grid-cols-3">
          {footerColumns.map((col) => (
            <div key={col.title}>
              <p className="eyebrow mb-4">{col.title}</p>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-border">
        <div className="container-luxe flex flex-col items-center justify-between gap-4 py-6 text-xs text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} {siteConfig.fullName}. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/about" className="transition-colors hover:text-foreground">Privacy</Link>
            <Link href="/about" className="transition-colors hover:text-foreground">Terms</Link>
            <Link href="/about" className="transition-colors hover:text-foreground">Accessibility</Link>
            <span className="hidden items-center gap-2 md:flex">
              <span className="h-3 w-px bg-border" />
              VISA · MASTERCARD · AMEX · PAYPAL
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
