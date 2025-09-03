'use client';

import React from 'react';
import Navbar from './../components/navbar';
import Hero from './../components/hero';
import About from '@/components/about';
import Timeline from '@/components/timeline';
import Skills from '@/components/skills';
import FAQ from '@/components/faq';
import StandOut from '@/components/standout';
import Projects from '@/components/projects';
import Testimonials from '@/components/testimonials';
import { ContactSection } from '@/components/contact-section';
import Footer from '@/components/footer';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className='pb-24'>
        <Hero />
        <About />
        <Timeline />
        <Skills />
        <FAQ />
        <StandOut />
        <Projects />
        <Testimonials />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
