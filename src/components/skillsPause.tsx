'use client';
import Image from 'next/image';
import {
  motion,
  useAnimation,
  useAnimationFrame,
  useScroll,
  useTransform,
} from 'framer-motion';
import { useEffect, useMemo, useRef, useState } from 'react';

/* =========================
DATA & KONFIGURASI
========================= */

const bars = [
  { name: 'HTML', val: 100 },
  { name: 'Redux', val: 85 },
  { name: 'JavaScript', val: 90 },
  { name: 'React', val: 90 },
  { name: 'CSS', val: 80 },
  { name: 'TypeScript', val: 70 },
];

// Konfigurasi otomatis orbit: layer => radius, size default, speed (detik/rotasi)
const orbitConfig = {
  centerGlow: true,
  layers: [
    {
      radius: 70,
      speed: 16,
      size: 30,
      items: [
        {
          src: '/icon/radius_skill.png',
          label: 'Redux',
          color: '#7A3FD3',
          startDeg: -90,
        },
      ],
    },
    {
      radius: 95,
      speed: 20,
      size: 30,
      items: [
        {
          src: '/icon/javascript_skill.png',
          label: 'JavaScript',
          color: '#F7DF1E',
          startDeg: 180,
        },
        { src: '/icon/css.svg', label: 'CSS', color: '#33A9DC', startDeg: 0 },
      ],
    },
    {
      radius: 145,
      speed: 26,
      size: 30,
      items: [
        {
          src: '/icon/html_skill.png',
          label: 'HTML',
          color: '#E44D26',
          startDeg: -30,
        },
        {
          src: '/icon/typescript_skill.png',
          label: 'TypeScript',
          color: '#3178C6',
          startDeg: 150,
        },
      ],
    },
  ],
  // ikon yang “diam” (kotak kecil) seperti di foto, di sekitar kanvas
  staticCards: [
    {
      src: '/icon/html_skill.png',
      label: 'HTML',
      x: -140,
      y: -80,
      color: '#E44D26',
    },
    {
      src: '/icon/css_skill.png',
      label: 'CSS',
      x: 120,
      y: -70,
      color: '#33A9DC',
    },
    {
      src: '/icon/radius_skill.png',
      label: 'Redux',
      x: 0,
      y: 0,
      color: '#7A3FD3',
    },
    {
      src: '/icon/javascript_skill.png',
      label: 'JS',
      x: -160,
      y: 60,
      color: '#F7DF1E',
    },
    {
      src: '/icon/typescript_skill.png',
      label: 'TS',
      x: 110,
      y: 80,
      color: '#3178C6',
    },
    {
      src: '/icon/react_skill.png',
      label: 'React',
      x: -10,
      y: 110,
      color: '#61DAFB',
    },
  ],
};

/* =========================
HOOK: ORBIT ANGLE (pauseable)
========================= */

function useOrbitAngle(opts: {
  speed: number;
  startDeg?: number;
  paused?: boolean;
}) {
  const { speed, startDeg = 0, paused = false } = opts;
  const angleRef = useRef(startDeg);
  useAnimationFrame((t, delta) => {
    if (paused) return;
    // speed = detik/rotasi => derajat per ms
    const degPerMs = 360 / (speed * 1000);
    angleRef.current = (angleRef.current + degPerMs * delta) % 360;
  });
  return angleRef;
}

