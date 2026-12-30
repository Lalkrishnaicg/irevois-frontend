import type { ReactNode } from 'react';
import { Reveal } from '@/components/motion/Reveal';
import type { ArticleBlock } from '@/content/types';
import { ContentsMenu } from './ContentsMenu';
import styles from './ReadingLayout.module.css';

function Block({ block, id }: { block: ArticleBlock; id: string }) {
  switch (block.type) {
    case 'heading':
      return <h2 id={id}>{block.text}</h2>;
    case 'list':
      return (
        <ul>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case 'quote':
      return <blockquote>{block.text}</blockquote>;
    default:
      return <p>{block.text}</p>;
  }
}

type Props = { body: ArticleBlock[]; label: string; /** Shown under the menu of headings. */ aside?: ReactNode };

/** Long text beside a menu of its headings. The menu stays in view on larger screens. */
export function ReadingLayout({ body, label, aside }: Props) {
  const blocks = body.map((block, i) => ({ block, id: `part-${i + 1}` }));
  const headings = blocks.flatMap(({ block, id }) => (block.type === 'heading' ? [{ id, text: block.text }] : []));

  return (
    <div className={styles.columns}>
      <div className={styles.side}>
        {headings.length > 1 && <ContentsMenu label={label} headings={headings} />}
        {aside}
      </div>
      <Reveal className={styles.body}>
        {blocks.map(({ block, id }) => (
          <Block key={id} block={block} id={id} />
        ))}
      </Reveal>
    </div>
  );
}
