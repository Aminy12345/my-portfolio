import { Check, Circle } from 'lucide-react';

const rows = [
  'React Expert',
  'Perfect Pixel',
  'TypeScript Proficiency',
  'Clean, Maintainable Code',
  'Responsive Website',
  'Performance Optimization',
  'UI Design Proficiency (Figma)',
];

export default function StandOut() {
  return (
    <section id='standout' className='section scroll-mt-24'>
      <h2 className='text-center text-3xl font-extrabold'>Why I Stand Out</h2>
      <p className='mx-auto mt-2 max-w-2xl text-center text-gray-200/80'>
        A showcase of my unique approach and skill set compared to conventional
        front‑end developers
      </p>

      <div className='mt-8 overflow-hidden rounded-2xl border border-gray-400/30 bg-gray-500/30'>
        <div className='px-4 py-4'>
          <div className='mx-auto grid max-w-lg grid-cols-3 items-center rounded-full bg-gradient-to-r from-primary-200 to-secondary-100 px-4 py-2 text-[13px] font-semibold text-gray-100 sm:max-w-none'>
            <div>Skill</div>
            <div className='text-center'>Me</div>
            <div className='text-center'>Other</div>
          </div>
        </div>
        <ul className='divide-y divide-gray-400/20'>
          {rows.map((label, i) => (
            <li
              key={i}
              className='grid grid-cols-3 items-center gap-2 px-4 py-3 text-sm'
            >
              <div className='text-gray-100'>{label}</div>
              <div className='grid place-items-center text-secondary-100'>
                <Check className='h-5 w-5' />
              </div>
              <div className='grid place-items-center text-gray-300/50'>
                <Circle className='h-5 w-5' />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
