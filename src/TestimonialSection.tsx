import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { TESTIMONIALS } from './data/siteData';
import {
  getAutoplayDelayMs,
  getNextTestimonialIndex,
  getPrevTestimonialIndex,
} from './testimonialCarousel';
import { asyncRevealProps } from './asyncReveal';
import styles from './styles.module.css';

const EASE = [0.44, 0, 0.15, 1] as const;

const quoteVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction * 24,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction * -24,
  }),
};

const metaVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction * 14,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: direction * -14,
  }),
};

export default function TestimonialSection({ slots = [] }: { slots?: string[] }) {
  void slots;
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.12 });
  const [{ index, direction }, setSlide] = useState({ index: 0, direction: 1 });
  const [isInitialEntry, setIsInitialEntry] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const total = TESTIMONIALS.length;
  const current = TESTIMONIALS[index];

  useEffect(() => {
    for (const item of TESTIMONIALS) {
      const preload = new Image();
      preload.src = item.image;
    }
  }, []);

  useEffect(() => {
    if (!isInView || isPaused || total <= 1) return;

    const delayMs = getAutoplayDelayMs(isInitialEntry);
    const timer = window.setTimeout(() => {
      setIsInitialEntry(false);
      setSlide((prev) => ({
        index: getNextTestimonialIndex(prev.index, total),
        direction: 1,
      }));
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [index, isInView, isInitialEntry, isPaused, total]);

  const handlePrev = () => {
    setIsInitialEntry(false);
    setSlide((prev) => ({
      index: getPrevTestimonialIndex(prev.index, total),
      direction: -1,
    }));
  };

  const handleNext = () => {
    setIsInitialEntry(false);
    setSlide((prev) => ({
      index: getNextTestimonialIndex(prev.index, total),
      direction: 1,
    }));
  };

  const imageDuration = prefersReducedMotion ? 0.15 : 0.45;
  const textDuration = prefersReducedMotion ? 0.15 : 0.36;

  return (
    <motion.div
      ref={sectionRef}
      className={styles['desktop-1']}
      data-testimonial-index={index}
      data-testimonial-inview={isInView ? 'true' : 'false'}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: prefersReducedMotion ? 0.15 : 0.45, delay: 0, ease: EASE }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
    >
      <div className={styles['div-6']}>
        <div className={styles['variant-1']}>
          <div className={styles['div-7']} style={{ overflow: 'hidden' }}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={current.author}
                className={styles['img']}
                src={current.image}
                alt={current.author}
                initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.98 }}
                transition={{ duration: imageDuration, ease: EASE }}
              />
            </AnimatePresence>
          </div>
        </div>
      </div>
      <div className={styles['content']}>
        <div className={styles['n']} {...asyncRevealProps(0, { stepMs: 90 })}>
          <p className={styles['p-2']}>“</p>
        </div>
        <div
          className={
            styles[
              'working-with-them-was-seamless-from-start-to-finish-they-understood-our-vision-elevated-it-with-thoughtful-design-and-delivered-results-that-truly-set-our-brand-apart'
            ]
          }
          {...asyncRevealProps(1, { stepMs: 90 })}
          style={{
            overflow: 'hidden',
            ...asyncRevealProps(1, { stepMs: 90 }).style,
          }}
        >
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.h2
              key={current.author + '-quote'}
              custom={direction}
              variants={prefersReducedMotion ? undefined : quoteVariants}
              className={styles['h2']}
              initial={prefersReducedMotion ? { opacity: 0 } : 'enter'}
              animate={prefersReducedMotion ? { opacity: 1 } : 'center'}
              exit={prefersReducedMotion ? { opacity: 0 } : 'exit'}
              transition={{ duration: textDuration, ease: EASE }}
            >
              {current.quote}
            </motion.h2>
          </AnimatePresence>
        </div>
        <div className={styles['div-8']} {...asyncRevealProps(2, { stepMs: 90 })} style={{ marginTop: '48px' }}>
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div
              key={current.author + '-meta'}
              custom={direction}
              variants={prefersReducedMotion ? undefined : metaVariants}
              className={styles['div-9']}
              initial={prefersReducedMotion ? { opacity: 0 } : 'enter'}
              animate={prefersReducedMotion ? { opacity: 1 } : 'center'}
              exit={prefersReducedMotion ? { opacity: 0 } : 'exit'}
              transition={{ duration: textDuration * 0.85, ease: EASE }}
            >
              <div className={styles['aisha-okafor']}>
                <h4 className={styles['h4']}>{current.author}</h4>
              </div>
              <div className={styles['founder']}>
                <p className={styles['p-3']}>{current.role}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className={styles['div-10']}>
            <motion.button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className={styles['previous']}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              style={{
                opacity: 1,
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                transition: 'opacity 0.25s ease',
              }}
            >
              <div className={styles['desktop']}>
                <div className={styles['arrow']}>
                  <div className={styles['div-11']}>
                    <svg width="18" height="15" viewBox="0 0 18 15" fill="none" aria-hidden="true">
                      <path
                        d="M17.7071 8.07088C18.0976 7.68035 18.0976 7.04719 17.7071 6.65666L11.3431 0.292702C10.9526 -0.0978227 10.3195 -0.0978227 9.92893 0.292702C9.53841 0.683226 9.53841 1.31639 9.92893 1.70692L15.5858 7.36377L9.92893 13.0206C9.53841 13.4111 9.53841 14.0443 9.92893 14.4348C10.3195 14.8254 10.9526 14.8254 11.3431 14.4348L17.7071 8.07088ZM0 7.36377V8.36377H17V7.36377V6.36377H0V7.36377Z"
                        fill="white"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </motion.button>

            <motion.button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className={styles['next']}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              style={{
                opacity: 1,
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                transition: 'opacity 0.25s ease',
              }}
            >
              <div className={styles['desktop']}>
                <div className={styles['arrow']}>
                  <div className={styles['div-11']}>
                    <svg width="18" height="15" viewBox="0 0 18 15" fill="none" aria-hidden="true">
                      <path
                        d="M17.7071 8.07088C18.0976 7.68035 18.0976 7.04719 17.7071 6.65666L11.3431 0.292702C10.9526 -0.0978227 10.3195 -0.0978227 9.92893 0.292702C9.53841 0.683226 9.53841 1.31639 9.92893 1.70692L15.5858 7.36377L9.92893 13.0206C9.53841 13.4111 9.53841 14.0443 9.92893 14.4348C10.3195 14.8254 10.9526 14.8254 11.3431 14.4348L17.7071 8.07088ZM0 7.36377V8.36377H17V7.36377V6.36377H0V7.36377Z"
                        fill="white"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
