import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Award, BookOpen, Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION_DATA } from '../config/portfolioData';
import { SectionHeading } from './SectionHeading';

const MILESTONE_ICONS = [GraduationCap, BookOpen, Award];

export const EducationSection: React.FC = () => {
  const timelineRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="education"
      className="relative overflow-hidden border-t border-white/[0.06] bg-obsidian-950 py-24 sm:py-28"
    >
      <div className="pointer-events-none absolute left-1/4 top-20 h-96 w-96 rounded-full bg-gold-500/8 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-16 right-1/4 h-96 w-96 rounded-full bg-cyanx-500/8 blur-[130px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Academic Journey"
          title="Education"
          subtitle="A strong foundation in computer science, mathematics, and software engineering principles."
        />

        <div ref={timelineRef} className="relative mt-12">
          {/* Static Background Track */}
          <div className="absolute left-6 top-2 bottom-2 w-[2px] bg-white/10 md:left-1/2 md:-translate-x-1/2" />

          {/* Animated Scroll-Driven Connector Beam */}
          <motion.div
            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
            className="absolute left-6 top-2 bottom-2 w-[2px] bg-gradient-to-b from-cyanx-400 via-gold-400 to-cyanx-300 shadow-[0_0_16px_rgba(34,211,238,0.65)] md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-12 md:space-y-16">
            {EDUCATION_DATA.map((edu, index) => {
              const Icon = MILESTONE_ICONS[index % MILESTONE_ICONS.length];
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={edu.id}
                  className="relative flex flex-col md:flex-row md:items-center"
                >
                  {/* Timeline Node */}
                  <motion.div
                    initial={{ scale: 0.6, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.45, delay: 0.1 }}
                    className="absolute left-6 top-6 z-20 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-2xl border border-cyanx-400/50 bg-obsidian-900 text-cyanx-300 shadow-glow-cyan md:left-1/2 md:top-1/2 md:-translate-y-1/2"
                  >
                    <Icon className="h-5 w-5" />
                  </motion.div>

                  {/* Card Wrapper (alternating sides on desktop) */}
                  <motion.div
                    initial={{ opacity: 0, y: 28, x: isLeft ? -24 : 24 }}
                    whileInView={{ opacity: 1, y: 0, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.65,
                      delay: index * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`ml-16 md:ml-0 md:w-[calc(50%-2.75rem)] ${
                      isLeft ? 'md:mr-auto md:pr-2' : 'md:ml-auto md:pl-2'
                    }`}
                  >
                    <article className="group glass-panel relative overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-cyanx-400/40 hover:shadow-glow-cyan sm:p-7">
                      {/* Horizontal Connector Line on Desktop */}
                      <span
                        className={`pointer-events-none hidden md:block absolute top-1/2 h-[2px] w-6 bg-gradient-to-r ${
                          isLeft
                            ? '-right-6 from-cyanx-400/60 to-transparent'
                            : '-left-6 from-transparent to-gold-400/60'
                        }`}
                      />

                      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                        {/* Institution Thumbnail */}
                        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-obsidian-800 shadow-lg">
                          <picture>
                            <source srcSet={edu.image} type="image/webp" />
                            <img
                              src={edu.fallbackImage}
                              alt={edu.institution}
                              loading="lazy"
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                          </picture>
                        </div>

                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/30 bg-gold-400/10 px-3 py-1 font-mono text-[11px] font-medium text-gold-300">
                              <Calendar className="h-3 w-3" />
                              {edu.period}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-slate-300">
                              <MapPin className="h-3 w-3 text-cyanx-300" />
                              {edu.location}
                            </span>
                          </div>

                          <h3 className="mt-3 font-display text-lg font-bold text-white transition-colors group-hover:text-cyanx-300 sm:text-xl">
                            {edu.institution}
                          </h3>

                          <p className="mt-1 text-sm font-semibold text-cyanx-300">
                            {edu.degree}
                          </p>
                        </div>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-slate-300">
                        {edu.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2 border-t border-white/[0.07] pt-4">
                        {edu.highlights.map((item) => (
                          <span
                            key={item}
                            className="rounded-lg border border-white/10 bg-obsidian-950/60 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </article>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
