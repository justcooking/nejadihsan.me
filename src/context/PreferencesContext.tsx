import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type ThemeMode = 'dark' | 'warm';

interface PreferencesContextValue {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  calmMode: boolean;
  setCalmMode: (calm: boolean) => void;
  toggleCalmMode: () => void;
}

export const THEME_STORAGE_KEY = 'nejad-theme';
const CALM_STORAGE_KEY = 'nejadihsan-calm-mode';

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'dark';
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'dark' || stored === 'warm') {
      return stored;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return 'dark';
}

function getInitialCalmMode(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const stored = window.localStorage.getItem(CALM_STORAGE_KEY);
    if (stored === 'true') return true;
    if (stored === 'false') return false;
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(getInitialTheme);
  const [calmMode, setCalmModeState] = useState<boolean>(getInitialCalmMode);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'warm') {
      root.classList.add('theme-warm');
    } else {
      root.classList.remove('theme-warm');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.calmMode = calmMode ? 'true' : 'false';
    try {
      window.localStorage.setItem(CALM_STORAGE_KEY, String(calmMode));
    } catch {
      // Ignore storage access errors
    }
  }, [calmMode]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event: MediaQueryListEvent) => {
      try {
        const stored = window.localStorage.getItem(CALM_STORAGE_KEY);
        if (stored === null) {
          setCalmModeState(event.matches);
        }
      } catch {
        setCalmModeState(event.matches);
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const setTheme = useCallback((nextTheme: ThemeMode) => {
    setThemeState(nextTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'dark' ? 'warm' : 'dark'));
  }, []);

  const setCalmMode = useCallback((calm: boolean) => {
    setCalmModeState(calm);
  }, []);

  const toggleCalmMode = useCallback(() => {
    setCalmModeState((prev) => !prev);
  }, []);

  const value = useMemo<PreferencesContextValue>(
    () => ({
      theme,
      setTheme,
      toggleTheme,
      calmMode,
      setCalmMode,
      toggleCalmMode,
    }),
    [theme, setTheme, toggleTheme, calmMode, setCalmMode, toggleCalmMode]
  );

  return (
    <PreferencesContext.Provider value={value}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences(): PreferencesContextValue {
  const context = useContext(PreferencesContext);
  if (!context) {
    throw new Error('usePreferences must be used within a PreferencesProvider');
  }
  return context;
}
