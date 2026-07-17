







import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MenuIcon, XIcon } from 'lucide-react';
import { NAV_ITEMS } from '../data/portfolio';
import { useActiveSection } from '../hooks/useActiveSection';
import { ThemeToggle } from './ThemeToggle';
import type { Theme } from '../hooks/useTheme';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
}

const SECTION_IDS = NAV_ITEMS.map((i) => i.href.replace('#', ''));

/** Sticky, glassmorphic navigation bar with active highlighting + mobile menu. */
export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
      scrolled ?
      'border-b border-slate-200/70 bg-white/70 backdrop-blur-xl dark:border-white/10 dark:bg-brand-bg/70' :
      'border-b border-transparent bg-transparent'}`
      }>
      
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        {/* Animated logo */}
        <a href="#home" className="group flex items-center gap-2" aria-label="Home">
          <motion.span
            whileHover={{ rotate: 8, scale: 1.05 }}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-primary to-brand-secondary font-display text-lg font-bold text-white shadow-md shadow-brand-primary/30">
            
            F
          </motion.span>
          <span className="font-display text-lg font-semibold text-slate-900 dark:text-slate-50">
            Sana<span className="text-brand-primary">.</span>
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const id = item.href.replace('#', '');
            const isActive = active === id;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`relative rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  isActive ?
                  'text-brand-primary' :
                  'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'}`
                  }>
                  
                  {item.label}
                  {isActive &&
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-10 rounded-lg bg-brand-primary/10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }} />

                  }
                </a>
              </li>);

          })}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/70 text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 md:hidden">
            
            {menuOpen ? <XIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen &&
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="overflow-hidden border-t border-slate-200/70 bg-white/90 backdrop-blur-xl dark:border-white/10 dark:bg-brand-bg/90 md:hidden">
          
            <ul className="flex flex-col gap-1 px-5 py-4">
              {NAV_ITEMS.map((item) => {
              const id = item.href.replace('#', '');
              const isActive = active === id;
              return (
                <li key={item.href}>
                    <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                    isActive ?
                    'bg-brand-primary/10 text-brand-primary' :
                    'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/5'}`
                    }>
                    
                      {item.label}
                    </a>
                  </li>);

            })}
            </ul>
          </motion.div>
        }
      </AnimatePresence>
    </motion.header>);

}