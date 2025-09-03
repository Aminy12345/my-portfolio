'use client';
import Image from 'next/image';
import { motion, useAnimation } from 'framer-motion';
import { useEffect, memo } from 'react';

const bars = [
  { name: 'HTML', val: 100 },
  { name: 'Redux', val: 85 },
  { name: 'JavaScript', val: 90 },
  { name: 'React', val: 90 },
  { name: 'CSS', val: 80 },
  { name: 'TypeScript', val: 70 },
];

export default function Skills() {
  const controls = useAnimation();

  useEffect(() => {
    controls.start({
      x: [0, -40, 40, 0],
      transition: { repeat: Infinity, duration: 12, ease: 'easeInOut' },
    });
  }, [controls]);

  return (
    <section id='skills' className='section scroll-mt-24'>
      <h2 className='text-center text-3xl font-extrabold'>My Core Skill</h2>
      <p className='mx-auto mt-2 max-w-2xl text-center text-gray-200/80'>
        An overview of the key technologies and frameworks I specialize in
      </p>

      <div className='relative'>
        <div className='relative rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.03] p-2'>
          <div className='rounded-xl bg-gradient-to-br from-secondary-100/20 to-primary-200/20 p-1'></div>
        </div>

        {/* Ornamen orbit kecil di atas gambar (opsional) */}
        <div className='pointer-events-none absolute inset-0 hidden md:flex'>
          <TinyOrbitOverlay />
        </div>
      </div>

      <div className='mt-8 grid gap-6 sm:grid-cols-2'>
        {/* Kartu kiri: planet mengelilingi orbit */}
        <div className='relative overflow-hidden rounded-2xl border border-gray-400/30 bg-gray-500/30'>
          <OrbitCanvas />
        </div>

        {/* Kartu kanan: progress bar */}
        <div className='rounded-2xl border border-gray-400/30 bg-gray-500/30 p-6'>
          <div className='space-y-5'>
            {bars.map((s, i) => (
              <div key={s.name}>
                <div className='mb-2 flex items-center justify-between text-sm'>
                  <span>{s.name}</span>
                  <span className='text-gray-200/70'>{s.val}%</span>
                </div>
                <div className='h-2 w-full overflow-hidden rounded-full bg-gray-400/40'>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.val}%` }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{
                      duration: 1.2,
                      delay: i * 0.1,
                      ease: 'easeOut',
                    }}
                    className='h-full rounded-full bg-gradient-to-r from-primary-200 to-secondary-100'
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* =========================
ORBIT CANVAS (kiri)
========================= */

type Planet = {
  src: string;
  label: string;
  size: number;
  radius: number;
  duration: number; // detik untuk 1 putaran
  delay?: number;
  startDeg?: number; // posisi awal
};

// ikon “planet” mengorbit pusat
const planets: Planet[] = [
  {
    src: '/icon/react_skill.png',
    label: 'React',
    size: 32,
    radius: 120,
    duration: 22,
    startDeg: 30,
  },
  {
    src: '/icon/javascript_skill.png',
    label: 'JavaScript',
    size: 34,
    radius: 95,
    duration: 18,
    startDeg: 180,
  },
  {
    src: '/icon/css_skill.png',
    label: 'CSS',
    size: 32,
    radius: 95,
    duration: 18,
    startDeg: 0,
    delay: 0.1,
  },
  {
    src: '/icon/radius_skill.png',
    label: 'Redux',
    size: 34,
    radius: 70,
    duration: 14,
    startDeg: -90,
  },
  {
    src: '/icon/html_skill.png',
    label: 'HTML',
    size: 34,
    radius: 145,
    duration: 26,
    startDeg: -30,
  },
  {
    src: '/icon/typescript_skill.png',
    label: 'TS',
    size: 32,
    radius: 145,
    duration: 26,
    startDeg: 150,
    delay: 0.1,
  },
];

const rings = [70, 95, 145]; // radius cincin orbit

function OrbitCanvas() {
  return (
    <div className='relative h-[360px] sm:h-[420px]'>
      {/* latar radial lembut */}
      <div className='pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(129,68,223,0.18),rgba(0,0,0,0))]' />
      {/* titik bintang kecil */}
      <Stars />

      {/* pusat orbit */}
      <div className='absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/30 blur-[1px]' />

      {/* cincin orbit */}
      {rings.map((r, i) => (
        <div
          key={i}
          className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary-200/20'
          style={{ width: r * 2, height: r * 2 }}
          aria-hidden='true'
        />
      ))}

      {/* planet berputar */}
      {planets.map((p, idx) => (
        <motion.div
          key={p.label + idx}
          className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 will-change-transform'
          style={{ width: p.size, height: p.size, transformOrigin: '50% 50%' }}
          animate={{ rotate: 360 }}
          initial={{ rotate: p.startDeg ?? 0 }}
          transition={{
            repeat: Infinity,
            ease: 'linear',
            duration: p.duration,
            delay: p.delay ?? 0,
          }}
        >
          <div
            className='relative drop-shadow-[0_0_12px_rgba(129,68,223,0.55)]'
            style={{ transform: `translateY(-${p.radius}px)` }}
            title={p.label}
          >
            <Image
              src={p.src}
              alt={p.label}
              width={p.size}
              height={p.size}
              className='rounded-md bg-black/30 p-1 ring-1 ring-primary-200/20'
              priority={false}
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
}

/* bintang/dot kecil statis */
const Stars = memo(function Stars() {
  const dots = Array.from({ length: 24 }).map((_, i) => {
    const size = Math.random() * 3 + 1; // 1-4px
    const left = Math.random() * 100;
    const top = Math.random() * 100;
    const opacity = 0.25 + Math.random() * 0.35;
    return (
      <div
        key={i}
        className='absolute rounded-full bg-white'
        style={{
          width: size,
          height: size,
          left: `${left}%`,
          top: `${top}%`,
          opacity,
          filter: 'blur(0.5px)',
        }}
        aria-hidden='true'
      />
    );
  });
  return <div className='absolute inset-0'>{dots}</div>;
});

/* =========================
OVERLAY ORNAMEN (opsional)
========================= */
function TinyOrbitOverlay() {
  const icons = [
    { src: '/icon/react.svg', size: 20, r: 50, delay: 0 },
    { src: '/icon/typescript.svg', size: 18, r: 70, delay: 0.4 },
  ];
  return (
    <div className='absolute inset-0 hidden items-center justify-center md:flex'>
      {icons.map((i, idx) => (
        <motion.div
          key={idx}
          className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2'
          style={{ width: i.size, height: i.size }}
          animate={{ rotate: 360 }}
          transition={{
            repeat: Infinity,
            duration: 18 - idx * 2,
            ease: 'linear',
            delay: i.delay,
          }}
        >
          <div
            className='relative'
            style={{ transform: `translateY(-${i.r}px)` }}
          >
            <Image
              src={i.src}
              alt=''
              width={i.size}
              height={i.size}
              aria-hidden
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
