import React from 'react';
import { motion } from 'framer-motion';
import { Database, Layers, Server, Sparkles } from 'lucide-react';
import { INTERESTS_DATA, PROFILE_DATA } from '../config/portfolioData';
import { SectionHeading } from './SectionHeading';

const INTEREST_ICONS: Record<string, React.ReactNode> = {
  frontend: <Layers className="h-6 w-6 text-cyanx-300" />,
  backend: <Server className="h-6 w-6 text-gold-300" />,
  database: <Database className="h-6 w-6 text-emerald-300" />,
};

export const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-white/[0.06] bg-obsidian-900 py-24 sm:py-28"
    >
      <div className="pointer-events-none absolute right-0 top-24 h-80 w-80 rounded-full bg-cyanx-500/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Profile & Focus"
          title="About Me"
          subtitle="Bridging clean visual craft with resilient backend architecture and thoughtful data modeling."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel relative overflow-hidden rounded-3xl p-7 sm:p-9 lg:col-span-5"
          >
            <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-gold-400/10 blur-2xl" />
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold-400/25 bg-gold-400/10 px-3 py-1 font-mono text-xs text-gold-300">
              <Sparkles className="h-3.5 w-3.5" />
              Full Stack Engineering
            </div>

            <h3 className="font-display text-2xl font-bold text-white">
              Crafting End-to-End Web Applications
            </h3>

            <p className="mt-4 text-base leading-relaxed text-slate-300">
              {PROFILE_DATA.aboutBio}
            </p>

            <div className="mt-7 grid grid-cols-2 gap-3 border-t border-white/10 pt-6">
              <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
                <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Core Stack
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  React, Node.js, PHP &amp; Python
                </p>
              </div>
              <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
                <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                  Data Layer
                </p>
                <p className="mt-1 text-sm font-semibold text-white">
                  MySQL &amp; MongoDB
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Interests Grid */}
          <div className="lg:col-span-7">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-cyanx-300">
                Interests &amp; Specializations
              </h3>
              <span className="h-px flex-1 bg-gradient-to-r from-cyanx-400/30 to-transparent ml-4" />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1">
              {INTERESTS_DATA.map((interest, idx) => (
                <motion.article
                  key={interest.id}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -4 }}
                  className="group glass-card-subtle relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:border-cyanx-400/40 hover:shadow-glow-cyan"
                >
                  <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-cyanx-400/5 transition-transform duration-500 group-hover:scale-150 group-hover:bg-cyanx-400/10" />

                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] transition-transform duration-300 group-hover:scale-105 group-hover:border-cyanx-400/30">
                      {INTEREST_ICONS[interest.id]}
                    </div>

                    <div className="flex-1">
                      <h4 className="font-display text-lg font-bold tracking-wide text-white transition-colors group-hover:text-cyanx-300">
                        {interest.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {interest.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {interest.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-white/10 bg-obsidian-950/70 px-2.5 py-1 font-mono text-[11px] text-slate-300 transition-colors group-hover:border-cyanx-400/25 group-hover:text-cyanx-200"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
