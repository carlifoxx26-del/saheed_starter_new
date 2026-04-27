'use client';

import { Moon, Sun } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '@/redux/hooks';
import { toggleDarkMode } from '@/redux/slices/uiSlice';

export default function ThemeToggle() {
  const dispatch = useAppDispatch();
  const darkMode = useAppSelector((state) => state.ui.darkMode);

  return (
    <button
      onClick={() => dispatch(toggleDarkMode())}
      className="fixed top-6 right-6 flex h-10 w-10 items-center justify-center rounded-full bg-white text-zinc-900 shadow-lg transition-all hover:scale-110 active:scale-95 dark:bg-zinc-800 dark:text-white"
      aria-label="Toggle dark mode"
    >
      {darkMode ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
}
