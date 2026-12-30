import { Suspense } from 'react';
import { Reveal } from '@/components/motion/Reveal';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { Eyebrow } from '@/components/ui/Eyebrow';
import type { ContactContent } from '@/content/types';
import styles from './Contact.module.css';
import { EnquiryForm, EnquiryFormFromLink } from './EnquiryForm';

/** Opening of the contact page: the enquiry form beside the ways to reach the house. */
export function Contact({ content }: { content: ContactContent }) {
  const { details } = content;
  return (
    <section className={`frame ${styles.contact}`} data-white="" data-bare-header="">
      <Reveal>
        <Eyebrow className={styles.eyebrow}>{content.eyebrow}</Eyebrow>
      </Reveal>
      <SplitHeading as="h1" on="load" className={`heading ${styles.title}`}>
        {content.title}
      </SplitHeading>
      <Reveal as="p" className={styles.text}>
        {content.text}
      </Reveal>
      <div className={styles.columns}>
        <Reveal>
          <Suspense fallback={<EnquiryForm content={content.form} />}>
            <EnquiryFormFromLink content={content.form} />
          </Suspense>
        </Reveal>
        <Reveal className={styles.details}>
          <h2>{details.title}</h2>
          <dl>
            {details.items.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                {item.lines.map((line) => (
                  <dd key={line}>{line}</dd>
                ))}
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
