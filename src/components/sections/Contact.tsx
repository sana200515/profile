import React, { useState } from "react";
import { motion } from "framer-motion";
import { MailIcon, GithubIcon, MessageCircleIcon, MapPinIcon, CopyIcon, CheckIcon, BoxIcon } from "lucide-react";
import { PROFILE } from "../../data/portfolio";
import { SectionHeading } from "../ui/SectionHeading";
interface ContactItem {
  label: string;
  value: string;
  Icon: BoxIcon;
  href?: string;
  copyable: boolean;
}
const ITEMS: ContactItem[] = [{
  label: 'Email',
  value: PROFILE.email,
  Icon: MailIcon,
  href: `mailto:${PROFILE.email}`,
  copyable: true
}, {
  label: 'GitHub',
  value: 'github.com/sana200515',
  Icon: GithubIcon,
  href: PROFILE.github,
  copyable: false
}, {
  label: 'WhatsApp',
  value: PROFILE.whatsapp,
  Icon: MessageCircleIcon,
  href: PROFILE.whatsappLink,
  copyable: true
}, {
  label: 'Location',
  value: PROFILE.location,
  Icon: MapPinIcon,
  copyable: false
}];

/** Contact section with clickable channels and copy-to-clipboard support. */
export function Contact() {
  const [copied, setCopied] = useState<string | null>(null);
  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
      setTimeout(() => setCopied((c) => c === label ? null : c), 1800);
    } catch {

      /* clipboard unavailable — silently ignore */}
  };
  return <section id="contact" className="relative w-full px-5 py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="Contact" title="Let's work together" subtitle="Have an opportunity or just want to say hi? Reach out through any of these channels." />

        <div className="grid gap-5 sm:grid-cols-2">
          {ITEMS.map((item, i) => <motion.div key={item.label} initial={{
          opacity: 0,
          y: 24
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true,
          margin: '-50px'
        }} transition={{
          duration: 0.45,
          delay: i * 0.08
        }} whileHover={{
          y: -4
        }} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white/60 p-5 backdrop-blur-xl transition-colors hover:border-brand-primary/40 dark:border-white/10 dark:bg-white/5">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-primary/15 to-brand-secondary/15 text-brand-primary">
                <item.Icon className="h-6 w-6" />
              </span>

              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  {item.label}
                </p>
                {item.href ? <a href={item.href} target={item.href.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer" className="block truncate text-sm font-medium text-slate-900 transition-colors hover:text-brand-primary dark:text-slate-100">
                    {item.value}
                  </a> : <p className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                    {item.value}
                  </p>}
              </div>

              {item.copyable && <button type="button" onClick={() => handleCopy(item.label, item.value)} aria-label={`Copy ${item.label}`} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:border-brand-primary/50 hover:text-brand-primary dark:border-white/10 dark:text-slate-400">
                  {copied === item.label ? <CheckIcon className="h-4 w-4 text-brand-accent" /> : <CopyIcon className="h-4 w-4" />}
                </button>}
            </motion.div>)}
        </div>
      </div>
    </section>;
}