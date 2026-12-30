import { Reveal } from '@/components/motion/Reveal';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import type { ClosingContent } from '@/content/types';
import styles from './Closing.module.css';

/** Dark invitation that runs straight into the footer. Use it as the last section of a page. */
export function Closing({ content }: { content: ClosingContent }) {
  return (
    <section className={styles.closing} data-dark="" data-closing="">
      <div className={`frame ${styles.inner}`}>
        <div>
          <Reveal>
            <Eyebrow className={styles.eyebrow}>{content.eyebrow}</Eyebrow>
          </Reveal>
          <SplitHeading className="heading">{content.title}</SplitHeading>
          <Reveal as="p" className={styles.text}>
            {content.text}
          </Reveal>
        </div>
        <Button link={content.button} variant="light" className={styles.button} />
      </div>
    </section>
  );
}
