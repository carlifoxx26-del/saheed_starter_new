'use client';

import { useEffect } from 'react';
import { useAppSelector } from '@/redux/hooks';
import { Toaster } from 'sonner';

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const darkMode = useAppSelector((state) => state.ui.darkMode);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <>
      {children}
      <Toaster theme={darkMode ? 'dark' : 'light'} position="top-right" richColors closeButton />
    </>
  );
}
