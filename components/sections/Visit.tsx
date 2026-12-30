import { Reveal } from '@/components/motion/Reveal';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { Eyebrow } from '@/components/ui/Eyebrow';
import type { VisitContent } from '@/content/types';
import styles from './Visit.module.css';

/** Where to find the house, on a live Google map. */
export function Visit({ content }: { content: VisitContent }) {
  return (
    <section className={`frame ${styles.visit}`} data-white="">
      <Reveal>
        <Eyebrow className={styles.eyebrow}>{content.eyebrow}</Eyebrow>
      </Reveal>
      <SplitHeading className="heading">{content.title}</SplitHeading>
      <iframe
        className={styles.map}
        src={`https://www.google.com/maps?q=${encodeURIComponent(content.place)}&z=13&hl=en&output=embed`}
        title={`Map of ${content.place}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </section>
  );
}
