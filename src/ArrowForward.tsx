import styles from './styles.module.css';

export default function ArrowForward({
  slots = [],
  color = 'currentColor',
}: {
  slots?: string[];
  color?: string;
}) {
  void slots;
  return (
    <div
      className={styles['div-2']}
      style={{
        backgroundColor: 'transparent',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color,
      }}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M5 12H19M19 12L13 6M19 12L13 18"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
