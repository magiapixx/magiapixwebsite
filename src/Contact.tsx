import { motion, useReducedMotion } from 'motion/react';
import { CONTACT_DATA } from './data/siteData';
import { asyncRevealProps, lineRevealProps } from './asyncReveal';
import { useTextAnimation } from './TextAnimationContext';
import { getHeroMotionProps } from './textAnimations';
import ArrowUpRight from './ArrowUpRight';
import Footer from './Footer';
import MenuDots from './MenuDots';
import RevealWatcher from './RevealWatcher';
import Template2 from './Template2';
import styles from './styles.module.css';

export default function Contact() {
  const { heroPreset, replayVersion } = useTextAnimation();
  const prefersReducedMotion = useReducedMotion() ?? false;
  const headingMotion = getHeroMotionProps(heroPreset, 0, prefersReducedMotion);
  const subtitleMotion = getHeroMotionProps(heroPreset, 1, prefersReducedMotion);

  return (
    <>
      <RevealWatcher routeKey="contact" />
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

        {/* Contact Header */}
        <section className="kudi-contact-header">
          <motion.h1
            key={`contact-h1-${heroPreset.id}-${replayVersion}`}
            initial={headingMotion.initial}
            animate={headingMotion.animate}
            transition={headingMotion.transition}
            style={{
              fontFamily: '"Inter Display", Inter, sans-serif',
              fontSize: 'clamp(48px, 5.2vw, 76px)',
              fontWeight: 800,
              letterSpacing: '-0.05em',
              lineHeight: 0.92,
              color: '#000000',
            }}
          >
            {CONTACT_DATA.heading}
          </motion.h1>

          <motion.p
            key={`contact-sub-${heroPreset.id}-${replayVersion}`}
            initial={subtitleMotion.initial}
            animate={subtitleMotion.animate}
            transition={subtitleMotion.transition}
            style={{
              maxWidth: '460px',
              fontFamily: '"Inter Display", Inter, sans-serif',
              fontSize: 'clamp(22px, 2.2vw, 32px)',
              fontWeight: 600,
              letterSpacing: '-0.04em',
              lineHeight: 1.08,
              color: '#000000',
            }}
          >
            {CONTACT_DATA.subtitle}
          </motion.p>
        </section>

        {/* Full-bleed Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.44, 0, 0.15, 1] }}
          className="kudi-contact-hero"
        >
          <img
            src={CONTACT_DATA.heroImage}
            alt="Contact editorial portrait"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 22%',
              display: 'block',
            }}
          />
        </motion.div>

        {/* E-mail & Social Section */}
        <section className="kudi-contact-grid" data-reveal-group="">
          <div
            className="kudi-line-top"
            {...lineRevealProps(0, { baseMs: 60, color: 'rgba(0, 0, 0, 0.15)' })}
            style={{
              ...lineRevealProps(0, { baseMs: 60, color: 'rgba(0, 0, 0, 0.15)' }).style,
              paddingTop: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
            }}
          >
            {(() => {
              const emailLabelReveal = asyncRevealProps(0, { stepMs: 95 });
              return (
                <p
                  data-async-reveal={emailLabelReveal['data-async-reveal']}
                  style={{
                    ...emailLabelReveal.style,
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '14px',
                    fontWeight: 500,
                    color: 'rgba(0, 0, 0, 0.55)',
                  }}
                >
                  E-mail
                </p>
              );
            })()}
            {(() => {
              const emailLinkReveal = asyncRevealProps(1, { stepMs: 95 });
              return (
                <a
                  href={`mailto:${CONTACT_DATA.email}`}
                  className="kudi-project-card"
                  data-async-reveal={emailLinkReveal['data-async-reveal']}
                  style={{
                    ...emailLinkReveal.style,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '12px',
                    fontFamily: '"Inter Display", Inter, sans-serif',
                    fontSize: 'clamp(22px, 3vw, 44px)',
                    fontWeight: 700,
                    letterSpacing: '-0.04em',
                    color: '#000000',
                    overflowWrap: 'anywhere',
                  }}
                >
                  <span>{CONTACT_DATA.email}</span>
                  <ArrowUpRight slots={[]} />
                </a>
              );
            })()}
          </div>

          <div
            className="kudi-line-top"
            {...lineRevealProps(1, { stepMs: 90, baseMs: 60, color: 'rgba(0, 0, 0, 0.15)' })}
            style={{
              ...lineRevealProps(1, { stepMs: 90, baseMs: 60, color: 'rgba(0, 0, 0, 0.15)' }).style,
              paddingTop: '24px',
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
            }}
          >
            {(() => {
              const socialLabelReveal = asyncRevealProps(0, { baseMs: 75 });
              return (
                <p
                  data-async-reveal={socialLabelReveal['data-async-reveal']}
                  style={{
                    ...socialLabelReveal.style,
                    fontFamily: 'Inter, sans-serif',
                    fontSize: '14px',
                    fontWeight: 500,
                    color: 'rgba(0, 0, 0, 0.55)',
                  }}
                >
                  Social
                </p>
              );
            })()}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {CONTACT_DATA.socials.map((social, idx) => {
                const socialReveal = asyncRevealProps(idx, { stepMs: 70, baseMs: 145 });
                const lineReveal = lineRevealProps(idx, { stepMs: 70, baseMs: 185, color: 'rgba(0, 0, 0, 0.1)' });
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="kudi-project-card kudi-line-bottom"
                    data-async-reveal={socialReveal['data-async-reveal']}
                    data-line-reveal={lineReveal['data-line-reveal']}
                    style={{
                      ...socialReveal.style,
                      ...lineReveal.style,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      paddingBottom: '12px',
                      fontFamily: '"Inter Display", Inter, sans-serif',
                      fontSize: '24px',
                      fontWeight: 600,
                      letterSpacing: '-0.03em',
                      color: '#000000',
                    }}
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight slots={[]} />
                  </a>
                );
              })}
            </div>
          </div>
        </section>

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
