import Link from 'next/link';
import { CLINIC } from '@/config/site';
import styles from './Brand.module.css';

interface BrandProps {
  onClick?: () => void;
  className?: string;
}

export default function Brand({ onClick, className }: BrandProps) {
  return (
    <Link
      href="/"
      className={`${styles.brandLink} ${className ?? ''}`}
      onClick={onClick}
    >
      <span className={styles.brandName}>{CLINIC.name}</span>
      <span className={styles.brandTagline}>{CLINIC.tagline}</span>
    </Link>
  );
}
