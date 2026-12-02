import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { SERVICES } from './data/siteData';
import { asyncRevealProps } from './asyncReveal';
import styles from './styles.module.css';

export default function ServicesShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = SERVICES[activeIndex];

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
                  textAlign: 'left',
                }}
              >
                <div className={styles['span-2']}>
                  <motion.span
                    className={styles['button']}
                    animate={{
                      color: isActive ? 'rgb(255, 255, 255)' : 'rgba(255, 255, 255, 0.35)',
                      x: isActive ? 4 : 0,
                    }}
                    transition={{ duration: 0.3, ease: [0.44, 0, 0.15, 1] }}
                    style={{ display: 'inline-block' }}
                  >
                    {service.label}
                  </motion.span>
                </div>
              </button>
            </li>
          );
        })}
      </ul>

      <div className={styles['div-60']}>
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
              src={activeService.image}
              alt={activeService.alt}
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
