import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
}) => {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={isCentered ? 'mx-auto mb-14 max-w-3xl text-center' : 'mb-12 max-w-2xl text-left'}
    >
      <div
        className={`mb-3 inline-flex items-center gap-2 rounded-full border border-cyanx-400/25 bg-cyanx-400/10 px-3.5 py-1 font-mono text-xs font-medium uppercase tracking-[0.2em] text-cyanx-300 ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
        {eyebrow}
      </div>

      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>

      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
