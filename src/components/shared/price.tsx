import { cn } from '@/lib/utils';
import { formatPrice } from '@/lib/utils';

export function Price({
  price,
  compareAt,
  className,
  size = 'md',
}: {
  price: number;
  compareAt?: number;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const sizes = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-2xl',
  };
  return (
    <span className={cn('inline-flex items-baseline gap-2', className)}>
      <span className={cn('font-medium tracking-tight', sizes[size])}>
        {formatPrice(price)}
      </span>
      {compareAt && compareAt > price && (
        <span className={cn('text-muted-foreground line-through', size === 'lg' ? 'text-base' : 'text-xs')}>
          {formatPrice(compareAt)}
        </span>
      )}
    </span>
  );
}
