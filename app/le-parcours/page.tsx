import type { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { Journey } from '@/components/sections/Journey';
import { Quote } from '@/components/sections/Quote';
import { Cta } from '@/components/sections/Cta';
import { leParcours as page } from '@/content/pages/le-parcours';

export const metadata: Metadata = page.meta;

export default function Page() {
  return (
    <>
      <Hero content={page.hero} />
      <Journey content={page.journey} />
      <Quote content={page.quote} values={page.values} />
      <Cta content={page.cta} />
    </>
  );
}
