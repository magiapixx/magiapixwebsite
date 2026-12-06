import { useCallback, useEffect, useState } from 'react';
import About from './About';
import Contact from './Contact';
import CustomCursor from './CustomCursor';
import Home from './Home';
import { MenuProvider, useMenu } from './MenuContext';
import { matchPageRoute, normalizePathname, resolveInternalHref } from './routes';
import { findClosestElement } from './domTarget';
import { resolveScrollTarget } from './scrollConfig';
import { SmoothScrollProvider, useSmoothScroll } from './SmoothScrollContext';
import { TextAnimationProvider } from './TextAnimationContext';
import Work from './Work';
import WorkCaseStudy from './WorkCaseStudy';

function AppShell() {
  const [pathname, setPathname] = useState<string>(() =>
    normalizePathname(window.location.pathname)
  );
  const { closeMenu } = useMenu();
  const { scrollToTop, scrollToElement, resize } = useSmoothScroll();

  const scrollToHashOrTop = useCallback(
    (hash: string | null, immediateTop = false) => {
      const target = resolveScrollTarget(hash);
      if (target.type === 'top') {
        scrollToTop(immediateTop);
        return;
      }
      const attempt = (triesLeft: number) => {
        const el = document.getElementById(target.id);
        if (el) {
          resize();
          scrollToElement(el);
          return;
        }
        if (triesLeft > 0) {
          window.setTimeout(() => attempt(triesLeft - 1), 60);
        }
      };
      attempt(10);
    },
    [resize, scrollToElement, scrollToTop]
  );

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => resize());
    return () => window.cancelAnimationFrame(raf);
  }, [pathname, resize]);

  useEffect(() => {
    if (window.location.hash) {
      scrollToHashOrTop(window.location.hash.slice(1));
    }
  }, [scrollToHashOrTop]);

  useEffect(() => {
    const onPopState = () => {
      closeMenu();
      setPathname(normalizePathname(window.location.pathname));
      if (window.location.hash) {
        scrollToHashOrTop(window.location.hash.slice(1));
      } else {
        scrollToTop(true);
      }
    };

    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const anchor = findClosestElement(event.target, 'a[href]') as HTMLAnchorElement | null;
      if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) {
        return;
      }

      const rawHref = anchor.getAttribute('href');
      if (!rawHref) return;

      const resolved = resolveInternalHref(rawHref, window.location.pathname);
      if (!resolved) return;

      event.preventDefault();
      closeMenu();

      const nextUrl = resolved.hash
        ? `${resolved.pathname}#${resolved.hash}`
        : resolved.pathname;
      const currentPathname = normalizePathname(window.location.pathname);

      if (resolved.pathname === currentPathname) {
        if (window.location.hash !== (resolved.hash ? `#${resolved.hash}` : '')) {
          window.history.pushState({}, '', nextUrl);
        }
        scrollToHashOrTop(resolved.hash);
        return;
      }

      window.history.pushState({}, '', nextUrl);
      setPathname(resolved.pathname);
      if (resolved.hash) {
        scrollToHashOrTop(resolved.hash);
      } else {
        scrollToTop(true);
      }
    };

    window.addEventListener('popstate', onPopState);
    document.addEventListener('click', onClick);
    return () => {
      window.removeEventListener('popstate', onPopState);
      document.removeEventListener('click', onClick);
    };
  }, [closeMenu, scrollToHashOrTop, scrollToTop]);

  const route = matchPageRoute(pathname);
  if (route.page === 'work') return <Work />;
  if (route.page === 'work-case') return <WorkCaseStudy key={route.slug} slug={route.slug} />;
  if (route.page === 'about') return <About />;
  if (route.page === 'contact') return <Contact />;
  return <Home />;
}

export default function App() {
  return (
    <TextAnimationProvider>
      <MenuProvider>
        <SmoothScrollProvider>
          <CustomCursor />
          <AppShell />
        </SmoothScrollProvider>
      </MenuProvider>
    </TextAnimationProvider>
  );
}

