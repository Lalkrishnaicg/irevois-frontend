import Link from 'next/link';
import { Reveal } from '@/components/motion/Reveal';
import { Icon } from '@/components/ui/Icon';
import { Logo } from '@/components/ui/Logo';
import { SmartLink } from '@/components/ui/SmartLink';
import { site } from '@/content/site';
import styles from './Footer.module.css';

export function Footer() {
  const { contact, social } = site;
  return (
    <footer className={styles.footer} data-dark="">
      <div className={`frame ${styles.inner}`}>
        <Reveal className={styles.brand}>
          <Link href="/" aria-label="Irévois home" className={styles.logo}>
            <Logo inverse />
          </Link>
          <h2 className={styles.title}>{contact.title}</h2>
          <address className={styles.contact}>
            <p>
              <Icon name="pin" />
              <span>{contact.address}</span>
            </p>
            <p>
              <Icon name="clock" />
              <span>{contact.hours}</span>
            </p>
            <p>
              <Icon name="mail" />
              <a href={`mailto:${contact.email}`} className="link">
                {contact.email}
              </a>
            </p>
          </address>
          <h2 className={styles.follow}>{social.title}</h2>
          <ul className={styles.social}>
            {social.links.map((item) => (
              <li key={item.label}>
                <SmartLink href={item.href} label={item.label}>
                  <Icon name={item.icon} />
                </SmartLink>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal stagger className={styles.columns}>
          {site.footerColumns.map((column) => (
            <div key={column.title} className={column.muted ? styles.muted : ''}>
              <h2 className={styles.title}>{column.title}</h2>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <SmartLink href={link.href} className="link">
                      {link.label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>

        <div className={styles.bottom}>
          <p>{site.copyright}</p>
          <ul>
            {site.legalLinks.map((link, i) => (
              <li key={i}>
                <SmartLink href={link.href} className="link">
                  {link.label}
                </SmartLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
