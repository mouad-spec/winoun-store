import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Reveal } from './reveal';

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  href,
  hrefLabel = 'View all',
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'center' | 'left';
  href?: string;
  hrefLabel?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        align === 'center' ? 'items-center text-center' : 'items-start text-left',
        href && align === 'left' && 'md:flex-row md:items-end md:justify-between',
        className,
      )}
    >
      <Reveal className={cn(align === 'center' && 'mx-auto max-w-2xl')}>
        <div className={cn('flex flex-col gap-3', align === 'center' && 'items-center')}>
          {eyebrow && (
            <span className="eyebrow flex items-center gap-3">
              <span className="h-px w-6 bg-[hsl(var(--gold))]" />
              {eyebrow}
              {align === 'center' && <span className="h-px w-6 bg-[hsl(var(--gold))]" />}
            </span>
          )}
          <h2 className="text-balance font-display text-3xl font-light leading-[1.1] tracking-tight sm:text-4xl md:text-[2.75rem]">
            {title}
          </h2>
          {description && (
            <p className="max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
              {description}
            </p>
          )}
        </div>
      </Reveal>

      {href && (
        <Link
          href={href}
          className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-luxe text-foreground transition-colors hover:text-[hsl(var(--gold))]"
        >
          {hrefLabel}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}
