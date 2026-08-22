import React, { useEffect, useState } from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';

export const ThemeToggle: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>('light');
  const [isDarkEffective, setIsDarkEffective] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const storedTheme = (localStorage.getItem('binzeo-theme') as 'light' | 'dark' | 'system') || 'light';
    setTheme(storedTheme);

    const applyTheme = (t: 'light' | 'dark' | 'system') => {
      if (t === 'dark') {
        root.classList.add('dark');
        setIsDarkEffective(true);
      } else if (t === 'light') {
        root.classList.remove('dark');
        setIsDarkEffective(false);
      } else {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (prefersDark) {
          root.classList.add('dark');
          setIsDarkEffective(true);
        } else {
          root.classList.remove('dark');
          setIsDarkEffective(false);
        }
      }
    };

    applyTheme(storedTheme);
  }, []);

  const cycleTheme = () => {
    const root = document.documentElement;
    let nextTheme: 'light' | 'dark' | 'system' = 'dark';
    if (theme === 'light') nextTheme = 'dark';
    else if (theme === 'dark') nextTheme = 'system';
    else nextTheme = 'light';

    setTheme(nextTheme);
    localStorage.setItem('binzeo-theme', nextTheme);

    if (nextTheme === 'dark') {
      root.classList.add('dark');
      setIsDarkEffective(true);
    } else if (nextTheme === 'light') {
      root.classList.remove('dark');
      setIsDarkEffective(false);
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (prefersDark) {
        root.classList.add('dark');
        setIsDarkEffective(true);
      } else {
        root.classList.remove('dark');
        setIsDarkEffective(false);
      }
    }
  };

  return (
    <button
      id="theme-toggle-btn"
      onClick={cycleTheme}
      title={`Theme: ${theme.toUpperCase()} (Click to cycle Light / Dark / System)`}
      aria-label="Toggle Theme"
      className={`p-1.5 rounded-full bg-black/[0.04] hover:bg-black/[0.08] dark:bg-white/[0.06] dark:hover:bg-white/[0.12] text-neutral-700 dark:text-neutral-300 transition-all duration-300 cursor-pointer border border-black/[0.04] dark:border-white/[0.06] ${className}`}
    >
      {theme === 'system' ? (
        <Monitor className="w-3.5 h-3.5 text-neutral-500" />
      ) : isDarkEffective ? (
        <Sun className="w-3.5 h-3.5 text-amber-400 transition-transform duration-300" />
      ) : (
        <Moon className="w-3.5 h-3.5 text-neutral-700 transition-transform duration-300" />
      )}
    </button>
  );
};
