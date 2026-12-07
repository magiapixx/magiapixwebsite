export type WorkSlug = 'lukaku' | 'makanaki' | 'veritas' | 'kikiski' | 'veloura';

export type PageRoute =
  | { page: 'home' }
  | { page: 'work' }
  | { page: 'work-case'; slug: WorkSlug }
  | { page: 'about' }
  | { page: 'contact' };

const TOP_LEVEL_SEGMENTS = new Set(['work', 'about', 'contact']);
const KNOWN_WORK_SLUGS = new Set<string>(['lukaku', 'makanaki', 'veritas', 'kikiski', 'veloura']);

export function normalizePathname(pathname: string): string {
  const clean = pathname.split(/[?#]/)[0] || '/';
  const normalized = clean.replace(/\/+$/, '') || '/';
  return normalized.startsWith('/') ? normalized : `/${normalized}`;
}

export function extractHash(href: string): string | null {
  const idx = href.indexOf('#');
  if (idx < 0) return null;
  const hash = href.slice(idx + 1).trim();
  return hash || null;
}

export function resolveInternalHref(
  href: string,
  currentPathname: string
): { pathname: string; hash: string | null } | null {
  const trimmed = href.trim();
  if (!trimmed) return null;
  if (/^(https?:|mailto:|tel:|javascript:)/i.test(trimmed)) return null;

  const hash = extractHash(trimmed);
  const pathPart = trimmed.split('#')[0];

  if (!pathPart) {
    return { pathname: normalizePathname(currentPathname), hash };
  }

  if (pathPart === './' || pathPart === '../' || pathPart === '/') {
    return { pathname: '/', hash };
  }

  if (pathPart.startsWith('./')) {
    const rest = pathPart.slice(2).replace(/\/+$/, '');
    if (!rest) return { pathname: '/', hash };
    const firstSeg = rest.split('/')[0];
    if (TOP_LEVEL_SEGMENTS.has(firstSeg)) {
      return { pathname: `/${rest}`, hash };
    }
    if (KNOWN_WORK_SLUGS.has(firstSeg) || currentPathname.startsWith('/work')) {
      return { pathname: `/work/${rest}`, hash };
    }
    return { pathname: `/${rest}`, hash };
  }

  if (pathPart.startsWith('../')) {
    const rest = pathPart.slice(3).replace(/\/+$/, '');
    return { pathname: rest ? `/${rest}` : '/', hash };
  }

  if (pathPart.startsWith('/')) {
    return { pathname: normalizePathname(pathPart), hash };
  }

  return { pathname: normalizePathname(`/${pathPart}`), hash };
}

export function matchPageRoute(pathname: string): PageRoute {
  const normalized = normalizePathname(pathname);
  if (normalized === '/work') return { page: 'work' };
  if (normalized === '/about') return { page: 'about' };
  if (normalized === '/contact') return { page: 'contact' };
  if (normalized.startsWith('/work/')) {
    const slug = normalized.slice('/work/'.length);
    if (slug === 'yakubu') {
      return { page: 'work-case', slug: 'veloura' };
    }
    if (slug === 'zanku') {
      return { page: 'work-case', slug: 'veritas' };
    }
    if (KNOWN_WORK_SLUGS.has(slug)) {
      return { page: 'work-case', slug: slug as WorkSlug };
    }
    return { page: 'work' };
  }
  return { page: 'home' };
}
