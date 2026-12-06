import 'lenis/dist/lenis.css';
import Lenis from 'lenis';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from 'react';
import { useMenu } from './MenuContext';
import { LENIS_CONFIG } from './scrollConfig';

interface SmoothScrollContextValue {
  scrollToTop: (immediate?: boolean) => void;
  scrollToElement: (element: HTMLElement, options?: { immediate?: boolean; offset?: number }) => void;
  resize: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollToTop: (immediate = false) => {
    window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' });
  },
  scrollToElement: (element, options) => {
    element.scrollIntoView({
      behavior: options?.immediate ? 'auto' : 'smooth',
      block: 'start',
    });
  },
  resize: () => {},
});

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const { isOpen } = useMenu();

  useEffect(() => {
    const lenis = new Lenis(LENIS_CONFIG);
    lenisRef.current = lenis;

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    if (isOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [isOpen]);

  const scrollToTop = useCallback((immediate = false) => {
    const lenis = lenisRef.current;
    if (lenis) {
      if (lenis.isStopped) {
        lenis.start();
      }
      lenis.scrollTo(0, {
        immediate,
        force: true,
        duration: immediate ? undefined : 1.35,
      });
      return;
    }
    window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' });
  }, []);

  const scrollToElement = useCallback(
    (element: HTMLElement, options?: { immediate?: boolean; offset?: number }) => {
      const lenis = lenisRef.current;
      const immediate = options?.immediate ?? false;
      const offset = options?.offset ?? 0;

      if (lenis) {
        if (lenis.isStopped) {
          lenis.start();
        }
        lenis.scrollTo(element, {
          immediate,
          offset,
          force: true,
          duration: immediate ? undefined : 1.25,
        });
        return;
      }

      element.scrollIntoView({
        behavior: immediate ? 'auto' : 'smooth',
        block: 'start',
      });
    },
    []
  );

  const resize = useCallback(() => {
    lenisRef.current?.resize();
  }, []);

  return (
    <SmoothScrollContext.Provider value={{ scrollToTop, scrollToElement, resize }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}
