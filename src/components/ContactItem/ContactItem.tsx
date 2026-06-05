import type { ReactNode } from 'react';
import styles from './ContactItem.module.css';

interface ContactItemProps {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}

export default function ContactItem({ icon, label, children }: ContactItemProps) {
  return (
    <div className={styles.item}>
      <span className={styles.iconWrap} aria-hidden="true">
        {icon}
      </span>
      <div className={styles.content}>
        <span className={styles.label}>{label}</span>
        <div className={styles.value}>{children}</div>
      </div>
    </div>
  );
}
