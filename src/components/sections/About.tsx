










import React from 'react';
import { motion } from 'framer-motion';
import { CodeIcon, RocketIcon, SparklesIcon } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import { SectionHeading } from '../ui/SectionHeading';

const CARDS = [
{
  Icon: CodeIcon,
  title: 'Who I Am',
  body: PROFILE.about
},
{
  Icon: RocketIcon,
  title: 'Career Objective',
  body: PROFILE.careerObjective
},
{
  Icon: SparklesIcon,
  title: 'My Journey',
  body: "I started with the fundamentals of the web and now build responsive, real-world projects while continuously exploring modern frameworks like React and TypeScript."
}];


/** About section — introduction, objective, and journey as glass cards. */
export function About() {
  return (
    <section id="about" className="relative w-full px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="About"
          title="A little about me"
          subtitle="An aspiring developer focused on clean code, thoughtful design, and continuous learning." />
        

        <div className="grid gap-6 md:grid-cols-3">
          {CARDS.map((card, i) =>
          <motion.article
            key={card.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -6 }}
            className="rounded-2xl border border-slate-200 bg-white/60 p-7 backdrop-blur-xl transition-colors hover:border-brand-primary/40 dark:border-white/10 dark:bg-white/5">
            
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-primary/15 to-brand-secondary/15 text-brand-primary">
                <card.Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-slate-900 dark:text-slate-50">
                {card.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {card.body}
              </p>
            </motion.article>
          )}
        </div>
      </div>
    </section>);

}