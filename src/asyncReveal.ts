import type { CSSProperties } from 'react';

export interface AsyncRevealOptions {
  stepMs?: number;
  baseMs?: number;
  maxMs?: number;
}

export function getAsyncRevealDelayMs(
  index: number,
  options: AsyncRevealOptions = {},
): number {
  const { stepMs = 85, baseMs = 0, maxMs = 480 } = options;
  const safeIndex = Number.isFinite(index) ? Math.max(0, Math.floor(index)) : 0;
  const rawDelay = Math.max(0, baseMs) + safeIndex * Math.max(0, stepMs);
  return Math.min(rawDelay, Math.max(0, maxMs));
}

export function asyncRevealProps(
  index: number,
  options: AsyncRevealOptions = {},
): { 'data-async-reveal': ''; style: CSSProperties } {
  const delayMs = getAsyncRevealDelayMs(index, options);
  return {
    'data-async-reveal': '',
    style: { '--async-delay': `${delayMs}ms` } as CSSProperties,
  };
}

export function lineRevealProps(
  index = 0,
  options: AsyncRevealOptions & { color?: string } = {},
): { 'data-line-reveal': ''; style: CSSProperties } {
  const { color, ...delayOptions } = options;
  const delayMs = getAsyncRevealDelayMs(index, delayOptions);
  const style: Record<string, string> = {
    '--line-delay': `${delayMs}ms`,
  };
  if (color) {
    style['--line-color'] = color;
  }
  return {
    'data-line-reveal': '',
    style: style as CSSProperties,
  };
}
