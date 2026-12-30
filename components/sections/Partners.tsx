import { ImageReveal } from '@/components/motion/ImageReveal';
import { Reveal } from '@/components/motion/Reveal';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { Eyebrow } from '@/components/ui/Eyebrow';
import type { PartnersContent } from '@/content/types';
import styles from './Partners.module.css';

/** The partners, with their portraits staggered beside the heading. */
export function Partners({ content }: { content: PartnersContent }) {
  return (
    <section id="partners" className={`frame ${styles.partners}`} data-white="">
      <div className={styles.copy}>
        <Reveal>
          <Eyebrow plain className={styles.eyebrow}>
            {content.eyebrow}
          </Eyebrow>
        </Reveal>
        <SplitHeading className="heading">{content.title}</SplitHeading>
        <Reveal as="p" className={styles.text}>
          {content.text}
        </Reveal>
      </div>
      <ul className={`swipe ${styles.people}`}>
        {content.people.map((person, i) => (
          <li key={person.role}>
            <ImageReveal image={person.image} sizes="(max-width: 767px) 80vw, (max-width: 1199px) 33vw, 223px" className={styles.image} delay={i * 0.1} />
            <Reveal delay={i * 0.1}>
              <h3>{person.name}</h3>
              <p className={styles.role}>{person.role}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
