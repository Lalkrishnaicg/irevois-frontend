import { DrawIcon } from '@/components/motion/DrawIcon';
import { Reveal } from '@/components/motion/Reveal';
import { ScrubQuote } from '@/components/motion/ScrubQuote';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Seal } from '@/components/ui/Seal';
import type { QuoteContent, ValueItem } from '@/content/types';
import styles from './Quote.module.css';

type Props = {
  content: QuoteContent;
  values?: ValueItem[];
  /** Sets the quote on a full-width dark band, with the values on white below it. */
  band?: boolean;
};

/** Without `values` the quote stands alone, in a slightly tighter setting. */
export function Quote({ content, values, band }: Props) {
  const quote = (
    <>
      <Seal className={styles.seal} impact={band} />
      <figure>
        <ScrubQuote className={styles.text}>{content.quote}</ScrubQuote>
        <figcaption>
          <Eyebrow className={styles.author}>{content.author}</Eyebrow>
        </figcaption>
      </figure>
    </>
  );
  const list = values && (
    <ul className={styles.values}>
      {values.map((value, i) => (
        <li key={value.title}>
          <DrawIcon name={value.icon} className={`${styles.icon} ${styles[value.icon] ?? ''}`} />
          <Reveal className={styles.copy} delay={i * 0.1}>
            <h3>{value.title}</h3>
            <p>{value.text}</p>
          </Reveal>
        </li>
      ))}
    </ul>
  );

  if (band) {
    return (
      <>
        <section className={styles.band} data-dark="">
          <div className={`frame ${styles.quote} ${styles.alone}`}>{quote}</div>
        </section>
        {list && (
          <section className={`frame ${styles.quote} ${styles.apart}`} data-white="">
            {list}
          </section>
        )}
      </>
    );
  }
  return (
    <section className={`frame ${styles.quote} ${values ? '' : styles.alone}`} data-white="">
      {quote}
      {list}
    </section>
  );
}
