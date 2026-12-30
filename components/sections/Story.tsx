import { CountUp } from '@/components/motion/CountUp';
import { ImageReveal } from '@/components/motion/ImageReveal';
import { Reveal } from '@/components/motion/Reveal';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { Eyebrow } from '@/components/ui/Eyebrow';
import type { StoryContent } from '@/content/types';
import styles from './Story.module.css';

/** Tall photo beside the story of the house and its figures. */
export function Story({ content }: { content: StoryContent }) {
  return (
    <section className={`frame ${styles.story}`} data-white="">
      <ImageReveal image={content.image} sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 534px" className={styles.image} />
      <div className={styles.copy}>
        <Reveal>
          <Eyebrow className={styles.eyebrow}>{content.eyebrow}</Eyebrow>
        </Reveal>
        <SplitHeading className="heading">{content.title}</SplitHeading>
        <Reveal className={styles.text}>
          {content.paragraphs.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </Reveal>
        <Reveal stagger className={styles.stats}>
          {content.stats.map((stat) => (
            <div key={stat.label}>
              <CountUp value={stat.value} suffix={stat.suffix} className={styles.number} />
              <p>{stat.label}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
