import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import styles from './styles.module.css';
import { useTextAnimation } from './TextAnimationContext';

export default function AllWorksLink({ slots = [] }: { slots?: string[] }) {
  const [hovered, setHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { interactivePreset } = useTextAnimation();
  const label = slots[0] ?? 'View all works';
  const transition = {
    duration: prefersReducedMotion ? 0 : interactivePreset.durationSec,
    ease: interactivePreset.ease,
  };

  return (
    <a
      className={styles['all-works-link']}
      href="./work"
      aria-label={label}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      <span className={styles['all-works-viewport']}>
        <motion.span
          className={styles['all-works-arrow']}
          aria-hidden="true"
          animate={{ y: hovered ? '-100%' : '0%' }}
          transition={transition}
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              d="M4 20 20 4M5 4h15v15"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.span>
        <motion.span
          className={styles['all-works-label']}
          aria-hidden="true"
          animate={{ y: hovered ? '-100%' : '0%' }}
          transition={transition}
        >
          {label}
        </motion.span>
      </span>
    </a>
  );
}
