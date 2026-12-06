export type HeroAnimationId =
  | 'editorial-rise'
  | 'cinematic-glide'
  | 'crisp-snap'
  | 'curtain-unfold';

export type RevealAnimationId =
  | 'smooth-up'
  | 'editorial-silk'
  | 'snappy-fade'
  | 'subtle-zoom';

export type NarrativeAnimationId =
  | 'char-cascade'
  | 'word-rise'
  | 'line-fade'
  | 'type-snap';

export type InteractiveAnimationId =
  | 'slide-editorial'
  | 'vertical-mask'
  | 'soft-dissolve'
  | 'snappy-switch';

export interface TextAnimationSelection {
  hero: HeroAnimationId;
  reveal: RevealAnimationId;
  narrative: NarrativeAnimationId;
  interactive: InteractiveAnimationId;
}

export interface HeroAnimationPreset {
  id: HeroAnimationId;
  label: string;
  description: string;
  durationSec: number;
  delayStepSec: number;
  yOffsetPx: number;
  ease: readonly [number, number, number, number];
  useClipMask?: boolean;
}

export interface RevealAnimationPreset {
  id: RevealAnimationId;
  label: string;
  description: string;
  durationMs: number;
  yOffsetPx: number;
  scaleFrom: number;
  delayScale: number;
  cssEase: string;
}

export interface NarrativeAnimationPreset {
  id: NarrativeAnimationId;
  label: string;
  description: string;
  mode: 'char' | 'word' | 'block';
  durationMs: number;
  staggerMs: number;
  maxDelayMs: number;
  yOffsetPx: number;
  cssEase: string;
}

export interface InteractiveAnimationPreset {
  id: InteractiveAnimationId;
  label: string;
  description: string;
  durationSec: number;
  axis: 'x' | 'y' | 'none';
  offsetPx: number;
  scaleFrom: number;
  ease: readonly [number, number, number, number];
}

export const DEFAULT_TEXT_ANIMATION_SELECTION: TextAnimationSelection = {
  hero: 'cinematic-glide',
  reveal: 'editorial-silk',
  narrative: 'char-cascade',
  interactive: 'slide-editorial',
};

export const HERO_ANIMATION_PRESETS: readonly HeroAnimationPreset[] = [
  {
    id: 'editorial-rise',
    label: 'Editorial Rise',
    description: 'Smooth upward entrance (820ms, cubic-out)',
    durationSec: 0.82,
    delayStepSec: 0.1,
    yOffsetPx: 32,
    ease: [0.22, 1, 0.36, 1],
  },
  {
    id: 'cinematic-glide',
    label: 'Cinematic Glide',
    description: 'Wide cinematic glide (950ms, expo ease)',
    durationSec: 0.95,
    delayStepSec: 0.12,
    yOffsetPx: 44,
    ease: [0.44, 0, 0.15, 1],
  },
  {
    id: 'crisp-snap',
    label: 'Crisp Snap',
    description: 'Fast studio snap (540ms, tight offset)',
    durationSec: 0.54,
    delayStepSec: 0.06,
    yOffsetPx: 18,
    ease: [0.16, 1, 0.3, 1],
  },
  {
    id: 'curtain-unfold',
    label: 'Curtain Unfold',
    description: 'Masked baseline reveal (760ms, clip mask)',
    durationSec: 0.76,
    delayStepSec: 0.09,
    yOffsetPx: 16,
    ease: [0.22, 1, 0.36, 1],
    useClipMask: true,
  },
];

export const REVEAL_ANIMATION_PRESETS: readonly RevealAnimationPreset[] = [
  {
    id: 'smooth-up',
    label: 'Smooth Up',
    description: 'Balanced scroll rise (820ms, 26px)',
    durationMs: 820,
    yOffsetPx: 26,
    scaleFrom: 1,
    delayScale: 1,
    cssEase: 'cubic-bezier(0.22, 1, 0.36, 1)',
  },
  {
    id: 'editorial-silk',
    label: 'Editorial Silk',
    description: 'Long editorial drift (1150ms, 42px)',
    durationMs: 1150,
    yOffsetPx: 42,
    scaleFrom: 1,
    delayScale: 1.2,
    cssEase: 'cubic-bezier(0.44, 0, 0.15, 1)',
  },
  {
    id: 'snappy-fade',
    label: 'Snappy Fade',
    description: 'Quick responsive reveal (500ms, 12px)',
    durationMs: 500,
    yOffsetPx: 12,
    scaleFrom: 1,
    delayScale: 0.65,
    cssEase: 'cubic-bezier(0.16, 1, 0.3, 1)',
  },
  {
    id: 'subtle-zoom',
    label: 'Subtle Zoom',
    description: 'Gentle lift & scale-in (720ms, 0.97x)',
    durationMs: 720,
    yOffsetPx: 16,
    scaleFrom: 0.97,
    delayScale: 0.85,
    cssEase: 'cubic-bezier(0.22, 1, 0.36, 1)',
  },
];

