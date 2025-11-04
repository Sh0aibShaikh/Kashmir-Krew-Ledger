import { useState, useEffect } from 'react';

/**
 * Custom hook for managing dark mode state with localStorage persistence
 * @returns {[boolean, React.Dispatch<React.SetStateAction<boolean>>]} - [isDark, setIsDark]
 */
export const useDarkMode = (): [boolean, React.Dispatch<React.SetStateAction<boolean>>] => {
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem('kashmir-krew-theme');
    return saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('kashmir-krew-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('kashmir-krew-theme', 'light');
    }
  }, [isDark]);

  return [isDark, setIsDark];
};

