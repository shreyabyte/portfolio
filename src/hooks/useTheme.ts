import { useLayoutEffect, useState } from 'react';
import type { ThemeMode } from '../types';

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
  );

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('theme_preference', theme);
    } catch {
      // Theme switching still works when storage is disabled.
    }
  }, [theme]);

  return {
    theme,
    toggleTheme: () => setTheme(current => current === 'dark' ? 'light' : 'dark'),
  };
}
