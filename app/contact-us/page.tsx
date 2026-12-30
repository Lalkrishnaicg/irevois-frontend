import type { Metadata } from 'next';
import { Closing } from '@/components/sections/Closing';
import { Contact } from '@/components/sections/Contact';
import { Visit } from '@/components/sections/Visit';
import { contactUs as page } from '@/content/pages/contact-us';

export const metadata: Metadata = page.meta;

export default function Page() {
  return (
    <>
      <Contact content={page.contact} />
      <Visit content={page.visit} />
      <Closing content={page.closing} />
    </>
  );
}
