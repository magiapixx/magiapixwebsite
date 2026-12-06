import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { useMenu } from './MenuContext';
import { useTextAnimation } from './TextAnimationContext';
import { getHeroMotionProps } from './textAnimations';

const MENU_ITEMS = [
  { label: 'HOME', href: './' },
  { label: 'WORKS', href: './work' },
  { label: 'ABOUT', href: './about' },
  { label: 'CONTACT', href: './contact' },
];

function RollingMenuLink({
  label,
  href,
  index,
  onNavigate,
}: {
  label: string;
  href: string;
  index: number;
  onNavigate: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const { heroPreset, interactivePreset } = useTextAnimation();
  const prefersReducedMotion = useReducedMotion() ?? false;
  const entryMotion = getHeroMotionProps(heroPreset, index, prefersReducedMotion);
  const hoverDuration = prefersReducedMotion ? 0.12 : interactivePreset.durationSec;

  return (
    <motion.div
      initial={entryMotion.initial}
      animate={entryMotion.animate}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
      transition={entryMotion.transition}
      style={{ overflow: 'hidden', lineHeight: 0.96 }}
    >
      <a
        href={href}
        onClick={onNavigate}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          display: 'inline-block',
          position: 'relative',
          height: '1em',
          overflow: 'hidden',
          fontFamily: '"Inter Display", Inter, sans-serif',
          fontSize: 'clamp(44px, 7.2vw, 96px)',
          fontWeight: 800,
          letterSpacing: '-0.04em',
          lineHeight: 1,
          color: '#ffffff',
          textDecoration: 'none',
          textTransform: 'uppercase',
          cursor: 'pointer',
        }}
      >
        <motion.span
          animate={{ y: hovered && !prefersReducedMotion ? '-100%' : '0%' }}
          transition={{ duration: hoverDuration, ease: interactivePreset.ease }}
          style={{ display: 'block' }}
        >
          {label}
        </motion.span>
        <motion.span
          aria-hidden="true"
          animate={{ y: hovered && !prefersReducedMotion ? '-100%' : '0%' }}
          transition={{ duration: hoverDuration, ease: interactivePreset.ease }}
          style={{ display: 'block', color: 'rgba(255, 255, 255, 0.65)' }}
        >
          {label}
        </motion.span>
      </a>
    </motion.div>
  );
}

export default function Template2({ slots = [] }: { slots?: string[] }) {
  void slots;
  const { isOpen, closeMenu } = useMenu();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="template-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.44, 0, 0.15, 1] }}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: '#0b0b0b',
            zIndex: 9990,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '24px 40px 48px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
            }}
          >
            <a
              href="./"
              onClick={closeMenu}
              style={{
                fontFamily: '"Inter Display", Inter, sans-serif',
                fontSize: '24px',
                fontWeight: 800,
                letterSpacing: '-0.96px',
                lineHeight: '24px',
                color: '#ffffff',
                textDecoration: 'none',
              }}
            >
              MAGI ®
            </a>

            <motion.button
              type="button"
              onClick={closeMenu}
              aria-label="Close navigation menu"
              whileHover={{ scale: 1.08, rotate: 90 }}
              whileTap={{ scale: 0.92 }}
              transition={{ duration: 0.3, ease: [0.44, 0, 0.15, 1] }}
              style={{
                width: 44,
                height: 44,
                borderRadius: '9999px',
                backgroundColor: '#ffffff',
                color: '#000000',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M2 2L14 14M14 2L2 14"
                  stroke="#000000"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </motion.button>
          </div>

          <nav
            aria-label="Full screen menu"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              flex: 1,
            }}
          >
            {MENU_ITEMS.map((item, idx) => (
              <RollingMenuLink
                key={item.label}
                label={item.label}
                href={item.href}
                index={idx}
                onNavigate={closeMenu}
              />
            ))}
          </nav>

          <div style={{ height: 24 }} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
