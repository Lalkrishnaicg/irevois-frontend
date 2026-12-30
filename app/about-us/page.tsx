import type { Metadata } from 'next';
import { Closing } from '@/components/sections/Closing';
import { CreamHero } from '@/components/sections/CreamHero';
import { Partners } from '@/components/sections/Partners';
import { Promises } from '@/components/sections/Promises';
import { Purpose } from '@/components/sections/Purpose';
import { Quote } from '@/components/sections/Quote';
import { Story } from '@/components/sections/Story';
import { Timeline } from '@/components/sections/Timeline';
import { aboutUs as page } from '@/content/pages/about-us';

export const metadata: Metadata = page.meta;

export default function Page() {
  return (
    <>
      <CreamHero content={page.hero} />
      <Story content={page.story} />
      <Purpose items={page.purpose} />
      <Promises content={page.promises} />
      <Quote content={page.quote} />
      <Timeline content={page.timeline} />
      <Partners content={page.partners} />
      <Closing content={page.closing} />
    </>
  );
}
