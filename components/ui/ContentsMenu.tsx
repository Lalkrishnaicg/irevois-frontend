'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './ReadingLayout.module.css';

/** How far below its resting place a heading already counts as being read, in pixels. */
const MARGIN = 70;

type Props = { label: string; headings: { id: string; text: string }[] };

/** Menu of the headings on a page. Marks the section being read. */
export function ContentsMenu({ label, headings }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState('');

  useEffect(() => {
    const targets = headings.flatMap(({ id }) => document.getElementById(id) ?? []);
    if (!targets.length) return;

    const update = () => {
      const page = document.documentElement;
      // Where a heading comes to rest after its link is clicked.
      const rest = parseFloat(getComputedStyle(page).scrollPaddingTop) + parseFloat(getComputedStyle(targets[0]).scrollMarginTop);
      const passed = targets.filter((target) => target.getBoundingClientRect().top <= rest + MARGIN);
      const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= page.scrollHeight - 2;
      setActive((atEnd ? targets.at(-1) : passed.at(-1))?.id ?? targets[0].id);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [headings]);

  // On short screens the menu scrolls by itself: keep the marked line in view.
  useEffect(() => {
    const side = ref.current?.parentElement;
    const link = ref.current?.querySelector('[aria-current]');
    if (!side || !link || side.scrollHeight <= side.clientHeight) return;
    const frame = side.getBoundingClientRect();
    const line = link.getBoundingClientRect();
    if (line.top < frame.top) side.scrollTop -= frame.top - line.top + 40;
    else if (line.bottom > frame.bottom) side.scrollTop += line.bottom - frame.bottom + 40;
  }, [active]);

  return (
    <nav ref={ref} aria-labelledby="contents" className={styles.contents}>
      <p id="contents">{label}</p>
      <ol>
        {headings.map((heading) => (
          <li key={heading.id}>
            <a href={`#${heading.id}`} aria-current={heading.id === active ? 'location' : undefined}>
              {heading.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
