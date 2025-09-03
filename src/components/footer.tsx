import Link from 'next/link';

import { Github, Instagram, Linkedin, Plus } from 'lucide-react';

export default function Footer() {
  return (
    <footer className='mt-16 border-t border-gray-400/20'>
      <div className='mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-gray-200/75 sm:flex-row'>
        <div className='flex items-center gap-2'>
          <Plus className='h-4 w-4 text-primary-200' />
          <span>@Aminy2025</span>
        </div>
        <div className='flex items-center gap-4'>
          <Link
            href='https://github.com/'
            className='hover:text-gray-100'
            target='_blank'
          >
            <Github className='h-5 w-5' />
          </Link>
          <Link
            href='https://instagram.com/'
            className='hover:text-gray-100'
            target='_blank'
          >
            <Instagram className='h-5 w-5' />
          </Link>
          <Link
            href='https://linkedin.com/'
            className='hover:text-gray-100'
            target='_blank'
          >
            <Linkedin className='h-5 w-5' />
          </Link>
        </div>
      </div>
    </footer>
  );
}
