import { Reveal } from '@/components/motion/Reveal';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { Eyebrow } from '@/components/ui/Eyebrow';
import type { PromisesContent } from '@/content/types';
import styles from './Promises.module.css';

/** Numbered values in three columns. */
export function Promises({ content }: { content: PromisesContent }) {
  return (
    <section className={`frame ${styles.promises}`} data-white="">
      <Reveal>
        <Eyebrow plain>{content.eyebrow}</Eyebrow>
      </Reveal>
      <SplitHeading className={`heading ${styles.title}`}>{content.title}</SplitHeading>
      <Reveal as="ul" stagger className={styles.items}>
        {content.items.map((item, i) => (
          <li key={item.title}>
            <span className={styles.number} aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </li>
        ))}
      </Reveal>
    </section>
  );
}