export const NARRATIVE_ANIMATION_PRESETS: readonly NarrativeAnimationPreset[] = [
  {
    id: 'char-cascade',
    label: 'Char Cascade',
    description: 'Slow letter-by-letter opacity wave (1500ms)',
    mode: 'char',
    durationMs: 1500,
    staggerMs: 16,
    maxDelayMs: 1200,
    yOffsetPx: 0,
    cssEase: 'cubic-bezier(0.44, 0, 0.15, 1)',
  },
  {
    id: 'word-rise',
    label: 'Word Rise',
    description: 'Word-by-word upward stagger (640ms)',
    mode: 'word',
    durationMs: 640,
    staggerMs: 24,
    maxDelayMs: 420,
    yOffsetPx: 14,
    cssEase: 'cubic-bezier(0.22, 1, 0.36, 1)',
  },
  {
    id: 'line-fade',
    label: 'Soft Block',
    description: 'Unified paragraph rise matching labels (760ms)',
    mode: 'block',
    durationMs: 760,
    staggerMs: 0,
    maxDelayMs: 0,
    yOffsetPx: 22,
    cssEase: 'cubic-bezier(0.22, 1, 0.36, 1)',
  },
  {
    id: 'type-snap',
    label: 'Crisp Words',
    description: 'Brisk word pop (380ms, 16ms stagger)',
    mode: 'word',
    durationMs: 380,
    staggerMs: 16,
    maxDelayMs: 320,
    yOffsetPx: 8,
    cssEase: 'cubic-bezier(0.16, 1, 0.3, 1)',
  },
];

export const INTERACTIVE_ANIMATION_PRESETS: readonly InteractiveAnimationPreset[] = [
  {
    id: 'slide-editorial',
    label: 'Directional Slide',
    description: 'Horizontal slide with direction awareness (380ms)',
    durationSec: 0.38,
    axis: 'x',
    offsetPx: 24,
    scaleFrom: 1,
    ease: [0.44, 0, 0.15, 1],
  },
  {
    id: 'vertical-mask',
    label: 'Vertical Shift',
    description: 'Vertical editorial swap (420ms)',
    durationSec: 0.42,
    axis: 'y',
    offsetPx: 18,
    scaleFrom: 1,
    ease: [0.22, 1, 0.36, 1],
  },
  {
    id: 'soft-dissolve',
    label: 'Soft Dissolve',
    description: 'Pure cross-fade & micro-scale (320ms)',
    durationSec: 0.32,
    axis: 'none',
    offsetPx: 0,
    scaleFrom: 0.985,
    ease: [0.22, 1, 0.36, 1],
  },
  {
    id: 'snappy-switch',
    label: 'Snappy Switch',
    description: 'Fast micro-slide (220ms)',
    durationSec: 0.22,
    axis: 'x',
    offsetPx: 14,
    scaleFrom: 1,
    ease: [0.16, 1, 0.3, 1],
  },
];

export function getHeroPreset(id: HeroAnimationId): HeroAnimationPreset {
  return (
    HERO_ANIMATION_PRESETS.find((preset) => preset.id === id) ??
    HERO_ANIMATION_PRESETS[0]
  );
}

export function getRevealPreset(id: RevealAnimationId): RevealAnimationPreset {
  return (
    REVEAL_ANIMATION_PRESETS.find((preset) => preset.id === id) ??
    REVEAL_ANIMATION_PRESETS[0]
  );
}

export function getNarrativePreset(id: NarrativeAnimationId): NarrativeAnimationPreset {
  return (
    NARRATIVE_ANIMATION_PRESETS.find((preset) => preset.id === id) ??
    NARRATIVE_ANIMATION_PRESETS[0]
  );
}

export function getInteractivePreset(id: InteractiveAnimationId): InteractiveAnimationPreset {
  return (
    INTERACTIVE_ANIMATION_PRESETS.find((preset) => preset.id === id) ??
    INTERACTIVE_ANIMATION_PRESETS[0]
  );
}

