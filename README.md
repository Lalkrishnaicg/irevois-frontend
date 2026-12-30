# Irévois website

Next.js (App Router), TypeScript, CSS Modules and GSAP. Needs Node 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Where to change things

| To change | Open |
| --- | --- |
| Menu, footer, address, email, social links, WhatsApp chat (number, greeting, topics) | `content/site.ts` |
| Text of one page | `content/pages/<page>.ts` |
| Text used on several pages (services, programmes, steps, quote, blogs, call to action) | `content/shared/` |
| Colours, fonts, text sizes | `app/tokens.css` |
| Small off-grid positions copied from the design | `app/design-offsets.css` (set a value to 0 to align it) |
| Photos | `public/images/` (keep the file name, or change `src` in the content file) |
| Animation speed and trigger point | `lib/gsap.ts` |

A link without `href` shows as plain text. Add `href` once its page exists.
Search the content folder for `DRAFT` to find copy that was not in the design.

To give one page its own version of a shared section, spread it in that page's content file:

```ts
const services = { ...sharedServices, title: 'A different title' };
```

## Structure

```
app/                  routes, one folder per page
components/sections/  Hero, About, Services, Programmes, Journey, Quote, Blogs, Cta,
                      CreamHero, Story, Purpose, Promises, Timeline, Partners, Closing,
                      Contact, EnquiryForm, Visit, Journal, Articles, Article, MoreArticles
components/ui/        Button, Eyebrow, Icon, Logo, Rosette, Seal, SmartLink
components/motion/    Reveal, SplitHeading, ImageReveal, DrawIcon, CountUp, ScrubQuote
components/layout/    Header, Footer
content/              all text, separate from the code
```

## New article

Add it to `articles` in `content/pages/blog.ts` with its own `slug`: its page, its card and the page numbers follow.
The `body` is a list of headings, texts, lists and quotes.

## Legal pages

The texts are in `content/pages/legal.ts`. They are templates: complete the `[brackets]`, have them reviewed, then remove `draft`.

## New page

1. Copy a file in `content/pages/` and edit it.
2. Copy a folder in `app/`, point its import to the new content file and pick the sections.
3. Add the link in `content/site.ts`.

Animations are off for visitors who ask their device for reduced motion.
