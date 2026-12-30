import { closing } from '../shared/closing';
import type { ArticleBlock, ArticleItem, JournalContent, PageMeta } from '../types';

const meta: PageMeta = {
  title: 'Blog — Irévois',
  description: 'Considered perspectives on citizenship, residency and the quiet architecture of an international life.',
};

// DRAFT: titles, texts and pictures on this page are placeholders from the design.
// The pictures carry the logo of another company, "Irish Expert": replace them all before launch.
const body: ArticleBlock[] = [
  { type: 'text', text: '[Opening paragraph. Say who this article is for and the question it answers, in three or four plain sentences. A reader should know by the end of it whether to carry on.]' },
  { type: 'text', text: '[Second paragraph. Set the scene: what has changed, or what families most often ask about this subject, and why it matters now.]' },
  { type: 'heading', text: '[First key point]' },
  { type: 'text', text: '[Explain the first point here. Keep paragraphs to four or five lines, so they stay comfortable to read on a phone.]' },
  { type: 'text', text: '[Add an example, or the detail a family would need in order to act on it.]' },
  { type: 'heading', text: '[What to prepare]' },
  { type: 'text', text: '[One sentence to introduce the list.]' },
  { type: 'list', items: ['[First item, such as a document or a decision]', '[Second item]', '[Third item]', '[Fourth item]'] },
  { type: 'quote', text: '[A single sentence worth remembering, taken from the article.]' },
  { type: 'heading', text: '[Timing and next steps]' },
  { type: 'text', text: '[Explain how long things take and what happens first. Check every figure and date against the latest official guidance.]' },
  { type: 'text', text: '[Closing paragraph. Bring the reader back to the question from the opening, and answer it.]' },
];
const placeholder = {
  body,
  topic: 'Citizenship',
  date: '06 Jan 2026',
  title: '[Featured article title that speaks to the family]',
  text: 'A short, considered introduction to the featured piece, two or three lines long.',
};

const journal: JournalContent = {
  eyebrow: '— Latest blogs',
  title: 'Notes from the maison.',
  text: 'Considered perspectives on citizenship, residency and the quiet architecture of an international life.',
  featured: {
    ...placeholder,
    slug: 'featured-article',
    button: 'Read the article',
    image: { src: '/images/article-featured.jpg', alt: 'A folder of documents and a passport beside a set of house keys' },
  },
};

const pictures = [
  { src: '/images/article-1.jpg', alt: 'A man with a briefcase in front of the Vienna State Opera' },
  { src: '/images/article-2.jpg', alt: 'A passport, a clock and coins in front of the Samuel Beckett Bridge in Dublin' },
  { src: '/images/article-3.jpg', alt: 'A red illustration of a river and bridge at dusk' },
  { src: '/images/article-4.jpg', alt: 'A man reading a letter at his desk' },
  { src: '/images/article-5.jpg', alt: 'A man walking beside the river in Dublin' },
  { src: '/images/article-6.jpg', alt: 'A couple with suitcases looking at a passport in an airport' },
];

// Three pages of placeholders. List the real articles here, newest first: six show on each page,
// and the page numbers follow by themselves (they disappear when everything fits on one page).
const articles: ArticleItem[] = [...pictures, ...pictures, ...pictures].map((image, i) => ({ ...placeholder, slug: `article-${i + 1}`, image }));

export const blogPage = { meta, journal, articles, closing };

/** Every article that has a page, the featured one first. */
export const allArticles: ArticleItem[] = [journal.featured, ...articles];
