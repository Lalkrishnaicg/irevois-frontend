import Link from 'next/link';
import type { ReactNode } from 'react';

type Props = { href?: string; className?: string; children: ReactNode; label?: string };

/** Picks the right element for a link: internal, external, or plain text while no `href` is set. */
export function SmartLink({ href, className, children, label }: Props) {
  if (!href) return <span className={className}>{children}</span>;
  if (href.startsWith('/')) {
    return (
      <Link href={href} className={className} aria-label={label}>
        {children}
      </Link>
    );
  }
  const external = href.startsWith('http');
  return (
    <a
      href={href}
      className={className}
      aria-label={label}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  );
}
