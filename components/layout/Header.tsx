'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Logo } from '@/components/ui/Logo';
import { SmartLink } from '@/components/ui/SmartLink';
import { site } from '@/content/site';
import styles from './Header.module.css';

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={styles.header}>
      <div className={styles.top}>
        <div className={`frame ${styles.topInner}`}>
          <p>{site.topBar.left}</p>
          <div className={styles.topRight}>
            <SmartLink href={site.topBar.offices.href} className={styles.offices}>
              {site.topBar.offices.label}
            </SmartLink>
            {site.topBar.languages.map((language, i) => (
              <span key={language.label} className={styles.language}>
                {i > 0 && <span aria-hidden="true">.</span>}
                <SmartLink href={language.href}>{language.label}</SmartLink>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.main}>
        <div className={`frame ${styles.mainInner}`}>
          <Link href="/" className={styles.logo} aria-label="Irévois home">
            <Logo />
          </Link>
          <button
            type="button"
            className={styles.toggle}
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
          </button>
          <div id="site-nav" className={`${styles.menu} ${open ? styles.open : ''}`}>
            <nav aria-label="Main">
              <ul className={styles.nav}>
                {site.nav.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href!} className="link" aria-current={pathname === item.href ? 'page' : undefined}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <Button link={site.headerButton} variant="outline" iconBefore="envelope" className={styles.button} />
          </div>
        </div>
      </div>
    </header>
  );
}
