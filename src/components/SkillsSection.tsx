import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SKILLS_DATA } from '../config/portfolioData';
import { SkillCategory } from '../types/portfolio';
import { SectionHeading } from './SectionHeading';

const CATEGORIES: ('All' | SkillCategory)[] = [
  'All',
  'Frontend',
  'Backend',
  'Database & Data',
  'Tools',
];

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | SkillCategory>('All');

  const filteredSkills =
    selectedCategory === 'All'
      ? SKILLS_DATA
      : SKILLS_DATA.filter((skill) => skill.category === selectedCategory);

  return (
    <section
      id="skill"
      className="relative overflow-hidden border-t border-white/[0.06] bg-obsidian-900 py-24 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyanx-400/30 to-transparent" />
      <div className="pointer-events-none absolute -left-24 bottom-12 h-80 w-80 rounded-full bg-cyanx-500/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Arsenal"
          title="My Skills"
          subtitle="Full-stack languages, frameworks, databases, and developer tooling powering every build."
        />

        {/* Interactive Filter Bar */}
        <div className="mb-12 flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            const count =
              category === 'All'
                ? SKILLS_DATA.length
                : SKILLS_DATA.filter((s) => s.category === category).length;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`relative rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors sm:text-sm ${
                  isActive
                    ? 'text-obsidian-950'
                    : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:border-cyanx-400/40 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skillCategoryPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-cyanx-300 to-gold-300"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  {category}
                  <span
                    className={`font-mono text-[11px] ${
                      isActive ? 'text-obsidian-950/75' : 'text-slate-400'
                    }`}
                  >
                    ({count})
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, idx) => (
              <motion.div
                layout
                key={skill.id}
                initial={{ opacity: 0, scale: 0.92, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 12 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx * 0.03, 0.25),
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ y: -6 }}
                className="group glass-panel relative flex flex-col justify-between overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:border-cyanx-400/45 hover:shadow-glow-cyan"
              >
                {/* Hover Radial Glow */}
                <div
                  className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-35"
                  style={{ backgroundColor: skill.accentColor }}
                />

                <div className="flex flex-col items-center text-center">
                  {/* Frosted Icon Badge */}
                  <div className="relative mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] p-3 shadow-inner transition-transform duration-300 group-hover:scale-110 group-hover:border-white/25">
                    <img
                      src={skill.icon}
                      alt={skill.name}
                      loading="lazy"
                      className="h-10 w-10 object-contain"
                    />
                  </div>

                  <h3 className="font-display text-sm font-bold tracking-wide text-white transition-colors group-hover:text-cyanx-300">
                    {skill.name}
                  </h3>

                  <span className="mt-1 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    {skill.category}
                  </span>
                </div>

                {/* Animated Progress Indicator */}
                <div className="mt-4">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.proficiency}%` }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: 0.9,
                        delay: Math.min(idx * 0.03, 0.3),
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="h-full rounded-full"
                      style={{
                        background: `linear-gradient(90deg, ${skill.accentColor}, #67e8f9)`,
                      }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
