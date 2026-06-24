import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Stars({
  rating,
  size = 14,
  className,
  showValue = false,
}: {
  rating: number;
  size?: number;
  className?: string;
  showValue?: boolean;
}) {
  return (
    <span className={cn('inline-flex items-center gap-1', className)} aria-label={`${rating} out of 5 stars`}>
      <span className="inline-flex">
        {Array.from({ length: 5 }).map((_, i) => {
          const fill = Math.max(0, Math.min(1, rating - i));
          return (
            <span key={i} className="relative" style={{ width: size, height: size }}>
              <Star
                className="absolute inset-0 text-muted-foreground/30"
                style={{ width: size, height: size }}
                strokeWidth={1.5}
              />
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fill * 100}%` }}
              >
                <Star
                  className="text-[hsl(var(--gold))]"
                  style={{ width: size, height: size }}
                  fill="currentColor"
                  strokeWidth={1.5}
                />
              </span>
            </span>
          );
        })}
      </span>
      {showValue && (
        <span className="text-xs font-medium text-muted-foreground">
          {rating.toFixed(1)}
        </span>
      )}
    </span>
  );
}
