import Link from 'next/link';
import { ImageReveal } from '@/components/motion/ImageReveal';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Icon } from '@/components/ui/Icon';
import { ReadingLayout } from '@/components/ui/ReadingLayout';
import type { ArticleBlock, ArticleItem } from '@/content/types';
import styles from './Article.module.css';

const WORDS_PER_MINUTE = 200;

function minutes(body: ArticleBlock[]) {
  const words = body.flatMap((block) => (block.type === 'list' ? block.items : [block.text])).join(' ').split(/\s+/).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

/** One article: title and picture, then the text beside a menu of its headings. */
export function Article({ article }: { article: ArticleItem }) {
  return (
    <article className={`frame ${styles.article}`} data-bare-header="">
      <header className={styles.header}>
        <div>
          <Link href="/blog" className={styles.back}>
            <Icon name="arrow" /> All blogs
          </Link>
          <Eyebrow className={styles.eyebrow}>{`${article.topic} · ${article.date} · ${minutes(article.body)} min read`}</Eyebrow>
          <SplitHeading as="h1" on="load" className="heading">
            {article.title}
          </SplitHeading>
          <p className={styles.intro}>{article.text}</p>
        </div>
        <ImageReveal image={article.image} sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 582px" className={styles.image} />
      </header>

      <ReadingLayout body={article.body} label="In this article" />
    </article>
  );
}
