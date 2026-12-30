import type { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { Programmes } from '@/components/sections/Programmes';
import { Cta } from '@/components/sections/Cta';
import { citizenship as page } from '@/content/pages/citizenship';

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
