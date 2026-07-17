import React from "react";
import { motion } from "framer-motion";
import { Code2Icon, PaletteIcon, FileCodeIcon, SmartphoneIcon, GitBranchIcon, GithubIcon, TerminalIcon, AtomIcon, BracesIcon, BoxIcon } from "lucide-react";
import { SKILLS } from "../../data/portfolio";
import { SectionHeading } from "../ui/SectionHeading";
const ICON_MAP: Record<string, BoxIcon> = {
  HTML: Code2Icon,
  CSS: PaletteIcon,
  JavaScript: FileCodeIcon,
  'Responsive Web Design': SmartphoneIcon,
  Git: GitBranchIcon,
  GitHub: GithubIcon,
  'Visual Studio Code': TerminalIcon,
  'Basic React': AtomIcon,
  'Basic TypeScript': BracesIcon
};
const LEVEL_STYLES: Record<string, string> = {
  Comfortable: 'bg-brand-accent/15 text-brand-accent',
  Familiar: 'bg-brand-primary/15 text-brand-primary',
  Learning: 'bg-brand-secondary/15 text-brand-secondary'
};

/** Responsive grid of animated, hoverable skill cards. */
export function Skills() {
  return <section id="skills" className="relative w-full px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="Skills" title="Technologies I work with" subtitle="The tools and languages I use to build clean, responsive websites." />

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-3">
          {SKILLS.map((skill, i) => {
          const Icon = ICON_MAP[skill.name] ?? Code2Icon;
          return <motion.div key={skill.name} initial={{
            opacity: 0,
            y: 24,
            scale: 0.96
          }} whileInView={{
            opacity: 1,
            y: 0,
            scale: 1
          }} viewport={{
            once: true,
            margin: '-50px'
          }} transition={{
            duration: 0.4,
            delay: i * 0.06
          }} whileHover={{
            y: -6
          }} className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white/60 p-6 backdrop-blur-xl transition-colors hover:border-brand-primary/40 dark:border-white/10 dark:bg-white/5">
                <div className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-primary/0 to-brand-secondary/0 opacity-0 transition-opacity group-hover:opacity-100 group-hover:from-brand-primary/5 group-hover:to-brand-secondary/5" />
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-primary/15 to-brand-secondary/15 text-brand-primary transition-transform group-hover:scale-110">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-slate-900 dark:text-slate-50">
                  {skill.name}
                </h3>
                <span className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-semibold ${LEVEL_STYLES[skill.level]}`}>
                  {skill.level}
                </span>
              </motion.div>;
        })}
        </div>
      </div>
    </section>;
}