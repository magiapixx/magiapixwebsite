import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { asyncRevealProps } from './asyncReveal';
import styles from './styles.module.css';
import ArrowForward from './ArrowForward';

export default function EndSection({ slots = [] }: { slots?: string[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.14, 1.0, 1.04]);

  return (
    <div ref={containerRef} className={styles['desktop-2']}>
      <div className={styles['bg-colour']} />
      <motion.div
        className={styles['bg-image']}
        style={{ scale: bgScale }}
      >
        <div className={styles['div-12']}>
          <img
            className={styles['img-2']}
            src={
              slots[0] ??
              'https://framerusercontent.com/images/fvT0A89RhnCfnSYibgGlHM2MzI.png?width=1280&height=1699'
            }
            alt={slots[5] ?? 'model portrait'}
          />
        </div>
      </motion.div>
      <div className={styles['div-13']} data-reveal-group="">
        <div className={styles['let-s-make-something-amazing-together']}>
          <h1 className={styles['h1-2']}>
            {(() => {
              const r0 = asyncRevealProps(0, { stepMs: 95 });
              return (
                <span className={styles['span']} data-async-reveal={r0['data-async-reveal']} style={{ ...r0.style, display: 'inline-block' }}>
                  {slots[1] ?? 'LET’S CREATE'}
                </span>
              );
            })()}
            <br className={styles['br']} />
            {(() => {
              const r1 = asyncRevealProps(1, { stepMs: 95 });
              return (
                <span className={styles['span']} data-async-reveal={r1['data-async-reveal']} style={{ ...r1.style, display: 'inline-block' }}>
                  {slots[2] ?? 'SOMETHING'}
                </span>
              );
            })()}
            <br className={styles['br']} />
            {(() => {
              const r2 = asyncRevealProps(2, { stepMs: 95 });
              return (
                <span className={styles['span']} data-async-reveal={r2['data-async-reveal']} style={{ ...r2.style, display: 'inline-block' }}>
                  {slots[3] ?? 'MEANINGFUL'}
                </span>
              );
            })()}
          </h1>
        </div>
        <div className={styles['div-14']} {...asyncRevealProps(3, { stepMs: 95 })}>
          <a className={`${styles['desktop-white']} kudi-arrow-link`} href="./contact">
            <div className={styles['div-15']}>
              <p className={styles['p-4']}>{slots[4] ?? 'Contact'}</p>
            </div>
            <div className="kudi-arrow-icon">
              <ArrowForward color="#ffffff" />
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
