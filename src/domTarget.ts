export interface ClosestCapable {
  closest(selector: string): Element | null;
}

export function findClosestElement(
  target: EventTarget | null | undefined,
  selector: string,
): Element | null {
  if (!target || typeof target !== 'object') {
    return null;
  }

  const candidate = target as Partial<ClosestCapable> & {
    parentElement?: Partial<ClosestCapable> | null;
  };

  if (typeof candidate.closest === 'function') {
    return candidate.closest(selector);
  }

  const parent = candidate.parentElement;
  if (parent && typeof parent.closest === 'function') {
    return parent.closest(selector);
  }

  return null;
}

export function isInteractiveTarget(target: EventTarget | null | undefined): boolean {
  return Boolean(findClosestElement(target, 'a, button, [role="button"]'));
}
