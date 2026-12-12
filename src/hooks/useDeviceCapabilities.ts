import { useEffect, useState } from 'react';

export function useIsMacPlatform(): boolean {
  const [isMac] = useState<boolean>(() => {
    if (typeof navigator === 'undefined') return true;
    const source = navigator.platform || navigator.userAgent;
    return /Mac|iPhone|iPad|iPod/i.test(source);
  });

  return isMac;
}

export function useHasFinePointer(): boolean {
  const [hasFinePointer, setHasFinePointer] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setHasFinePointer(mediaQuery.matches);
    update();
    mediaQuery.addEventListener('change', update);
    return () => mediaQuery.removeEventListener('change', update);
  }, []);

  return hasFinePointer;
}
