








import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRightIcon,
  GithubIcon,
  MailIcon,
  MessageCircleIcon,
  MapPinIcon } from
'lucide-react';
import { PROFILE } from '../../data/portfolio';
import { AnimatedBlobs } from '../ui/AnimatedBlobs';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } }
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
};

/** Full-height introduction with animated headline, CTAs and social links. */
export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full items-center overflow-hidden px-5 pt-24">
      
      <AnimatedBlobs />
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto flex max-w-3xl flex-col items-center text-center">
        
        <motion.span
          variants={item}
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/60 px-4 py-1.5 text-sm font-medium text-slate-600 backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
          
          <MapPinIcon className="h-4 w-4 text-brand-accent" />
          {PROFILE.location}
        </motion.span>

        <motion.h1
          variants={item}
          className="mt-6 font-display text-4xl font-extrabold leading-tight text-slate-900 dark:text-slate-50 sm:text-6xl">
          
          Hi, I'm{' '}
          <span className="bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent bg-clip-text text-transparent">
            {PROFILE.name}
          </span>
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-4 font-display text-xl font-semibold text-brand-primary sm:text-2xl">
          
          {PROFILE.title}
        </motion.p>

        <motion.p
          variants={item}
          className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
          
          {PROFILE.about}
        </motion.p>

        {/* CTAs */}
        <motion.div variants={item} className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <motion.a
            href="#contact"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-primary/30 transition-shadow hover:shadow-xl hover:shadow-brand-primary/40">
            
            Get in touch
            <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </motion.a>
          <motion.a
            href="#about"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white/50 px-6 py-3 text-sm font-semibold text-slate-700 backdrop-blur transition-colors hover:border-brand-primary/50 hover:text-brand-primary dark:border-white/15 dark:bg-white/5 dark:text-slate-200">
            
            Learn more
          </motion.a>
        </motion.div>

        {/* Social icons */}
        <motion.div variants={item} className="mt-10 flex items-center gap-4">
          {[
          { href: PROFILE.github, label: 'GitHub', Icon: GithubIcon },
          { href: `mailto:${PROFILE.email}`, label: 'Email', Icon: MailIcon },
          { href: PROFILE.whatsappLink, label: 'WhatsApp', Icon: MessageCircleIcon }].
          map(({ href, label, Icon }) =>
          <motion.a
            key={label}
            href={href}
            target={href.startsWith('mailto') ? undefined : '_blank'}
            rel="noreferrer"
            aria-label={label}
            whileHover={{ y: -4, scale: 1.1 }}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/60 text-slate-600 backdrop-blur transition-colors hover:border-brand-primary/50 hover:text-brand-primary dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:text-brand-accent">
            
              <Icon className="h-5 w-5" />
            </motion.a>
          )}
        </motion.div>
      </motion.div>
    </section>);

}