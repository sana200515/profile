
import React from 'react';
import { useTheme } from './hooks/useTheme';
import { Preloader } from './components/Preloader';
import { ScrollProgress } from './components/ScrollProgress';
import { ScrollToTop } from './components/ScrollToTop';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Education } from './components/sections/Education';
import { Contact } from './components/sections/Contact';

export function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen w-full bg-brand-text text-slate-900 transition-colors duration-300 dark:bg-brand-bg dark:text-slate-50">
      <Preloader />
      <ScrollProgress />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero />
        <About />
        <Skills />
        <Education />
        <Contact />
      </main>

      <Footer />
      <ScrollToTop />
    </div>);

}