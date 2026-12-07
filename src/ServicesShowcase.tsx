import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState, type CSSProperties } from 'react';
import { SERVICES } from './data/siteData';
import { asyncRevealProps } from './asyncReveal';
import { useTextAnimation } from './TextAnimationContext';
import styles from './styles.module.css';

export default function ServicesShowcase({
  imageOverrides = [],
  centered = false,
}: {
  imageOverrides?: readonly string[];
  centered?: boolean;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = SERVICES[activeIndex];
  const { interactivePreset } = useTextAnimation();
  const prefersReducedMotion = useReducedMotion() ?? false;

  const activeOffsetX =
    prefersReducedMotion || interactivePreset.axis === 'none'
      ? 0
      : Math.max(4, Math.round(interactivePreset.offsetPx * 0.25));

  return (
    <div className={styles['div-59']}>
      <ul className={styles['ul']}>
        {SERVICES.map((service, index) => {
          const isActive = index === activeIndex;
          return (
            <li key={service.id} className={styles['li']} {...asyncRevealProps(index, { stepMs: 75, baseMs: 60 })}>
              <button
                type="button"
                className={styles['button']}
                onClick={() => setActiveIndex(index)}
                onMouseEnter={() => setActiveIndex(index)}
                aria-pressed={isActive}
                style={{
                  background: 'transparent',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  textAlign: centered ? undefined : 'left',
                }}
              >
                <div className={styles['span-2']}>
                  <motion.span
                    className={styles['button']}
                    animate={{
                      color: isActive ? 'rgb(255, 255, 255)' : 'rgba(255, 255, 255, 0.35)',
                      x: isActive ? activeOffsetX : 0,
                      scale: isActive && interactivePreset.axis === 'none' ? 1.02 : 1,
                    }}
                    transition={{
                      duration: prefersReducedMotion ? 0.12 : interactivePreset.durationSec,
                      ease: interactivePreset.ease,
                    }}
                    style={{
                      display: 'inline-block',
                      textAlign: centered ? undefined : 'left',
                    }}
                  >
                    {service.label}
                  </motion.span>
                </div>
              </button>
            </li>
          );
        })}
      </ul>

      <div
        className={`${styles['div-60']} ${styles['rv-2']}`}
        data-reveal=""
        style={{ '--async-delay': '140ms' } as CSSProperties}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={activeService.id}
            className={styles['div-61']}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.44, 0, 0.15, 1] }}
          >
            <img
              className={styles['img-11']}
              src={imageOverrides[activeIndex] ?? activeService.image}
              alt={activeService.alt}
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
