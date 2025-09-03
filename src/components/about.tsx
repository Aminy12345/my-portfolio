'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

type Metric = {
  label: string;
  value: number;
  suffix?: string;
  variant?: 'dark' | 'gradient';
};

function Counter({
  to,
  suffix = '+',
  duration = 1.2,
}: {
  to: number;
  suffix?: string;
  duration?: number;
}) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / (duration * 1000));
      setDisplay(Math.floor(t * to));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, duration]);

  return (
    <span aria-label={`${to}${suffix}`}>
      {display}
      {suffix}
    </span>
  );
}

function MetricCircle({
  label,
  value,
  suffix = '+',
  variant = 'dark',
}: Metric) {
  const isGradient = variant === 'gradient';
  const bg = isGradient
    ? 'radial-gradient(100% 100% at 50% 0%, rgba(220,73,166,0.28) 0%, rgba(135,70,232,0.28) 45%, rgba(17,24,39,0.9) 100%)'
    : 'radial-gradient(100% 100% at 50% 0%, rgba(59,130,246,0.14) 0%, rgba(17,24,39,0.82) 55%, rgba(17,24,39,0.95) 100%)';

  const boxShadow = isGradient
    ? 'inset 0 1px 14px rgba(220,73,166,0.18), 0 8px 24px rgba(135,70,232,0.3)'
    : 'inset 0 1px 14px rgba(59,130,246,0.12), 0 8px 24px rgba(0,0,0,0.35)';

  return (
    <motion.div
      className='relative mx-auto w-28 aspect-square sm:w-32'
      initial={{ y: 8, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
    >
      {/* Ring tipis berputar (global.css: .ring-orbit-thin) */}
      <div className='ring-orbit-thin' />

      {/* Isi bulatan */}
      <div
        className='absolute inset-[3px] z-[1] grid place-items-center rounded-full p-3 text-center   '
        style={{
          background: bg,
          boxShadow,
          backdropFilter: 'blur(6px)',
        }}
      >
        {/* Ring tipis statis di tepi */}
        <div className='metric-ring' />
        <div className='text-2xl font-extrabold tracking-tight text-gray-100 sm:text-3xl'>
          <Counter to={value} suffix={suffix} />
        </div>
        <div className='mt-1 text-[10px] text-gray-200/85 sm:text-xs'>
          {label}
        </div>
      </div>
    </motion.div>
  );
}

export default function About() {
  const metrics: Metric[] = [
    { label: 'Years Experience', value: 3, variant: 'dark' },
    { label: 'Projects', value: 30, variant: 'gradient' },
    { label: 'Students', value: 90, variant: 'dark' },
    { label: 'Happy Clients', value: 20, variant: 'gradient' },
  ];

  return (
    <section
      id='about'
      className='
      
section scroll-mt-42
-mt-42 md:-mt-28 relative z-20
'
    >
      {/* Card utama (adaptif light/dark) */}
      <div
        className='
card card-glow rounded-2xl p-5 sm:p-8
bg-[rgb(var(--gray-600))]

dark:bg-gradient-to-b dark:from-[#dc49a6] dark:to-[#8144df]
'
      >
        {/* FOTO: overlap + gradient border Figma + dot grid + play */}
        <div className='relative mx-auto max-w-[1160px]'>
          {/* Aura belakang halus */}
          <div className='absolute inset-0 -inset-x-2 -inset-y-2 rounded-[var(--radius-4xl)] bg-gradient-to-r from-[#8746E8]/20 via-[#6AA1FF]/18 to-[#DC49A6]/20 blur-2xl' />

          {/* Frame foto 1160x459; radius 4xl */}
          <div className='relative overflow-hidden rounded-[var(--radius-4xl)] border border-white/10 gradient-border-figma'>
            {/* Kunci rasio agar proporsi pas Figma */}
            <div className='relative w-full aspect-[1160/459]'>
              {/* Layer gradien lembut */}
              <div className='absolute inset-0 bg-[radial-gradient(120%_80%_at_80%_0%,rgba(135,70,232,0.28),rgba(106,161,255,0.16),transparent_60%)]' />
              {/* Dot grid tipis (global util) */}
              <div className='absolute inset-0 dot-grid' />

              <Image
                src='/images/man.png'
                alt='Portrait'
                fill
                className='relative z-[1] object-cover'
                priority
              />

              {/* Play icon center */}
              <button
                aria-label='Play'
                className='
group absolute left-1/2 top-1/2 z-[2] -translate-x-1/2 -translate-y-1/2
grid place-items-center rounded-full p-3
backdrop-blur-md
border border-white/20
shadow-[0_10px_30px_rgba(0,0,0,0.35)]
bg-[rgb(var(--gray-500))/0.35]
hover:bg-[rgb(var(--gray-500))/0.5]
transition
'
              >
                <Image
                  src='/icon/play.png'
                  alt=''
                  width={36}
                  height={36}
                  className='opacity-90 transition group-hover:scale-105'
                />
              </button>
            </div>
          </div>

          {/* Shadow top tipis agar menyatu dengan gelombang hero */}
          <div className='pointer-events-none absolute -top-6 left-0 right-0 mx-auto h-8 max-w-[92%] rounded-full bg-gradient-to-b from-black/20 to-transparent blur-md dark:from-black/40' />
        </div>

        {/* KONTEN: kiri judul, kanan deskripsi */}
        <div className='mt-7 grid gap-6 md:grid-cols-[0.7fr,1.3fr] md:items-start'>
          <h2 className='text-3xl font-extrabold tracking-tight text-gray-100 md:text-4xl'>
            Who am I?
          </h2>

          <div className='text-left'>
            <p className='leading-relaxed text-gray-200 md:text-[1rem]'>
              Hi, I’m Aminy, a Front‑End Developer & Web Programming Instructor
              based in Jakarta with over{' '}
              <span className='font-semibold text-gray-100'>
                3+ years of experience
              </span>
              . I specialize in crafting maintainable, high‑performance, and
              user‑friendly interfaces with{' '}
              <span className='font-semibold text-gray-100'>React/Next.js</span>{' '}
              and{' '}
              <span className='font-semibold text-gray-100'>TypeScript</span>.
            </p>
          </div>
        </div>

        {/* METRICS: 4 bulatan (2 dark, 2 gradient) */}
        <div className='mt-7 grid grid-cols-2 gap-5 sm:grid-cols-4'>
          {metrics.map((m, i) => (
            <motion.div
              key={i}
              initial={{ y: 10, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 + i * 0.08, ease: 'easeOut' }}
            >
              <MetricCircle {...m} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
