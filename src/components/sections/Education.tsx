















import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCapIcon } from 'lucide-react';
import { EDUCATION } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

/** Animated vertical timeline of education & milestones. */
export function Education() {
  return (
    <section id="education" className="relative w-full px-5 py-24">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="Education"
          title="My academic journey"
          subtitle="Milestones that shaped my path toward web development." />
        

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 top-2 h-full w-px bg-gradient-to-b from-brand-primary via-brand-secondary to-brand-accent md:left-1/2" />

          <div className="space-y-10">
            {EDUCATION.map((entry, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={`${entry.title}-${i}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5 }}
                  className={`relative flex flex-col pl-12 md:w-1/2 md:pl-0 ${
                  isLeft ? 'md:ml-0 md:pr-10 md:text-right' : 'md:ml-auto md:pl-10'}`
                  }>
                  
                  {/* Node */}
                  <span
                    className={`absolute left-4 top-1 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-br from-brand-primary to-brand-secondary text-white shadow-md shadow-brand-primary/40 md:left-auto ${
                    isLeft ?
                    'md:right-0 md:translate-x-1/2' :
                    'md:left-0 md:-translate-x-1/2'}`
                    }>
                    
                    <GraduationCapIcon className="h-4 w-4" />
                  </span>

                  <motion.article
                    whileHover={{ y: -4 }}
                    className="rounded-2xl border border-slate-200 bg-white/60 p-6 backdrop-blur-xl transition-colors hover:border-brand-primary/40 dark:border-white/10 dark:bg-white/5">
                    
                    <span className="inline-block rounded-full bg-brand-primary/10 px-3 py-1 text-xs font-semibold text-brand-primary">
                      {entry.year}
                    </span>
                    <h3 className="mt-3 font-display text-base font-semibold text-slate-900 dark:text-slate-50">
                      {entry.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {entry.description}
                    </p>
                  </motion.article>
                </motion.div>);

            })}
          </div>
        </div>
      </div>
    </section>);

}