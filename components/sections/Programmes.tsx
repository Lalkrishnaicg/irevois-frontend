'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { Reveal } from '@/components/motion/Reveal';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Icon } from '@/components/ui/Icon';
import { Rosette } from '@/components/ui/Rosette';
import type { ProgrammesContent } from '@/content/types';
import { gsap, MOTION, useGSAP } from '@/lib/gsap';
import styles from './Programmes.module.css';

/** Portfolio of programmes: regions as tabs, their nations as a ledger beside a picture. Each nation opens the enquiry form. */
export function Programmes({ content }: { content: ProgrammesContent }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const ref = useRef<HTMLElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const changed = useRef(false);
  const region = content.regions[active];

  const select = (index: number) => {
    if (index === active) return;
    changed.current = true;
    setActive(index);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const last = content.regions.length - 1;
    const after = active === last ? 0 : active + 1;
    const before = active ? active - 1 : last;
    const next = { ArrowRight: after, ArrowDown: after, ArrowLeft: before, ArrowUp: before, Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    tabs.current[next]?.focus();
  };

  // Entrance, once per page view.
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: '[data-body]', start: 'top 78%', once: true } })
          .from('[data-tabs] > *', { autoAlpha: 0, y: 24, duration: 0.9, ease: 'power3.out', stagger: 0.08 })
          .from('[data-picture]', { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.3, ease: 'power4.inOut' }, 0.1)
          .from('[data-programme]', { autoAlpha: 0, y: 24, duration: 0.8, ease: 'power3.out', stagger: 0.08 }, 0.5);
      });
    },
    { scope: ref },
  );

  // Swap when another region is chosen.
  useGSAP(
    () => {
      if (!changed.current) return;
      gsap.matchMedia().add(MOTION, () => {
        gsap.fromTo('[data-programme]', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.05 });
        gsap.fromTo('[data-plate]', { autoAlpha: 0, scale: 1.06 }, { autoAlpha: 1, scale: 1, duration: 0.9, ease: 'power3.out' });
      });
    },
    { scope: ref, dependencies: [active] },
  );

  return (
    <section ref={ref} className={styles.programmes}>
      <div className={`frame ${styles.inner}`}>
        <header className={styles.header}>
          <div>
            <Reveal>
              <Eyebrow className={styles.eyebrow}>{content.eyebrow}</Eyebrow>
            </Reveal>
            <SplitHeading className={`heading ${styles.title}`}>{content.title}</SplitHeading>
          </div>
          <Reveal as="p" className={styles.intro}>
            {content.text}
          </Reveal>
        </header>

        <div data-body>
          <div role="tablist" aria-label="Regions" className={styles.tabs} data-tabs onKeyDown={onKeyDown}>
            {content.regions.map((item, i) => (
              <button
                key={item.name}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${id}-tab-${i}`}
                aria-selected={i === active}
                aria-controls={`${id}-panel`}
                tabIndex={i === active ? 0 : -1}
                className={styles.tab}
                onClick={() => select(i)}
              >
                {item.name}
              </button>
            ))}
          </div>
          <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`} className={styles.panel}>
            <div className={styles.picture} data-picture>
              <div key={region.name} className={styles.plate} data-plate>
                {region.image ? (
                  <Image src={region.image.src} alt={region.image.alt} fill sizes="(max-width: 767px) 100vw, (max-width: 1199px) 40vw, 440px" quality={90} />
                ) : (
                  <Rosette className={styles.rosette} />
                )}
              </div>
            </div>
            <ul className={styles.list}>
              {region.programmes.map((programme) => (
                <li key={programme.nation} data-programme>
                  <Link href={`/contact-us?programme=${encodeURIComponent(programme.nation)}#enquiry`}>
                    <h3>
                      <span className="sr-only">Enquire about </span>
                      {programme.nation}
                    </h3>
                    <p>{programme.route}</p>
                    <Icon name="arrow" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
