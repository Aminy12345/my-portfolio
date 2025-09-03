'use client';
import { motion } from 'framer-motion';
import { Briefcase, Building2, CalendarDays } from 'lucide-react';

const items = [
  {
    role: 'Fronted Developer',
    company: 'Repository Solusi Indonesia',
    period: 'Jul 2024 - Present',
    bullets: [
      'Improved load times by 30% with performance optimization.',
      'Translated UI/UX into functional, visually appealing interfaces.',
      'Integrated APIs with seamless data flow.',
      'Enhanced engagement by 25% with interactive animations.',
    ],
  },
  {
    role: 'Fronted Developer',
    company: 'Bali United',
    period: 'Jul 2023 - Jul 2024',
    bullets: [
      'Maintained responsive apps; improved performance.',
      'Implemented pixel-perfect UI with accessibility in mind.',
      'Collaborated closely with backend teams.',
    ],
  },
  {
    role: 'Fronted Developer',
    company: 'UKUR',
    period: 'Nov 2021 - Jul 2023',
    bullets: [
      'Built responsive apps and improved UX.',
      'Ensured API integrations were robust and secure.',
      'Introduced dynamic features to elevate user experience.',
    ],
  },
];

export default function Timeline() {
  return (
    <section id='career' className='section scroll-mt-24'>
      <h2 className='text-center text-3xl font-extrabold'>Career Journey</h2>
      <p className='mt-1 text-center text-gray-200/80'>
        A visual timeline of key milestones.
      </p>

      <div className='relative mx-auto mt-10 max-w-3xl'>
        <motion.div
          className='absolute left-[18px] top-0 h-full w-[4px] origin-top rounded-full bg-gradient-to-b from-primary-200 via-secondary-100 to-transparent'
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.1 }}
        />
        <ul className='space-y-10'>
          {items.map((it, idx) => (
            <li key={idx} className='relative pl-14'>
              <div className='absolute left-2 top-1'>
                <span className='grid h-8 w-8 place-items-center rounded-full border border-primary-200/40 bg-gray-500/50'>
                  <div className='h-3 w-3 rounded-full bg-secondary-100' />
                </span>
              </div>
              <div className='rounded-2xl border border-gray-400/30 bg-gray-500/30 p-4'>
                <div className='text-sm'>
                  <div className='font-semibold text-gray-100'>{it.role}</div>
                  <div className='mt-2 flex items-center gap-2 text-gray-200/80'>
                    <Building2 className='h-4 w-4 text-primary-100' />
                    <span>{it.company}</span>
                  </div>
                  <div className='mt-1 flex items-center gap-2 text-gray-200/75'>
                    <CalendarDays className='h-4 w-4 text-primary-100' />
                    <span>{it.period}</span>
                  </div>
                </div>
                <ul className='mt-3 list-disc space-y-1 pl-5 text-[0.94rem] text-gray-200/90'>
                  {it.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
