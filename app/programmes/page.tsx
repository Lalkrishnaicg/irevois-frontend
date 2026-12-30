import type { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { Programmes } from '@/components/sections/Programmes';
import { Cta } from '@/components/sections/Cta';
import { programmesPage as page } from '@/content/pages/programmes';

export const metadata: Metadata = page.meta;

export default function Page() {
  return (
    <>
      <Hero content={page.hero} />
      <Programmes content={page.programmes} />
      <Cta content={page.cta} />
    </>
  );
}
