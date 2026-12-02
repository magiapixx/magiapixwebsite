import { motion } from 'motion/react';
import styles from './styles.module.css';
import { useMenu } from './MenuContext';

export default function MenuDots({ slots = [] }: { slots?: string[] }) {
  void slots;
  const { isOpen, toggleMenu } = useMenu();

  return (
    <motion.button
      type="button"
      onClick={toggleMenu}
      aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
      aria-expanded={isOpen}
      className={styles['primary']}
      whileHover={{ scale: 1.15, rotate: 90 }}
      whileTap={{ scale: 0.92 }}
      transition={{ duration: 0.35, ease: [0.44, 0, 0.15, 1] }}
      style={{
        background: 'transparent',
        border: 'none',
        padding: 0,
        cursor: 'pointer',
      }}
    >
      <div className={styles['top']}>
        <div className={styles['circle1']} />
        <div className={styles['circle1']} />
      </div>
      <div className={styles['top']}>
        <div className={styles['circle1']} />
        <div className={styles['circle1']} />
      </div>
    </motion.button>
  );
}
