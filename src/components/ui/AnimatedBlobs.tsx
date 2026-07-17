



import React from 'react';

/**
 * Decorative animated background blobs. Rendered behind content with low
 * opacity to create depth without distracting from the foreground.
 */
export function AnimatedBlobs() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      
      <div className="animate-blob absolute -left-24 top-10 h-72 w-72 rounded-full bg-brand-primary opacity-25 blur-3xl dark:opacity-30" />
      <div className="animate-blob animation-delay-2000 absolute right-0 top-1/3 h-80 w-80 rounded-full bg-brand-secondary opacity-20 blur-3xl dark:opacity-25" />
      <div className="animate-blob animation-delay-4000 absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-brand-accent opacity-20 blur-3xl dark:opacity-25" />
    </div>);

}