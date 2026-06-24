'use client';

import * as React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useMounted } from '@/hooks/use-mounted';
import { cn } from '@/lib/utils';

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();
  const mounted = useMounted();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      aria-label="Toggle colour theme"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className={cn(
        'relative inline-flex h-10 w-10 items-center justify-center rounded-full text-foreground/80 transition-colors hover:bg-accent hover:text-foreground',
        className,
      )}
    >
      {mounted ? (
        <>
          <Sun
            className={cn(
              'h-[1.1rem] w-[1.1rem] transition-all duration-500',
              isDark ? 'rotate-90 scale-0' : 'rotate-0 scale-100',
            )}
          />
          <Moon
            className={cn(
              'absolute h-[1.1rem] w-[1.1rem] transition-all duration-500',
              isDark ? 'rotate-0 scale-100' : '-rotate-90 scale-0',
            )}
          />
        </>
      ) : (
        <span className="h-[1.1rem] w-[1.1rem]" />
      )}
    </button>
  );
}
