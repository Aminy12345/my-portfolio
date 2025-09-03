'use client';

import * as React from 'react';
import { Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from 'next-themes';
import { cn } from '@/lib/utils';

type Props = {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'icon';
};

export function ThemeToggle({ className, size = 'icon' }: Props) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => setMounted(true), []);
  if (!mounted) {
    // Hindari mismatch saat SSR
    return (
      <Button
        size={size}
        variant='secondary'
        className={cn('rounded-full', className)}
        aria-label='Toggle theme'
        disabled
      >
        <Sun className='h-5 w-5' />
      </Button>
    );
  }

  const isDark = (theme ?? resolvedTheme) === 'dark';

  return (
    <Button
      size={size}
      variant='secondary'
      className={cn(
        'rounded-full bg-[rgb(var(--gray-400))/0.25] hover:bg-[rgb(var(--gray-400))/0.4]',
        'relative overflow-hidden',
        className
      )}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
    >
      {/* Matahari (Light) */}
      <Sun
        className={cn(
          'h-5 w-5 transition-all duration-300',
          isDark
            ? 'rotate-90 scale-0 opacity-0'
            : 'rotate-0 scale-100 opacity-100'
        )}
      />
      {/* Bulan (Dark) */}
      <Moon
        className={cn(
          'absolute h-5 w-5 transition-all duration-300',
          isDark
            ? 'rotate-0 scale-100 opacity-100'
            : '-rotate-90 scale-0 opacity-0'
        )}
      />
      <span className='sr-only'>Toggle theme</span>
    </Button>
  );
}
