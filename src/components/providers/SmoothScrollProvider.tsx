import Lenis from 'lenis';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from 'react';
import { usePreferences } from '../../context/PreferencesContext';

interface SmoothScrollContextValue {
  scrollTo: (target: string | number) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
});

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const { calmMode } = usePreferences();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (calmMode) {
      lenisRef.current?.destroy();
      lenisRef.current = null;
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    let rafId = 0;

    function raf(time: number) {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    }

    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [calmMode]);

  const scrollTo = useCallback(
    (target: string | number) => {
      if (typeof target === 'number') {
        if (!calmMode && lenisRef.current) {
          lenisRef.current.scrollTo(target);
          return;
        }
        window.scrollTo({ top: target, behavior: 'auto' });
        return;
      }

      const element = document.querySelector<HTMLElement>(target);
      if (!element) return;

      if (!calmMode && lenisRef.current) {
        lenisRef.current.scrollTo(element, { offset: -88 });
        return;
      }

      const top = Math.max(
        0,
        element.getBoundingClientRect().top + window.scrollY - 88
      );
      window.scrollTo({ top, behavior: 'auto' });
    },
    [calmMode]
  );

  return (
    <SmoothScrollContext.Provider value={{ scrollTo }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll(): SmoothScrollContextValue {
  return useContext(SmoothScrollContext);
}
