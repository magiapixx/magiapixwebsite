import styles from './styles.module.css';
import ArrowForward from './ArrowForward';

export default function UniversalButton({ slots = [] }: { slots?: string[] }) {
  return (
    <a className={`${styles['mobile']} kudi-arrow-link`} href="./about">
      <div className={styles['div']}>
        <p className={styles['p']}>{slots[0] ?? 'Read more'}</p>
      </div>
      <div className="kudi-arrow-icon">
        <ArrowForward color="#000000" />
      </div>
    </a>
  );
}
