import styles from './styles.module.css';

export default function ArrowUpRight({ slots = [] }: { slots?: string[] }) {
  void slots;
  return (
    <div className={`${styles['svg']} kudi-upright-icon`}>
      <svg
        role="presentation"
        viewBox="0 0 24 24"
        width="100%"
        height="100%"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M 7 7 L 17 7 L 17 17"
          stroke="rgb(0, 0, 0)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 7 17 L 17 7"
          stroke="rgb(0, 0, 0)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
