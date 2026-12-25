import { type ReactNode, useCallback, useLayoutEffect, useState } from 'react';
import { ThemeContext } from './ThemeContext.ts';
import type { Theme } from '../types/types.ts';

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');

  useLayoutEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prevState) => (prevState === 'light' ? 'dark' : 'light'));
  }, [setTheme]);

  return <ThemeContext value={{ theme, toggleTheme }}>{children}</ThemeContext>;
}
