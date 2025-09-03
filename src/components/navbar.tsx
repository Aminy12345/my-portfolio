'use client';
import Image from 'next/image';
import Link from 'next/link';
import * as React from 'react';
import { Menu, Mail } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

const items = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#work', label: 'Projects' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = React.useState(false);

  return (
    <header className='sticky top-0 z-50  border-[rgb(var(--gray-400))/0.2] bg-[rgb(var(--gray-600))/0.4] backdrop-blur supports-[backdrop-filter]:backdrop-blur'>
      <nav className='custom-container mx-auto flex max-w-6xl items-center justify-between px-4 py-3'>
        {/* Left: Logo */}
        <Link href='#home' className='font-semibold' aria-label='Home'>
          <Image src='/icon/logo.png' alt='Logo' width={30} height={30} />
        </Link>

        {/* Center: Nav links */}
        <ul className='hidden md:flex items-center gap-2'>
          {items.map((it) => (
            <li key={it.href}>
              <a
                href={it.href}
                className='px-4 py-2 font-semibold text-gray-100 transition-all duration-300
hover:text-[var(--color-primary-200)] hover:underline hover:underline-offset-4
focus-visible:outline-none focus-visible:underline focus-visible:underline-offset-4 focus-visible:text-[var(--color-primary-200)]'
              >
                {it.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: Theme toggle + Hire me + Mobile actions */}
        <div className='flex items-center gap-2'>
          {/* Theme toggle (desktop) */}
          <ThemeToggle className='hidden md:inline-flex' />

          {/* Hire me -> #contact (desktop) */}
          <Link href='#contact' className='hidden md:inline-flex'>
            <Button variant='gradient' size='md' className='rounded-full'>
              Hire me
            </Button>
          </Link>

          {/* Contact quick (mobile) */}
          <Button
            asChild
            size='icon'
            variant='secondary'
            className='bg-[rgb(var(--secondary-300))/0.2] hover:bg-[rgb(var(--secondary-300))/0.3] md:hidden'
            aria-label='Open contact'
          >
            <a href='#contact'>
              <Mail className='h-4 w-4' />
            </a>
          </Button>

          {/* Mobile menu */}
          <MobileMenu open={open} onOpenChange={setOpen} />
        </div>
      </nav>
    </header>
  );
}

function MobileMenu({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetTrigger asChild>
        <Button
          size='icon'
          variant='secondary'
          className='bg-[rgb(var(--gray-400))/0.4] hover:bg-[rgb(var(--gray-400))/0.6] md:hidden'
          aria-label='Open menu'
        >
          <Menu className='h-5 w-5' />
        </Button>
      </SheetTrigger>
      <SheetContent
        side='right'
        className='bg-[rgb(var(--gray-600))] border-[rgb(var(--gray-400))/0.2]'
      >
        <SheetHeader>
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>

        <ul className='mt-6 space-y-2'>
          {items.map((it) => (
            <li key={it.href}>
              <a
                href={it.href}
                className='block rounded-md px-3 py-2 font-semibold text-gray-100 transition-colors hover:text-[var(--color-primary-200)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary-200)]'
                onClick={() => onOpenChange(false)}
              >
                {it.label}
              </a>
            </li>
          ))}
          <li className='pt-2'>
            <Link href='#contact' onClick={() => onOpenChange(false)}>
              <Button variant='gradient' className='w-full rounded-full'>
                Hire me
              </Button>
            </Link>
          </li>
          <li className='pt-2'>
            {/* Theme toggle (mobile inside menu) */}
            <ThemeToggle className='inline-flex' />
          </li>
        </ul>
      </SheetContent>
    </Sheet>
  );
}
