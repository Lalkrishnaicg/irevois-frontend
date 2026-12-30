import type { BlogsContent } from '../types';

export const blogs: BlogsContent = {
  eyebrow: 'V · Le journal',
  title: 'Latest Blogs',
  // DRAFT: titles, dates and pictures are stand-ins until the real articles are ready.
  // Add `href` to an item once its article page exists.
  items: [
    {
      topic: 'Citizenship',
      title: 'Citizenship or residency: which should come first?',
      date: '06 Jan 2026',
      image: { src: '/images/blog-1.jpg', alt: 'A doctor and a nurse looking at a laptop together' },
    },
    {
      topic: 'Residence',
      title: 'What to prepare before you apply for residency',
      date: '06 Jan 2026',
      image: { src: '/images/blog-2.jpg', alt: 'Colleagues discussing a chart on a laptop screen' },
    },
    {
      topic: 'Private clients',
      title: 'Planning a second home for the whole family',
      date: '06 Jan 2026',
      image: { src: '/images/blog-3.jpg', alt: 'SOC 2 Type II Certified' },
    },
  ],
  more: { label: 'View More', href: '/blog' },
};
