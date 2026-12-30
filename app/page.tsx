import type { Metadata } from 'next';
import { About } from '@/components/sections/About';
import { Cta } from '@/components/sections/Cta';
import { Hero } from '@/components/sections/Hero';
import { Blogs } from '@/components/sections/Blogs';
import { Journey } from '@/components/sections/Journey';
import { Programmes } from '@/components/sections/Programmes';
import { Quote } from '@/components/sections/Quote';
import { Services } from '@/components/sections/Services';
import { home } from '@/content/pages/home';

export const metadata: Metadata = home.meta;

export default function HomePage() {
  return (
    <>
      <Hero content={home.hero} />
      <About content={home.about} />
      <Services content={home.services} />
      <Programmes content={home.programmes} />
      <Journey content={home.journey} />
      <Quote content={home.quote} values={home.values} band />
      <Blogs content={home.blogs} />
      <Cta content={home.cta} />
    </>
  );
}
