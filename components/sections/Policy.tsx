import Link from 'next/link';
import { Reveal } from '@/components/motion/Reveal';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { ReadingLayout } from '@/components/ui/ReadingLayout';
import type { PolicyItem } from '@/content/types';
import styles from './Policy.module.css';

/** One legal page, with links to the others. */
export function Policy({ policy, others }: { policy: PolicyItem; others: PolicyItem[] }) {
  return (
    <article className={`frame ${styles.policy}`} data-bare-header="">
      <header>
        <Reveal>
          <Eyebrow className={styles.eyebrow}>{`Legal · Last updated ${policy.updated}`}</Eyebrow>
        </Reveal>
        <SplitHeading as="h1" on="load" className="heading">
          {policy.title}
        </SplitHeading>
        <Reveal as="p" className={styles.text}>
          {policy.text}
        </Reveal>
        {policy.draft && (
          <p className={styles.draft}>
            <strong>Draft template.</strong> Complete the parts in [brackets] and have a lawyer review the text before it is published.
          </p>
        )}
      </header>
      <ReadingLayout
        body={policy.body}
        label="On this page"
        aside={
          <nav aria-labelledby="other-policies" className={styles.others}>
            <p id="other-policies">Other policies</p>
            <ul>
              {others.map((item) => (
                <li key={item.slug}>
                  <Link href={`/${item.slug}`}>{item.title}</Link>
                </li>
              ))}
            </ul>
          </nav>
        }
      />
    </article>
  );
}
