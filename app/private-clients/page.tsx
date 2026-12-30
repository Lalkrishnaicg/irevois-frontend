import type { Metadata } from 'next';
import { Hero } from '@/components/sections/Hero';
import { Services } from '@/components/sections/Services';
import { Cta } from '@/components/sections/Cta';
import { privateClients as page } from '@/content/pages/private-clients';

export const metadata: Metadata = page.meta;

export default function Page() {
  return (
    <>
      <Hero content={page.hero} />
      <Services content={page.services} />
      <Cta content={page.cta} />
    </>
  );
}
