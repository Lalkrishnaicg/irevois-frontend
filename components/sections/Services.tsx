import { DrawIcon } from '@/components/motion/DrawIcon';
import { Reveal } from '@/components/motion/Reveal';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { Eyebrow } from '@/components/ui/Eyebrow';
import type { ServicesContent } from '@/content/types';
import styles from './Services.module.css';

export function Services({ content }: { content: ServicesContent }) {
  return (
    <section className={`frame ${styles.services}`} data-white="">
      <Reveal>
        <Eyebrow>{content.eyebrow}</Eyebrow>
      </Reveal>
      <SplitHeading className={`heading ${styles.title}`}>{content.title}</SplitHeading>
      <Reveal as="p" className={styles.text}>
        {content.text}
      </Reveal>
      <ul className={`swipe ${styles.grid}`}>
        {content.items.map((item, i) => (
          <li key={item.title}>
            <DrawIcon name={item.icon} className={`${styles.icon} ${styles[item.icon]}`} />
            <Reveal delay={(i % 3) * 0.1}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
