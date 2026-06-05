import styles from './PortraitMockup.module.css';

export default function PortraitMockup() {
  return (
    <div className={styles.portrait}>
      <div className={styles.innerPhoto}></div>
      <div className={styles.caption}>Dr. Leonardo Valin</div>
    </div>
  );
}
