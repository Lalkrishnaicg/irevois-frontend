import Link from 'next/link';
import { ImageReveal } from '@/components/motion/ImageReveal';
import { Reveal } from '@/components/motion/Reveal';
import type { ArticleItem } from '@/content/types';
import styles from './ArticleCard.module.css';

/** Teaser that links to an article. */
export function ArticleCard({ article, delay = 0 }: { article: ArticleItem; delay?: number }) {
  return (
    <Link href={`/blog/${article.slug}`} className={styles.card}>
      <ImageReveal image={article.image} sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 390px" className={styles.image} delay={delay} />
      <Reveal className={styles.copy} delay={0.2 + delay}>
        <p className={styles.meta}>
          {article.topic} · {article.date}
        </p>
        <h3>
          <span className="link">{article.title}</span>
        </h3>
        <p>{article.text}</p>
      </Reveal>
    </Link>
  );
}
