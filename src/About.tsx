import { animate, motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ABOUT_DATA } from './data/siteData';
import EndSection from './EndSection';
import Footer from './Footer';
import MenuDots from './MenuDots';
import NarrativeReveal from './NarrativeReveal';
import RevealWatcher from './RevealWatcher';
import ServicesShowcase from './ServicesShowcase';
import Template2 from './Template2';
import { useTextAnimation } from './TextAnimationContext';
import { asyncRevealProps, lineRevealProps } from './asyncReveal';
import { getHeroMotionProps } from './textAnimations';
import styles from './styles.module.css';

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '0px 0px -6% 0px' });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    if (prefersReducedMotion) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.15,
      ease: [0.44, 0, 0.15, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [isInView, prefersReducedMotion, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default function About() {
  const { heroPreset, replayVersion } = useTextAnimation();
  const prefersReducedMotion = useReducedMotion() ?? false;
  const labelMotion = getHeroMotionProps(heroPreset, 0, prefersReducedMotion);
  const bioMotion = getHeroMotionProps(heroPreset, 1, prefersReducedMotion);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, -28]);

  return (
    <>
      <RevealWatcher routeKey="about" />
      <div
        style={{
          width: '100%',
          maxWidth: '1800px',
          margin: '0 auto',
          backgroundColor: '#ffffff',
          color: '#000000',
          position: 'relative',
          overflowX: 'clip',
        }}
      >
        <div className={styles['navigation']}>
          <div className={styles['div-42']}>
            <nav className={styles['desktop-5']}>
              <nav className={styles['container']}>
                <div className={styles['contents']}>
                  <div className={styles['left']}>
                    <a className={styles['logo-2']} href="./">
                      <div className={styles['div-43']}>
                        <h4 className={styles['h4-10']}>MAGI ®</h4>
                      </div>
                    </a>
                    <div className={styles['content-2']} />
                  </div>
                  <div className={styles['right']}>
                    <div className={styles['div-44']}>
                      <MenuDots slots={[]} />
                    </div>
                  </div>
                </div>
              </nav>
            </nav>
          </div>
        </div>

        {/* Full-bleed Hero Portrait */}
        <div ref={heroRef} className="kudi-about-hero">
          <motion.div
            initial={{ opacity: 0, scale: 1.07 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.95, ease: [0.44, 0, 0.15, 1] }}
            style={{
              width: '100%',
              height: '100%',
              scale: heroScale,
              y: heroY,
            }}
          >
            <img
              src={ABOUT_DATA.heroImage}
              alt="Magiapix editorial portrait"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center 20%',
                display: 'block',
              }}
            />
          </motion.div>
        </div>

        {/* Intro Bio */}
        <section className="kudi-about-bio">
          <div>
            <motion.p
              key={`about-label-${heroPreset.id}-${replayVersion}`}
              initial={labelMotion.initial}
              animate={labelMotion.animate}
              transition={labelMotion.transition}
              style={{
                fontFamily: '"Inter Display", Inter, sans-serif',
                fontSize: '14px',
                fontWeight: 600,
                letterSpacing: '-0.02em',
                color: '#000000',
              }}
            >
              (ABOUT)
            </motion.p>
          </div>
          <div>
            <motion.h2
              key={`about-bio-${heroPreset.id}-${replayVersion}`}
              initial={bioMotion.initial}
              animate={bioMotion.animate}
              transition={bioMotion.transition}
              style={{
                fontFamily: '"Inter Display", Inter, sans-serif',
                fontSize: 'clamp(28px, 3vw, 42px)',
                fontWeight: 500,
                letterSpacing: '-0.04em',
                lineHeight: 1.18,
                color: '#000000',
              }}
            >
              {ABOUT_DATA.intro}
            </motion.h2>
          </div>
        </section>

        {/* Industries */}
        <section className="kudi-about-block">
          <div className={styles['works-header']} data-reveal-group="" data-line-reveal="">
            <div className={styles['section-label']} {...asyncRevealProps(0)}>
              <h2 className={styles['h2-3']}>INDUSTRIES</h2>
            </div>
            <div className={styles['section-label-2']} {...asyncRevealProps(1, { stepMs: 90 })}>
              <p className={styles['p-13']}>©2026</p>
            </div>
          </div>
          <div className="kudi-about-industries" data-reveal-group="">
            {ABOUT_DATA.industries.map((industry, idx) => {
              const itemReveal = asyncRevealProps(idx, { stepMs: 55, baseMs: 50, maxMs: 440 });
              const lineReveal = lineRevealProps(idx, { stepMs: 55, baseMs: 90, maxMs: 480, color: 'rgba(0, 0, 0, 0.12)' });
              return (
                <div
                  key={industry}
                  className="kudi-line-bottom"
                  data-async-reveal={itemReveal['data-async-reveal']}
                  data-line-reveal={lineReveal['data-line-reveal']}
                  style={{
                    ...itemReveal.style,
                    ...lineReveal.style,
                    paddingBottom: '16px',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '20px',
                    fontWeight: 600,
                    letterSpacing: '-0.03em',
                    color: '#000000',
                  }}
                >
                  {industry}
                </div>
              );
            })}
          </div>
        </section>

        {/* Quote & Portrait */}
        <section className="kudi-about-quote-grid" data-reveal-group="">
          <blockquote style={{ margin: 0 }}>
            <NarrativeReveal
              text={ABOUT_DATA.quote}
              style={{
                fontFamily: '"Inter Display", Inter, sans-serif',
                fontSize: 'clamp(28px, 3.2vw, 46px)',
                fontWeight: 700,
                letterSpacing: '-0.04em',
                lineHeight: 1.12,
                color: '#000000',
              }}
            />
          </blockquote>
          <div
            className={styles['rv-2']}
            data-reveal=""
            style={{
              '--async-delay': '90ms',
              width: '100%',
              aspectRatio: '4 / 5',
              overflow: 'hidden',
              backgroundColor: '#f4f4f4',
            } as CSSProperties}
          >
            <img
              src={ABOUT_DATA.portraitImage}
              alt="Magiapix studio portrait"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </div>
        </section>

        {/* Clients */}
        <section className="kudi-about-clients-block">
          <div className={styles['works-header']} data-reveal-group="" data-line-reveal="">
            <div className={styles['section-label']} {...asyncRevealProps(0)}>
              <h2 className={styles['h2-3']}>CLIENTS</h2>
            </div>
            <div className={styles['section-label-2']} {...asyncRevealProps(1, { stepMs: 90 })}>
              <p className={styles['p-13']}>©2026</p>
            </div>
          </div>
          <div className="kudi-about-grid-3" data-reveal-group="">
            {ABOUT_DATA.clients.map((client, idx) => {
              const clientReveal = asyncRevealProps(idx, { stepMs: 70, baseMs: 50 });
              const lineReveal = lineRevealProps(idx, { stepMs: 70, baseMs: 90, color: 'rgba(0, 0, 0, 0.12)' });
              return (
                <div
                  key={client}
                  className="kudi-line-bottom"
                  data-async-reveal={clientReveal['data-async-reveal']}
                  data-line-reveal={lineReveal['data-line-reveal']}
                  style={{
                    ...clientReveal.style,
                    ...lineReveal.style,
                    paddingBottom: '20px',
                    fontFamily: '"Inter Display", Inter, sans-serif',
                    fontSize: '26px',
                    fontWeight: 700,
                    letterSpacing: '-0.04em',
                    color: '#000000',
                  }}
                >
                  {client}
                </div>
              );
            })}
          </div>
        </section>

        {/* Services Showcase (Matches Home Black Section) */}
        <div className={styles['services-4']}>
          <div className={styles['works-header']} data-reveal-group="" data-line-reveal="">
            <div className={styles['section-label-3']} {...asyncRevealProps(0)}>
              <h2 className={styles['h2-4']}>SERVICES</h2>
            </div>
            <div className={styles['section-label-2']} {...asyncRevealProps(1, { stepMs: 90 })}>
              <p className={styles['p-17']}>©2026</p>
            </div>
          </div>
          <div className={`${styles['services-5']} ${styles['services-mobile-layout']}`} data-reveal-group="">
            <div className={styles['section-label-4']} {...asyncRevealProps(1, { stepMs: 90 })}>
              <p className={styles['p-18']}>(WHAT WE DO)</p>
            </div>
            <div className={styles['content-3']}>
              <div className={styles['services-hover']}>
                <div className={styles['div-42']}>
                  <ServicesShowcase centered />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Animated Stats */}
        <section className="kudi-about-stats">
          <div className="kudi-about-stats-grid" data-reveal-group="">
            {ABOUT_DATA.stats.map((stat, idx) => {
              const statReveal = asyncRevealProps(idx, { stepMs: 110 });
              const lineReveal = lineRevealProps(idx, { stepMs: 110, baseMs: 40, color: 'rgba(0, 0, 0, 0.15)' });
              return (
                <div
                  key={stat.label}
                  className="kudi-line-top"
                  data-async-reveal={statReveal['data-async-reveal']}
                  data-line-reveal={lineReveal['data-line-reveal']}
                  style={{
                    ...statReveal.style,
                    ...lineReveal.style,
                    paddingTop: '28px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                  }}
                >
                  <div
                    style={{
                      fontFamily: '"Inter Display", Inter, sans-serif',
                      fontSize: '72px',
                      fontWeight: 800,
                      letterSpacing: '-0.05em',
                      lineHeight: 1,
                      color: '#000000',
                    }}
                  >
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <h3
                    style={{
                      fontFamily: '"Inter Display", Inter, sans-serif',
                      fontSize: '20px',
                      fontWeight: 700,
                      letterSpacing: '-0.03em',
                      color: '#000000',
                    }}
                  >
                    {stat.label}
                  </h3>
                  <p
                    style={{
                      fontFamily: 'Inter, sans-serif',
                      fontSize: '16px',
                      lineHeight: 1.45,
                      color: 'rgba(0, 0, 0, 0.68)',
                    }}
                  >
                    {stat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Process Section (#procesS) */}
        <section id="procesS" className="kudi-about-process">
          <div className={styles['works-header']} data-reveal-group="" data-line-reveal="">
            <div className={styles['section-label']} {...asyncRevealProps(0)}>
              <h2 className={styles['h2-3']}>PROCESS</h2>
            </div>
            <div className={styles['section-label-2']} {...asyncRevealProps(1, { stepMs: 90 })}>
              <p className={styles['p-13']}>©2026</p>
            </div>
          </div>

          <div className="kudi-about-process-grid" data-reveal-group="">
            {ABOUT_DATA.process.map((step, idx) => {
              const titleReveal = asyncRevealProps(idx, { stepMs: 90, baseMs: 60 });
              const descReveal = asyncRevealProps(idx, { stepMs: 90, baseMs: 150 });
              return (
                <div
                  key={step.title}
                  className="kudi-project-card"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '20px',
                  }}
                >
                  <div
                    className={styles['rv-2']}
                    data-reveal=""
                    style={{
                      '--async-delay': `${idx * 90}ms`,
                      width: '100%',
                      aspectRatio: '3 / 4',
                      overflow: 'hidden',
                      backgroundColor: '#f3f3f3',
                    } as CSSProperties}
                  >
                    <img
                      src={step.image}
                      alt={step.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                      }}
                    />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <h3
                      data-async-reveal={titleReveal['data-async-reveal']}
                      style={{
                        ...titleReveal.style,
                        fontFamily: '"Inter Display", Inter, sans-serif',
                        fontSize: '24px',
                        fontWeight: 700,
                        letterSpacing: '-0.03em',
                        color: '#000000',
                      }}
                    >
                      {step.title}
                    </h3>
                    <p
                      data-async-reveal={descReveal['data-async-reveal']}
                      style={{
                        ...descReveal.style,
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '16px',
                        lineHeight: 1.5,
                        color: 'rgba(0, 0, 0, 0.72)',
                      }}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <div className={styles['div-42']}>
          <div className={styles['cta-2']}>
            <EndSection
              slots={[
                'https://framerusercontent.com/images/fvT0A89RhnCfnSYibgGlHM2MzI.png?width=1280&height=1699',
                'LET’S CREATE',
                'SOMETHING',
                'MEANINGFUL',
                'Contact',
              ]}
            />
          </div>
        </div>

        <div className={styles['div-67']}>
          <div className={styles['div-42']}>
            <Footer
              slots={[
                '/Nav',
                'Home',
                'Work',
                'Studio',
                'Contact',
                '/Social',
                'X (Twitter)',
                'Linkedin',
                'Instagram',
                'Behance',
                'Designed by',
                'https://framerusercontent.com/images/uNMWjq9rMQXg01hjnRX0T6EoV8.png?scale-down-to=512&width=1080&height=1080',
                'Akinbinu Akintayo',
                'Back to top',
              ]}
            />
          </div>
        </div>
        <Template2 slots={[]} />
      </div>
    </>
  );
}
