import React, { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react'; // optional icon library (install below)

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  // Load saved theme on mount
  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
      setDark(true);
    }
  }, []);

  // Toggle theme and save preference
  const toggleTheme = () => {
    const root = document.documentElement;
    if (dark) {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    } else {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
    setDark(!dark);
  };

  return (
    <button
      onClick={toggleTheme}
      className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-300 dark:border-gray-700 
                 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200 
                 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
      aria-label="Toggle theme"
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