export function normalizeTextAnimationSelection(
  input: Partial<Record<keyof TextAnimationSelection, unknown>> | null | undefined,
): TextAnimationSelection {
  const heroIds = new Set<string>(HERO_ANIMATION_PRESETS.map((p) => p.id));
  const revealIds = new Set<string>(REVEAL_ANIMATION_PRESETS.map((p) => p.id));
  const narrativeIds = new Set<string>(NARRATIVE_ANIMATION_PRESETS.map((p) => p.id));
  const interactiveIds = new Set<string>(INTERACTIVE_ANIMATION_PRESETS.map((p) => p.id));

  return {
    hero:
      typeof input?.hero === 'string' && heroIds.has(input.hero)
        ? (input.hero as HeroAnimationId)
        : DEFAULT_TEXT_ANIMATION_SELECTION.hero,
    reveal:
      typeof input?.reveal === 'string' && revealIds.has(input.reveal)
        ? (input.reveal as RevealAnimationId)
        : DEFAULT_TEXT_ANIMATION_SELECTION.reveal,
    narrative:
      typeof input?.narrative === 'string' && narrativeIds.has(input.narrative)
        ? (input.narrative as NarrativeAnimationId)
        : DEFAULT_TEXT_ANIMATION_SELECTION.narrative,
    interactive:
      typeof input?.interactive === 'string' && interactiveIds.has(input.interactive)
        ? (input.interactive as InteractiveAnimationId)
        : DEFAULT_TEXT_ANIMATION_SELECTION.interactive,
  };
}

export function parseTextAnimationSelection(raw: string | null): TextAnimationSelection {
  if (!raw) return DEFAULT_TEXT_ANIMATION_SELECTION;
  try {
    const parsed = JSON.parse(raw) as Partial<Record<keyof TextAnimationSelection, unknown>>;
    return normalizeTextAnimationSelection(parsed);
  } catch {
    return DEFAULT_TEXT_ANIMATION_SELECTION;
  }
}

export function getTextRevealCssVars(selection: TextAnimationSelection): Record<string, string> {
  const reveal = getRevealPreset(selection.reveal);
  const narrative = getNarrativePreset(selection.narrative);
  return {
    '--text-reveal-duration': `${reveal.durationMs}ms`,
    '--text-reveal-ease': reveal.cssEase,
    '--text-reveal-y': `${reveal.yOffsetPx}px`,
    '--text-reveal-scale': `${reveal.scaleFrom}`,
    '--text-reveal-delay-scale': `${reveal.delayScale}`,
    '--text-narrative-duration': `${narrative.durationMs}ms`,
    '--text-narrative-ease': narrative.cssEase,
    '--text-narrative-y': `${narrative.yOffsetPx}px`,
  };
}

export function getHeroMotionProps(
  preset: HeroAnimationPreset,
  index = 0,
  prefersReducedMotion = false,
) {
  if (prefersReducedMotion) {
    return {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      transition: { duration: 0.15, delay: 0 },
    };
  }

  return {
    initial: preset.useClipMask
      ? { opacity: 0, y: preset.yOffsetPx, clipPath: 'inset(0 0 100% 0)' }
      : { opacity: 0, y: preset.yOffsetPx },
    animate: preset.useClipMask
      ? { opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }
      : { opacity: 1, y: 0 },
    transition: {
      duration: preset.durationSec,
      delay: Math.max(0, index) * preset.delayStepSec,
      ease: preset.ease,
    },
  };
}

export function getInteractiveVariants(
  preset: InteractiveAnimationPreset,
  factor = 1,
  prefersReducedMotion = false,
) {
  if (prefersReducedMotion) {
    return {
      enter: { opacity: 0 },
      center: { opacity: 1 },
      exit: { opacity: 0 },
    };
  }

  const distance = preset.offsetPx * factor;
  if (preset.axis === 'x') {
    return {
      enter: (direction: number) => ({ opacity: 0, x: direction * distance }),
      center: { opacity: 1, x: 0 },
      exit: (direction: number) => ({ opacity: 0, x: direction * -distance }),
    };
  }
  if (preset.axis === 'y') {
    return {
      enter: (direction: number) => ({ opacity: 0, y: direction * distance }),
      center: { opacity: 1, y: 0 },
      exit: (direction: number) => ({ opacity: 0, y: direction * -distance }),
    };
  }
  return {
    enter: () => ({ opacity: 0, scale: preset.scaleFrom }),
    center: { opacity: 1, scale: 1 },
    exit: () => ({ opacity: 0, scale: preset.scaleFrom }),
  };
}

