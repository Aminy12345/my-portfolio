'use client';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { useState } from 'react';

const faqs = [
  {
    q: 'How do you ensure websites load quickly and efficiently?',
    a: 'Code splitting, image optimization, caching, and monitoring Core Web Vitals to ensure great performance.',
  },
  {
    q: 'What’s your approach to front‑end development?',
    a: 'Clean, maintainable code with a UX‑first mindset and close collaboration with designers.',
  },
  {
    q: 'What kind of projects do you specialize in?',
    a: 'Landing pages, company profiles, dashboards, e‑commerce front‑ends, and design systems.',
  },
  {
    q: 'How do you handle project deadlines?',
    a: 'Clear milestones, early risk management, and transparent communication.',
  },
  {
    q: 'What technologies do you use?',
    a: 'Next.js, TypeScript, Tailwind, Radix UI, shadcn/ui, Framer Motion, and modern tooling.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<string | undefined>('item-2');

  return (
    <section id='faq' className='section scroll-mt-24'>
      <h2 className='text-center text-3xl font-extrabold'>
        Frequently Asked Question
      </h2>
      <p className='mx-auto mt-2 max-w-2xl text-center text-gray-200/80'>
        Find answers to some of the frequently asked questions below
      </p>

      <Accordion
        type='single'
        collapsible
        value={open}
        onValueChange={setOpen}
        className='mt-6 space-y-3'
      >
        {faqs.map((f, i) => {
          const id = `item-${i + 1}`;
          const active = open === id;
          return (
            <AccordionItem
              key={id}
              value={id}
              className={`rounded-xl border px-3 transition ${active ? 'border-primary-200/60 bg-black/30 shadow-[0_0_0_3px_rgba(129,68,223,0.15)]' : 'border-gray-400/30 bg-gray-500/30  '}`}
            >
              <AccordionTrigger className='text-left hover:no-underline'>
                {f.q}
              </AccordionTrigger>
              <AccordionContent className='rounded-xl border border-primary-200/20   bg-black/30  p-4 text-gray-200/85'>
                {f.a}
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </section>
  );
}
