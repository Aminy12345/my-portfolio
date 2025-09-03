'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useState } from 'react';

type Testimony = {
  name: string;
  role: string;
  avatar: string;
  text: string;
};

const data: Testimony[] = [
  {
    name: 'Alex Struck',
    role: 'CEO',
    avatar: '/images/Avatar1.png',
    text: 'Working with Alex has been a pleasure. His ability to integrate front‑end and back‑end elements seamlessly has been a key asset to our project’s success.',
  },
  {
    name: 'Maya Turner',
    role: 'Product Manager',
    avatar: '/images/Avatar2.png',
    text: 'Delivery was on time with pixel‑perfect UI and accessibility in mind. Clear communication and reliable iterations.',
  },
  {
    name: 'Andi Rahman Kadmina',
    role: 'CTO',
    avatar: '/images/Avatar3.png',
    text: 'Strong performance and solid React/Next.js mastery. Highly recommended for complex front‑end systems.',
  },
  {
    name: 'Happy Alexander',
    role: 'Product Manager',
    avatar: '/images/Avatar2.png',
    text: 'Delivery was on time with pixel‑perfect UI and accessibility in mind. Clear communication and reliable iterations.',
  },
  {
    name: 'Dina Made Prasetya',
    role: 'Head of Design',
    avatar: '/images/Avatar5.png',
    text: 'Excellent collaboration with designers. Components were reusable and easy to maintain.',
  },
  {
    name: 'Zevon Li',
    role: 'CTO',
    avatar: '/images/Avatar6.png',
    text: 'Strong performance and solid React/Next.js mastery. Highly recommended for complex front‑end systems.',
  },
];

// Card dengan border animasi tunggal (tanpa border kedua/outline)
// Teknik: border transparan + background double-layer
// layer-1: fill kartu (padding-box), layer-2: conic-gradient (border-box)
// Framer Motion menganimasikan CSS variable --angle agar gradasi berputar

function Card({ t, idx }: { t: Testimony; idx: number }) {
  const [hover, setHover] = useState(false);

  const leftShift =
    idx >= 3
      ? idx === 3
        ? 'lg:-translate-x-4 xl:-translate-x-6'
        : idx === 4
          ? 'lg:-translate-x-6 xl:-translate-x-10'
          : 'lg:-translate-x-8 xl:-translate-x-12'
      : '';

  return (
    <motion.article
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      // SATUKAN semua transition di sini (masuk + animasi --angle)
      transition={{
        duration: 0.4,
        delay: idx * 0.05,
        ['--angle' as any]: {
          duration: 2.2,
          ease: 'linear',
          repeat: hover ? Infinity : 0,
        },
      }}
      whileHover={{
        scale: 1.015,
        y: -2,
        transition: { type: 'spring', stiffness: 220, damping: 22 },
      }}
      // Animasi variabel CSS untuk border "berjalan"
      animate={
        hover
          ? ({ ['--angle' as any]: '360deg' } as any)
          : ({ ['--angle' as any]: '0deg' } as any)
      }
      style={
        {
          // 'linear-gradient(rgba(255,255,255,0.01), rgba(255,255,255,0.01)) padding-box, conic-gradient(from var(--angle), #f472b6, #ec4899, #d946ef, #a855f7, #7c3aed, #f472b6)
          // border-box',
          background: '   rounded-2xl border border-gray-400/30 bg-gray-500/30',
          border: '1.6px solid transparent',
          borderRadius: 16,
          ['--angle' as any]: '0deg',
        } as React.CSSProperties
      }
      className={[
        'relative rounded-2xl p-4 flex flex-col overflow-hidden',
        'backdrop-blur-sm transition-transform',
        leftShift,
        'hover:outline  hover:outline-violet-400/60',
        'hover:shadow-[0_0_0_1px_rgba(124,58,237,0.25),0_0_30px_rgba(124,58,237,0.15)]',
        // 'hover:shadow-[0_0_0_1px_rgba(124,58,237,0.10),0_6px_24px_rgba(124,58,237,0.12)]',
      ].join(' ')}
    >
      <div className='flex items-center gap-3 mb-3'>
        <div className='h-12 w-12 rounded-full overflow-hidden border border-white/10'>
          <Image
            src={t.avatar}
            alt={t.name}
            width={48}
            height={48}
            className='h-full w-full object-cover'
          />
        </div>
        <div>
          <div className='font-semibold text-gray-100'>{t.name}</div>
          <div className='text-xs text-gray-100/70'>{t.role}</div>
        </div>
      </div>

      <p className='text-sm text-gray-100/85 leading-relaxed'>{t.text}</p>
    </motion.article>
  );
}

export default function Testimonials() {
  return (
    <section id='testimonials' className='section scroll-mt-24 px-4'>
      <div className='mx-auto max-w-7xl'>
        <h2 className='text-center text-3xl md:text-4xl font-extrabold mb-2 text-gray-100'>
          What People Say About Me
        </h2>
        <p className='text-center text-gray-100/80 mb-6 md:mb-10 max-w-2xl mx-auto'>
          Hear from clients and colleagues about their experiences working with
          me.
        </p>

        {/* Wrapper dengan vignette kiri/kanan */}
        <div className='relative rounded-3xl overflow-hidden'>
          {/* Vignette */}
          <div
            aria-hidden
            className='pointer-events-none absolute inset-0'
            style={{
              background:
                'linear-gradient(90deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 18%, rgba(0,0,0,0) 82%, rgba(0,0,0,0.35) 100%)',
            }}
          />

          <div className='relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 p-2 md:p-3'>
            {data.map((t, idx) => (
              <Card key={idx} t={t} idx={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
