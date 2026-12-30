import { SplitHeading } from '@/components/motion/SplitHeading';
import { ArticleCard } from '@/components/ui/ArticleCard';
import { Button } from '@/components/ui/Button';
import type { ArticleItem } from '@/content/types';
import styles from './MoreArticles.module.css';

/** Three more articles at the end of one. */
export function MoreArticles({ items }: { items: ArticleItem[] }) {
  if (!items.length) return null;
  return (
    <section className={styles.more}>
      <div className={`frame ${styles.inner}`}>
        <div className={styles.header}>
          <SplitHeading className="heading">Continue reading</SplitHeading>
          <Button link={{ label: 'All blogs', href: '/blog' }} variant="outline" />
        </div>
        <ul className={`swipe ${styles.grid}`}>
          {items.map((item, i) => (
            <li key={item.slug}>
              <ArticleCard article={item} delay={i * 0.1} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
