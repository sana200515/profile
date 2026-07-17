



import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MoonIcon, SunIcon } from 'lucide-react';
import type { Theme } from '../hooks/useTheme';

interface ThemeToggleProps {
  theme: Theme;
  onToggle: () => void;
}

/** Accessible, animated light/dark theme switch. */
export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      className="relative flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/70 text-slate-700 transition-colors hover:border-brand-primary/50 hover:text-brand-primary dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:text-brand-accent">
      
      <AnimatePresence mode="wait" initial={false}>
        {theme === 'dark' ?
        <motion.span
          key="moon"
          initial={{ rotate: -90, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          exit={{ rotate: 90, opacity: 0 }}
          transition={{ duration: 0.2 }}>
          
            <MoonIcon className="h-5 w-5" />
          </motion.span> :

        <motion.span
          key="sun"
          initial={{ rotate: 90, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          exit={{ rotate: -90, opacity: 0 }}
          transition={{ duration: 0.2 }}>
          
            <SunIcon className="h-5 w-5" />
          </motion.span>
        }
      </AnimatePresence>
    </button>);

}