







import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/** Brief branded loading animation shown on initial mount. */
export function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading &&
      <motion.div
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-brand-bg"
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}>
        
          <motion.div
          className="relative h-16 w-16"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3 }}>
          
            <motion.span
            className="absolute inset-0 rounded-2xl border-2 border-brand-primary/30"
            animate={{ rotate: 360 }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }} />
          
            <motion.span
            className="absolute inset-0 rounded-2xl border-2 border-transparent border-t-brand-accent"
            animate={{ rotate: 360 }}
            transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }} />
          
            <span className="absolute inset-0 flex items-center justify-center font-display text-lg font-bold text-white">
              F
            </span>
          </motion.div>
          <motion.p
          className="mt-6 text-sm font-medium tracking-widest text-slate-400"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}>
          
            LOADING
          </motion.p>
        </motion.div>
      }
    </AnimatePresence>);

}