/* =========================
KOMPONEN UTAMA
========================= */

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

      {/* Header hero seperti semula */}
      <div className='relative'>
        <div className='relative rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.03] p-2'>
          <div className='rounded-xl bg-gradient-to-br from-secondary-100/20 to-primary-200/20 p-1'>
            <div className='relative overflow-hidden rounded-lg'>
              {/* Sesuaikan path gambar Anda */}
              <Image
                src='/images/hero-mobile.jpg'
                alt='Profile photo'
                width={900}
                height={600}
                className='block w-full object-cover md:hidden'
                priority
              />
              <Image
                src='/images/hero.jpg'
                alt='Profile photo'
                width={1200}
                height={800}
                className='hidden w-full object-cover md:block'
                priority
              />

              {/* Gelombang dekoratif */}
              <motion.svg
                className='absolute inset-x-0 bottom-[-16px] h-[120px] w-[140%] -translate-x-[15%]'
                viewBox='0 0 1200 200'
                preserveAspectRatio='none'
                initial={{ y: 0 }}
                animate={controls}
                aria-hidden='true'
              >
                <defs>
                  <linearGradient id='waveGrad' x1='0' x2='1' y1='0' y2='0'>
                    <stop
                      offset='0%'
                      stopColor='rgb(var(--primary-300))'
                      stopOpacity='0.6'
                    />
                    <stop
                      offset='100%'
                      stopColor='rgb(var(--secondary-100))'
                      stopOpacity='0.6'
                    />
                  </linearGradient>
                </defs>
                {[0, 10, 20].map((offset, i) => (
                  <motion.path
                    key={i}
                    d='M0,100 C150,150 350,50 600,100 C850,150 1050,50 1200,100 L1200,200 L0,200 Z'
                    stroke='url(#waveGrad)'
                    fill='url(#waveGrad)'
                    strokeWidth='1'
                    initial={{ x: 0 }}
                    animate={{ x: [0, -60 - i * 20, 60 + i * 20, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: 14 + i * 2,
                      ease: 'easeInOut',
                    }}
                    opacity={0.5 - i * 0.12}
                    style={{ translateY: offset }}
                  />
                ))}
              </motion.svg>
            </div>
          </div>
        </div>
      </div>

      {/* Grid: orbit kiri + bars kanan */}
      <div className='mt-8 grid gap-6 sm:grid-cols-2'>
        <div className='relative overflow-hidden rounded-2xl border border-gray-400/30 bg-gray-500/30'>
          <OrbitCanvasPro />
        </div>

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
ORBIT PRO: parallax + pause + glow
========================= */

function OrbitCanvasPro() {
  const [paused, setPaused] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  // Parallax: elemen naik-turun ringan saat scroll
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [20, -20]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.9]);

  const rings = useMemo(() => orbitConfig.layers.map((l) => l.radius), []);

  return (
    <motion.div
      ref={ref}
      style={{ y, opacity }}
      className='relative h-[360px] sm:h-[420px] select-none'
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Latar galaxy lembut */}
      <div className='pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgba(129,68,223,0.18),rgba(0,0,0,0))]' />

      {/* Bintang kecil */}
      <Stars count={28} />

      {/* Pusat */}
      {orbitConfig.centerGlow && (
        <div className='absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/50 blur-[2px]' />
      )}

      {/* Cincin orbit */}
      {rings.map((r, i) => (
        <div
          key={i}
          className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary-200/20'
          style={{ width: r * 2, height: r * 2 }}
          aria-hidden='true'
        />
      ))}

      {/* Planet mengorbit (auto-generate dari config.layers) */}
      {orbitConfig.layers.map((layer, li) =>
        layer.items.map((p, pi) => (
          <PlanetOrbit
            key={`${li}-${pi}-${p.label}`}
            src={p.src}
            label={p.label}
            size={p['size' as never] ?? layer.size}
            radius={layer.radius}
            speed={layer.speed}
            color={p['color' as never]}
            startDeg={p['startDeg' as never] ?? 0}
            paused={paused}
          />
        ))
      )}

      {/* Kartu statis (seperti foto) */}
      {orbitConfig.staticCards.map((c) => (
        <StaticCard key={c.label} {...c} />
      ))}

      {/* Hint pause/resume */}
      <div className='pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/30 px-3 py-1 text-[11px] text-gray-200/70'>
        Hover to {paused ? 'resume' : 'pause'} orbit
      </div>
    </motion.div>
  );
}

/* Planet tunggal yang berputar dengan hook custom */
function PlanetOrbit({
  src,
  label,
  size,
  radius,
  speed,
  color,
  startDeg = 0,
  paused,
}: {
  src: string;
  label: string;
  size: number;
  radius: number;
  speed: number; // detik/rotasi
  color?: string; // untuk glow
  startDeg?: number;
  paused: boolean;
}) {
  const angleRef = useOrbitAngle({ speed, startDeg, paused });

  // gaya glow dinamis: drop-shadow berwarna + pulse halus
  const glow = color ?? 'rgba(129,68,223,0.75)';

  return (
    <motion.div
      className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 will-change-transform'
      style={{
        width: size,
        height: size,
        transformOrigin: '50% 50%',
        transform: `rotate(${angleRef.current}deg)`,
      }}
    >
      <motion.div
        className='relative rounded-md bg-black/30 p-1 ring-1 ring-white/10'
        style={{
          transform: `translateY(-${radius}px)`,
          boxShadow: `0 0 18px ${glow}55`,
        }}
        animate={{
          filter: ['brightness(1)', 'brightness(1.15)', 'brightness(1)'],
        }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        title={label}
      >
        <Image
          src={src}
          alt={label}
          width={size}
          height={size}
          className='rounded-sm'
          // PNG/SVG keduanya aman di Next/Image; warna tetap sesuai asset
        />
      </motion.div>
    </motion.div>
  );
}

/* Kartu statis (posisi absolut relatif ke pusat) */
function StaticCard({
  src,
  label,
  x,
  y,
  color,
  size = 42,
}: {
  src: string;
  label: string;
  x: number;
  y: number;
  color?: string;
  size?: number;
}) {
  const glow = color ?? 'rgba(129,68,223,0.75)';
  return (
    <div
      className='absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-xl border border-primary-200/20 bg-black/30 p-2'
      style={{
        transform: `translate(${x}px, ${y}px)`,
        boxShadow: `0 0 22px ${glow}40`,
      }}
    >
      <Image
        src={src}
        alt={label}
        width={size}
        height={size}
        className='rounded-md'
      />
    </div>
  );
}

/* Bintang kecil (random) */
function Stars({ count = 24 }: { count?: number }) {
  const dots = useMemo(() => {
    return Array.from({ length: count }).map((_, i) => {
      const size = Math.random() * 3 + 1;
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
  }, [count]);
  return <div className='absolute inset-0'>{dots}</div>;
}
