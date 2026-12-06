import styles from './styles.module.css';
import ArrowForward from './ArrowForward';

export default function UniversalButton2({ slots = [] }: { slots?: string[] }) {
  return (
    <a className={`${styles['desktop-white']} kudi-arrow-link`} href="./contact">
      <div className={styles['div-15']}>
        <p className={styles['p-4']}>{slots[0] ?? 'Contact'}</p>
      </div>
      <div className="kudi-arrow-icon">
        <ArrowForward color="#ffffff" />
      </div>
    </a>
  );
}
