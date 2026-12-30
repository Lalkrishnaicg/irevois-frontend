import styles from './Eyebrow.module.css';

type Props = { children: string; dash?: boolean; plain?: boolean; className?: string };

/** Small label above a heading. `dash` adds the hero rule, `plain` keeps sentence case. */
export function Eyebrow({ children, dash, plain, className = '' }: Props) {
  if (!children) return null;
  return (
    <p className={`${styles.eyebrow} ${dash ? styles.dash : ''} ${plain ? styles.plain : ''} ${className}`}>
      {children}
    </p>
  );
}
