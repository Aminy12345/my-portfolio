import type { Metadata } from 'next';
import './global.css';
import { ThemeProvider } from '@/components/theme-provider';
import { cn } from '@/lib/utils';
import { Toaster } from 'sonner';

export const metadata: Metadata = {
  title: 'Portfolio | Front-End Developer',
  description:
    'Personal portfolio built with Next.js, TypeScript, Tailwind, Radix, shadcn/ui, and Framer Motion.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en' suppressHydrationWarning>
      <body
        className={cn(
          'min-h-dvh bg-[rgb(var(--gray-600))] text-[rgb(var(--gray-100))]'
        )}
      >
        <ThemeProvider
          attribute='class'
          defaultTheme='dark'
          enableSystem={false}
        >
          {children}

          <Toaster richColors position='top-right' />
        </ThemeProvider>
      </body>
    </html>
  );
}
