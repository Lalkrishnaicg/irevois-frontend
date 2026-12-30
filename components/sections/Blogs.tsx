import { ImageReveal } from '@/components/motion/ImageReveal';
import { Reveal } from '@/components/motion/Reveal';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { SmartLink } from '@/components/ui/SmartLink';
import type { BlogsContent } from '@/content/types';
import styles from './Blogs.module.css';

export function Blogs({ content }: { content: BlogsContent }) {
  return (
    <section className={`frame ${styles.blogs}`} data-white="">
      {content.title && (
        <div className={styles.header}>
          <Reveal>
            <Eyebrow className={styles.eyebrow}>{content.eyebrow}</Eyebrow>
          </Reveal>
          <SplitHeading className="heading">{content.title}</SplitHeading>
        </div>
      )}
      <ul className={`swipe ${styles.grid}`}>
        {content.items.map((item, i) => (
          <li key={i}>
            <SmartLink href={item.href} className={styles.card}>
              <ImageReveal image={item.image} sizes="(max-width: 767px) 80vw, 401px" className={styles.image} delay={i * 0.14} />
              <Reveal className={styles.copy} delay={0.3 + i * 0.14}>
                <p>
                  {item.topic} · {item.date}
                </p>
                <h3>{item.title}</h3>
              </Reveal>
            </SmartLink>
          </li>
        ))}
      </ul>
      {content.more && (
        <Reveal className={styles.more}>
          <Button link={content.more} variant="outline" iconAfter="arrow" />
        </Reveal>
      )}
    </section>
  );
}
