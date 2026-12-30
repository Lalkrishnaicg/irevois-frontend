import type { IconName } from '@/components/ui/Icon';

/** A link. Leave `href` out until the page exists: it then renders as plain text, not a dead link. */
export type LinkItem = { label: string; href?: string };

export type ImageItem = { src: string; alt: string };

export type HeroContent = {
  eyebrow: string;
  title: string;
  text: string;
  primary: LinkItem;
  secondary?: LinkItem;
  pillars?: { title: string; text: string }[];
};

export type AboutContent = {
  eyebrow: string;
  title: string;
  image: ImageItem;
  /** The first letter of the first paragraph becomes the drop cap. */
  paragraphs: [string, string];
  stats: { value: number; suffix: string; label: string }[];
};

/** Use \n in a title to force a line break. */
export type ServiceItem = { icon: IconName; title: string; text: string };
export type ServicesContent = { eyebrow: string; title: string; text: string; items: ServiceItem[] };

/** Without an `image` the region shows the rosette plate. */
export type RegionItem = { name: string; image?: ImageItem; programmes: { nation: string; route: string }[] };
export type ProgrammesContent = { eyebrow: string; title: string; text: string; regions: RegionItem[] };

export type StepItem = { number: string; icon: IconName; title: string; text: string };
export type JourneyContent = { eyebrow: string; title: string; text: string; steps: StepItem[] };

export type QuoteContent = { quote: string; author: string };
export type ValueItem = { icon: IconName; title: string; text: string };

export type BlogItem = { topic: string; date: string; title: string; image: ImageItem; href?: string };
export type BlogsContent = { eyebrow: string; title: string; items: BlogItem[]; more?: LinkItem };

export type CtaContent = {
  eyebrow: string;
  title: string;
  text: string;
  button: LinkItem;
  images: ImageItem[];
};

export type StoryContent = Omit<AboutContent, 'paragraphs'> & { paragraphs: string[] };

export type PurposeItem = { eyebrow: string; title: string; text: string };

export type PromisesContent = { eyebrow: string; title: string; items: { title: string; text: string }[] };

/** The timeline is laid out for four milestones, alternating below and above the line. */
export type TimelineContent = { eyebrow: string; title: string; items: { year: string; title: string; text: string }[] };

export type PartnersContent = {
  eyebrow: string;
  title: string;
  text: string;
  people: { name: string; role: string; image: ImageItem }[];
};

export type ClosingContent = { eyebrow: string; title: string; text: string; button: LinkItem };

export type ContactContent = {
  eyebrow: string;
  title: string;
  text: string;
  form: {
    title: string;
    /** Enquiries are addressed here. */
    email: string;
    interests: string[];
    meetings: string[];
    button: string;
    /** Shown after the button is pressed, followed by the address above. */
    note: string;
  };
  details: { title: string; items: { label: string; lines: string[] }[] };
};

/** `place` is what the map searches for: an address, or a city. */
export type VisitContent = { eyebrow: string; title: string; place: string };

/** The parts an article is written with. Headings also fill the "In this article" menu. */
export type ArticleBlock =
  | { type: 'heading'; text: string }
  | { type: 'text'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'quote'; text: string };

/** `slug` is the address of the article: /blog/<slug>. Every article needs its own. */
export type ArticleItem = {
  slug: string;
  topic: string;
  date: string;
  title: string;
  text: string;
  image: ImageItem;
  body: ArticleBlock[];
};
/** `slug` is the address: /<slug>. It must not match another page. `draft` keeps the page out of search engines and shows a notice on it. */
export type PolicyItem = { slug: string; title: string; text: string; updated: string; draft?: boolean; body: ArticleBlock[] };

export type JournalContent = {
  eyebrow: string;
  title: string;
  text: string;
  featured: ArticleItem & { button: string };
};

export type PageMeta = { title: string; description: string };
