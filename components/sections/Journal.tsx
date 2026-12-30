import { ImageReveal } from '@/components/motion/ImageReveal';
import { Reveal } from '@/components/motion/Reveal';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import type { JournalContent } from '@/content/types';
import styles from './Journal.module.css';

/** Opening of the blog page, with the featured article. */
export function Journal({ content }: { content: JournalContent }) {
  const { featured } = content;
  return (
    <section className={`frame ${styles.journal}`} data-white="" data-bare-header="">
      <Reveal>
        <Eyebrow className={styles.eyebrow}>{content.eyebrow}</Eyebrow>
      </Reveal>
      <SplitHeading as="h1" on="load" className="heading">
        {content.title}
      </SplitHeading>
      <Reveal as="p" className={styles.text}>
        {content.text}
      </Reveal>

      <article className={styles.featured}>
        <ImageReveal image={featured.image} sizes="(max-width: 767px) 100vw, (max-width: 1199px) 50vw, 582px" className={styles.image} />
        <div>
          <Reveal>
            <Eyebrow className={styles.eyebrow}>{`Featured · ${featured.topic} · ${featured.date}`}</Eyebrow>
          </Reveal>
          <SplitHeading className="heading">{featured.title}</SplitHeading>
          <Reveal className={styles.after}>
            <p>{featured.text}</p>
            <Button link={{ label: featured.button, href: `/blog/${featured.slug}` }} />
          </Reveal>
        </div>
      </article>
    </section>
  );
}
