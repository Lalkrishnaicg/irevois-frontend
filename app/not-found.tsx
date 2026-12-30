import { Hero } from '@/components/sections/Hero';

export default function NotFound() {
  return (
    <Hero
      content={{
        eyebrow: 'Page not found',
        title: 'This page does not exist.',
        text: 'The address may have changed. Return to the home page, or write to us from the consultation page.',
        primary: { label: 'Back to the home page', href: '/' },
        secondary: { label: 'Private consultation', href: '/contact-us' },
      }}
    />
  );
}
