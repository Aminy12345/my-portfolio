import Image from 'next/image';
import Link from 'next/link';

type Project = {
  title: string;
  tags: string[];
  desc: string;
  img: string;
  href: string;
  alt?: string;
};

const projects: Project[] = [
  {
    title: 'Landing Page',
    tags: ['React', 'HTML', 'CSS'],
    desc: 'Community event website with micro-interactions and clean layout.',
    img: '/images/landp1.png',
    href: '#',
    alt: 'Community event landing page preview',
  },
  {
    title: 'Landing Page',
    tags: ['React', 'HTML', 'CSS'],
    desc: 'Private hospital marketing site with accessible components.',
    img: '/images/landp2.png',
    href: '#',
    alt: 'Hospital landing page mockup',
  },
  {
    title: 'Landing Page',
    tags: ['React', 'HTML', 'CSS'],
    desc: 'Cloud product landing with crisp typography and subtle motion.',
    img: '/images/landp3.png',
    href: '#',
    alt: 'Cloud product landing visuals',
  },
  {
    title: 'Landing Page',
    tags: ['React', 'HTML', 'CSS'],
    desc: 'Visual poetry grid with smooth transitions and lazy-loaded media.',
    img: '/images/landp4.png',
    href: '#',
    alt: 'Visual poetry site thumbnails',
  },
  {
    title: 'Landing Page',
    tags: ['React', 'HTML', 'CSS'],
    desc: 'Exhibition site focused on accessibility and performance.',
    img: '/images/landp5.png',
    href: '#',
    alt: 'Exhibition website screens',
  },
  {
    title: 'Landing Page',
    tags: ['React', 'HTML', 'CSS'],
    desc: 'Creative portfolio exploration with grid hover effects.',
    img: '/images/landp6.png',
    href: '#',
    alt: 'Creative portfolio grid',
  },
];

export default function Projects() {
  return (
    <section id='work' className='section scroll-mt-24'>
      <h2 className='text-3xl font-extrabold'>
        Experience in Front‑End Development
      </h2>
      <p className='mt-1 max-w-2xl text-gray-200/80'>
        Selection of projects using React/Next.js, TypeScript, and Tailwind.
      </p>

      <div className='mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'>
        {projects.map((p, i) => (
          <article
            key={i}
            className='group overflow-hidden rounded-2xl border border-gray-400/30 bg-gray-500/30'
          >
            {/* Thumbnail */}
            <div className='px-4 pb-4'>
              <div className='overflow-hidden rounded-xl'>
                <Image
                  src={p.img}
                  alt={p.alt ?? p.title}
                  width={900}
                  height={700}
                  sizes='(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'
                  className='h-48 w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] sm:h-56'
                />
              </div>
            </div>

            <div className='p-4'>
              <h3 className='text-[1.05rem] font-semibold text-gray-100'>
                {p.title}
              </h3>

              {/* Tags */}
              <div className='mt-2 flex flex-wrap gap-2'>
                {p.tags.map((t, idx) => (
                  <span
                    key={idx}
                    className='rounded-full border border-gray-400/40 bg-gray-400/35 px-2.5 py-1 text-xs font-semibold text-gray-100'
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Description */}
              <p className='mt-2 line-clamp-2 text-sm text-gray-200/85'>
                {p.desc}
              </p>

              {/* Visit link */}
              <div className='mt-3'>
                <Link
                  href={p.href}
                  className='text-sm font-medium text-primary-100 transition-colors hover:text-primary-200 focus:outline-none focus:ring-2 focus:ring-primary-200/50 focus:ring-offset-2 focus:ring-offset-[rgb(var(--gray-600))]'
                >
                  Visit →
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
