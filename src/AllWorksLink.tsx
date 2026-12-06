import styles from './styles.module.css';

export default function AllWorksLink({ slots = [] }: { slots?: string[] }) {
  return (
    <a className={`${styles['default']} kudi-arrow-link`} href="./work">
      <div className={styles['div-3']}>
        <h1 className={styles['h1']}>{slots[0] ?? 'View all works'}</h1>
      </div>
      <div className={`${styles['div-4']} kudi-arrow-icon`}>
        <div className={styles['div-5']}>
          <svg
            className={styles['svg-2']}
            viewBox="0 0 48 48"
            width="100%"
            height="100%"
            aria-hidden="true"
          >
            <path
              d="M 24 0 L 19.77 4.23 L 36.51 21 L 0 21 L 0 27 L 36.51 27 L 19.77 43.77 L 24 48 L 48 24 Z"
              fill="currentColor"
            />
          </svg>
        </div>
      </div>
    </a>
  );
}
