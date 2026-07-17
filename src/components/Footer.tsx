




import React from 'react';
import { motion } from 'framer-motion';
import { GithubIcon, MailIcon, MessageCircleIcon, ArrowUpIcon } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const SOCIALS = [
{ href: PROFILE.github, label: 'GitHub', Icon: GithubIcon },
{ href: `mailto:${PROFILE.email}`, label: 'Email', Icon: MailIcon },
{ href: PROFILE.whatsappLink, label: 'WhatsApp', Icon: MessageCircleIcon }];


/** Footer with copyright, social icons and a back-to-top control. */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative w-full border-t border-slate-200/70 px-5 py-10 dark:border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-primary to-brand-secondary font-display text-lg font-bold text-white">
            F
          </span>
          <span className="font-display font-semibold text-slate-900 dark:text-slate-50">
            {PROFILE.name}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {SOCIALS.map(({ href, label, Icon }) =>
          <motion.a
            key={label}
            href={href}
            target={href.startsWith('mailto') ? undefined : '_blank'}
            rel="noreferrer"
            aria-label={label}
            whileHover={{ y: -3, scale: 1.1 }}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-colors hover:border-brand-primary/50 hover:text-brand-primary dark:border-white/10 dark:text-slate-300 dark:hover:text-brand-accent">
            
              <Icon className="h-5 w-5" />
            </motion.a>
          )}
        </div>

        <motion.a
          href="#home"
          whileHover={{ y: -3 }}
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:border-brand-primary/50 hover:text-brand-primary dark:border-white/10 dark:text-slate-300">
          
          Back to top
          <ArrowUpIcon className="h-4 w-4" />
        </motion.a>
      </div>

      <p className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400">
        © {year} {PROFILE.name}. Built with React, TypeScript &amp; Tailwind CSS.
      </p>
    </footer>);

}