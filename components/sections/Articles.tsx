import Link from 'next/link';
import { ArticleCard } from '@/components/ui/ArticleCard';
import { Icon } from '@/components/ui/Icon';
import type { ArticleItem } from '@/content/types';
import styles from './Articles.module.css';

const PER_PAGE = 6;

type Props = { items: ArticleItem[]; page: number; path: string };

/** Article teasers, six to a page. The page number lives in the address, so every page can be linked to. */
export function Articles({ items, page, path }: Props) {
  const last = Math.max(1, Math.ceil(items.length / PER_PAGE));
  const current = Number.isInteger(page) ? Math.min(Math.max(page, 1), last) : 1;
  const shown = items.slice((current - 1) * PER_PAGE, current * PER_PAGE);
  const href = (number: number) => `${path}${number > 1 ? `?page=${number}` : ''}#articles`;

  return (
    <section id="articles" className={`frame ${styles.articles}`} data-white="">
      <h2 className="sr-only">All articles</h2>
      <ul key={current} className={styles.grid}>
        {shown.map((item, i) => (
          <li key={item.slug}>
            <ArticleCard article={item} delay={(i % 3) * 0.1} />
          </li>
        ))}
      </ul>
      {last > 1 && (
        <nav aria-label="Article pages" className={styles.pages}>
          {Array.from({ length: last }, (_, i) => i + 1).map((number) => (
            <Link key={number} href={href(number)} aria-label={`Page ${number}`} aria-current={number === current ? 'page' : undefined}>
              {String(number).padStart(2, '0')}
            </Link>
          ))}
          {current < last && (
            <Link href={href(current + 1)} className={styles.next}>
              Next <Icon name="arrow" />
            </Link>
          )}
        </nav>
      )}
    </section>
  );
}
