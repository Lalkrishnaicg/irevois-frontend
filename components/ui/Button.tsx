import type { LinkItem } from '@/content/types';
import { Icon, type IconName } from './Icon';
import { SmartLink } from './SmartLink';
import styles from './Button.module.css';

type Props = {
  link: LinkItem;
  variant?: 'solid' | 'outline' | 'light';
  iconBefore?: IconName;
  iconAfter?: IconName;
  className?: string;
};

export function Button({ link, variant = 'solid', iconBefore, iconAfter, className = '' }: Props) {
  return (
    <SmartLink href={link.href} className={`${styles.button} ${styles[variant]} ${className}`}>
      {iconBefore && <Icon name={iconBefore} />}
      <span>{link.label}</span>
      {iconAfter && <Icon name={iconAfter} />}
    </SmartLink>
  );
}

/** The same button, for sending a form. */
export function SubmitButton({ children }: { children: string }) {
  return (
    <button type="submit" className={`${styles.button} ${styles.solid}`}>
      <span>{children}</span>
    </button>
  );
}
