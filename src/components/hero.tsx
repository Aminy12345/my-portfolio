'use client';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

export default function Hero() {
  return (
    <section
      id='home'
      aria-label='Hero'
      className='relative overflow-hidden scroll-mt-24'
    >
      <div className='custom-container mx-auto flex min-h-[80vh] max-w-6xl flex-col items-center justify-center text-center px-4'>
        {/* Badge kecil atas */}
        <div className='inline-flex items-center gap-2 rounded-full border gradient-border-figma px-3 py-1 text-xs text-[rgb(var(--gray-200))/0.9]'>
          <span>Aminy&apos;s Portfolio</span>
        </div>

        {/* Heading + highlight */}
        <h1 className='mt-5 font-extrabold tracking-tight text-[clamp(1.9rem,2vw+1.2rem,3rem)] leading-tight md:leading-tight'>
          I am a{' '}
          <span className='relative inline-block px-1 align-baseline font-extrabold'>
            {/* highlight bar di belakang teks */}
            <span
              aria-hidden
              className='hightlight-bar -z-10 md:h-[1.9rem]'
              // className='pointer-events-none absolute inset-x-0 -bottom-1 h-3 rounded-full bg-[rgba(129,68,223,0.45)] blur-[2px]'
            />
            <span className='relative z-10 text-gradient-pink-purple'>
              Front‑End Developer
            </span>
          </span>
          <br className='hidden sm:block' />& Web Programming Instructor
        </h1>

        {/* Subcopy */}
        <p className='mt-4 text-balance text-base text-[rgb(var(--gray-200))] md:text-lg'>
          Hi, I’m Aminy, a passionate web developer with over 3 years of
          experience in creating responsive websites. I also teach aspiring
          developers to master modern web programming and bring their ideas to
          life.
        </p>

        {/* Wave + CTA nempel di atas wave */}
        <div className='relative mt-8 w-full'>
          {/* CTA center dan “menempel” pada puncak wave */}
          <div className='absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2'>
            <a href='#work' aria-label='View Portfolio'>
              <Button variant='gradient' size='lg' className='rounded-full'>
                View Portfolio
              </Button>
            </a>
          </div>

          <Image
            src='/icon/waves.png'
            alt=''
            aria-hidden='true'
            width={1443}
            height={381}
            className='mx-auto h-auto w-full max-w-[1100px] select-none'
            sizes='(max-width: 768px) 100vw, 1100px'
            priority
          />
        </div>
      </div>
    </section>
  );
}
