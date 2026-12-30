import { Reveal } from '@/components/motion/Reveal';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { Eyebrow } from '@/components/ui/Eyebrow';
import type { PurposeItem } from '@/content/types';
import styles from './Purpose.module.css';

/** Mission and vision, side by side on the dark panel. */
export function Purpose({ items }: { items: PurposeItem[] }) {
  return (
    <section className={styles.purpose} data-dark="">
      <div className={`frame ${styles.grid}`}>
        {items.map((item) => (
          <div key={item.eyebrow} className={styles.item}>
            <Reveal>
              <Eyebrow plain className={styles.eyebrow}>
                {item.eyebrow}
              </Eyebrow>
            </Reveal>
            <SplitHeading className="heading">{item.title}</SplitHeading>
            <Reveal as="p" className={styles.text}>
              {item.text}
            </Reveal>
          </div>
        ))}
      </div>
    </section>
  );
}
