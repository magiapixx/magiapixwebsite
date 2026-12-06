export const TESTIMONIAL_ENTRY_HOLD_MS = 1200;
export const TESTIMONIAL_AUTOPLAY_MS = 5000;

export function getAutoplayDelayMs(isInitialEntry: boolean): number {
  return isInitialEntry ? TESTIMONIAL_ENTRY_HOLD_MS : TESTIMONIAL_AUTOPLAY_MS;
}

export function getNextTestimonialIndex(current: number, total: number): number {
  if (total <= 0) return 0;
  const normalized = ((current % total) + total) % total;
  return (normalized + 1) % total;
}

export function getPrevTestimonialIndex(current: number, total: number): number {
  if (total <= 0) return 0;
  const normalized = ((current % total) + total) % total;
  return (normalized - 1 + total) % total;
}
