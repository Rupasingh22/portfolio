import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, FolderGit2, Globe } from 'lucide-react';
import { PROJECTS_CONFIG } from '../config/projects';
import { SectionHeading } from './SectionHeading';

export const ProjectsSection: React.FC = () => {
  return (
    <section
      id="project"
      className="relative overflow-hidden border-t border-white/[0.06] bg-obsidian-950 py-24 sm:py-28"
    >
      <div className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-cyanx-500/10 blur-[130px]" />
      <div className="pointer-events-none absolute left-0 bottom-1/4 h-80 w-80 rounded-full bg-gold-500/8 blur-[130px]" />

      {/* Wide container so 5 cards per row on desktop look spacious and crisp */}
      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Work"
          title="My Projects"
          subtitle="Full-stack web applications crafted with modern frontend interfaces, secure backends, and structured databases."
        />

        {/* Exactly 5 projects per row on desktop (lg:grid-cols-5) */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {PROJECTS_CONFIG.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -8 }}
              className="group glass-panel flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:border-cyanx-400/50 hover:shadow-glow-cyan"
            >
              {/* Interactive Image Preview */}
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open live preview for ${project.title}`}
                className="relative block h-44 overflow-hidden bg-obsidian-800"
              >
                <picture>
                  <source srcSet={project.image} type="image/webp" />
                  <img
                    src={project.fallbackImage}
                    alt={project.title}
                    loading="lazy"
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (img.dataset.fallbackApplied) return;
                      img.dataset.fallbackApplied = 'true';
                      img.src = '/Images/event.jpg';
                    }}
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                </picture>

                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/30 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-65" />

                {/* Floating Project Index */}
                <span className="absolute left-3 top-3 rounded-lg border border-white/15 bg-obsidian-950/75 px-2.5 py-1 font-mono text-[11px] font-semibold text-gold-300 backdrop-blur-md">
                  {String(index + 1).padStart(2, '0')}
                </span>

                {/* Hover Quick Launch Icon */}
                <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-obsidian-950/75 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100 group-hover:border-cyanx-400/50 group-hover:text-cyanx-300">
                  <ExternalLink className="h-3.5 w-3.5" />
                </span>
              </a>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-4 xl:p-5">
                <h3 className="font-display text-lg font-bold tracking-tight text-white transition-colors group-hover:text-cyanx-300">
                  {project.title}
                </h3>

                <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                  {project.description}
                </p>

                {/* Tech Stack Tags */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-cyanx-400/20 bg-cyanx-400/10 px-2 py-0.5 font-mono text-[10px] font-medium text-cyanx-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Links */}
                <div className="mt-5 flex items-center gap-2 border-t border-white/[0.08] pt-4">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-cyanx-400 to-cyanx-300 px-3 py-2 text-xs font-bold text-obsidian-950 transition-all duration-300 hover:from-gold-300 hover:to-cyanx-300 hover:shadow-glow-cyan"
                  >
                    <Globe className="h-3.5 w-3.5" />
                    Live Project
                  </a>

                  <a
                    href={project.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} Source Code`}
                    title="Source Code"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-slate-300 transition-colors hover:border-gold-400/50 hover:bg-gold-400/10 hover:text-gold-300"
                  >
                    <FolderGit2 className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
