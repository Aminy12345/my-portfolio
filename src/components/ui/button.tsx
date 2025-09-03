'use client';

import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-60',
  {
    variants: {
      variant: {
        default:
          'bg-[rgb(var(--gray-400)/0.2)] text-[rgb(var(--gray-100))] hover:bg-[rgb(var(--gray-400)/0.35)] dark:bg-[rgb(var(--gray-400)/0.3)] dark:hover:bg-[rgb(var(--gray-400)/0.45)] border border-[rgb(var(--gray-400)/0.35)]',
        secondary:
          'bg-[rgb(var(--gray-500))] text-[rgb(var(--gray-100))] hover:bg-[rgb(var(--gray-500)/0.9)] border border-[rgb(var(--gray-400)/0.3)]',
        outline:
          'bg-transparent text-[rgb(var(--gray-100))] border border-[rgb(var(--gray-400)/0.35)] hover:bg-[rgb(var(--gray-500)/0.35)]',
        ghost:
          'bg-transparent text-[rgb(var(--gray-100))] hover:bg-[rgb(var(--gray-500)/0.3)]',
        // FIX: gunakan arbitrary property untuk background-image
        gradient:
          'text-white [background-image:var(--gradient-pink-purple)] hover:brightness-105 ' +
          'shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_12px_36px_-10px_rgba(99,102,241,0.75)]',
      },
      size: {
        sm: 'h-9 px-4',
        md: 'h-10 px-5',
        lg: 'h-12 px-6 text-base',
        icon: 'h-10 w-10 p-0',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';
