export function smoothExpoOut(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  return Math.min(1, 1.001 - Math.pow(2, -10 * t));
}

export const LENIS_CONFIG = {
  duration: 1.2,
  easing: smoothExpoOut,
  smoothWheel: true,
  wheelMultiplier: 0.95,
  touchMultiplier: 1.15,
  autoRaf: true,
  stopInertiaOnNavigate: true,
  respectReducedMotion: true,
} as const;

export type ScrollTarget = { type: 'top' } | { type: 'hash'; id: string };

export function resolveScrollTarget(hash: string | null | undefined): ScrollTarget {
  const cleaned = (hash ?? '').replace(/^#/, '').trim();
  if (!cleaned) {
    return { type: 'top' };
  }
  return { type: 'hash', id: cleaned };
}
