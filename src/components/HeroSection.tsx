import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Code2, FileText, Sparkles } from 'lucide-react';
import { PROFILE_DATA, SOCIAL_LINKS } from '../config/portfolioData';
import { SocialIcon } from './SocialIcon';
import { WebNetworkBackground } from './WebNetworkBackground';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-obsidian-950 pt-24 pb-16 lg:pt-20 lg:pb-12"
    >
      {/* Architectural Grid + Ambient Glows */}
      <div className="bg-grid-architectural pointer-events-none absolute inset-0 opacity-60" />
      <div className="pointer-events-none absolute -left-32 top-24 h-96 w-96 rounded-full bg-cyanx-500/15 blur-[120px]" />
      <div className="pointer-events-none absolute -right-24 bottom-16 h-96 w-96 rounded-full bg-gold-500/10 blur-[120px]" />

      {/* Animated Spider-Web / Particle Constellation Canvas */}
      <WebNetworkBackground />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* LEFT SIDE: Luxury Framed Profile Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -36, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:col-span-5"
          >
            <div className="relative flex items-center justify-center p-4 sm:p-6">
              {/* Outer Ambient Halo */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyanx-400/25 via-transparent to-gold-400/25 blur-3xl" />

              {/* Rotating Orbital Rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute inset-0 rounded-full border border-dashed border-cyanx-400/30"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
                className="pointer-events-none absolute inset-3 rounded-full border border-gold-400/20 border-t-gold-400/70 border-r-transparent"
              />

              {/* Subtle Floating Portrait Frame */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative"
              >
                <div className="glass-panel relative overflow-hidden rounded-[2rem] p-2.5 shadow-2xl ring-1 ring-white/15">
                  <div className="relative h-72 w-64 overflow-hidden rounded-[1.5rem] sm:h-[22rem] sm:w-[19rem] lg:h-[24rem] lg:w-[20.5rem]">
                    <picture>
                      <source srcSet={PROFILE_DATA.profileImage} type="image/webp" />
                      <img
                        src={PROFILE_DATA.profileFallbackImage}
                        alt={PROFILE_DATA.name}
                        className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-105"
                      />
                    </picture>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950/75 via-transparent to-transparent" />

                    {/* Bottom Nameplate Overlay */}
                    <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/15 bg-obsidian-950/75 px-3.5 py-2.5 backdrop-blur-md">
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="font-display text-sm font-bold text-white">
                            {PROFILE_DATA.name}
                          </p>
                          <p className="font-mono text-[11px] text-cyanx-300">
                            Full Stack Developer
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 text-[10px] font-semibold text-emerald-300">
                          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                          Open to Work
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating Glass Accent Pill Top-Left */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45, duration: 0.6 }}
                  className="glass-panel absolute -left-3 -top-3 hidden items-center gap-2 rounded-2xl px-3.5 py-2 shadow-glow-cyan sm:flex"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyanx-400/15 text-cyanx-300">
                    <Code2 className="h-4 w-4" />
                  </span>
                  <div className="text-left">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      Focus
                    </p>
                    <p className="text-xs font-semibold text-white">Web &amp; Databases</p>
                  </div>
                </motion.div>

                {/* Floating Glass Accent Pill Bottom-Right */}
                <motion.div
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.6 }}
                  className="glass-panel absolute -bottom-3 -right-3 hidden items-center gap-2 rounded-2xl px-3.5 py-2 shadow-glow-gold sm:flex"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gold-400/15 text-gold-300">
                    <Sparkles className="h-4 w-4" />
                  </span>
                  <div className="text-left">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      Degree
                    </p>
                    <p className="text-xs font-semibold text-white">B.Tech CS • RK Univ.</p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </motion.div>

          {/* RIGHT SIDE: Editorial Introduction & CTAs */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.12 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-gold-400/10 px-4 py-1.5 font-mono text-xs font-medium tracking-wider text-gold-300"
            >
              <span className="h-2 w-2 rounded-full bg-cyanx-400" />
              SOFTWARE ENGINEER &bull; FULL STACK DEVELOPER
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22 }}
              className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              Hi, I&apos;m{' '}
              <span className="text-gradient-luxury">{PROFILE_DATA.name}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32 }}
              className="mt-4 text-lg font-medium text-cyanx-300 sm:text-xl"
            >
              {PROFILE_DATA.headline}
            </motion.p>

            {/* Professionally Written Introduction Paragraphs */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.42 }}
              className="mt-6 space-y-4 text-base leading-relaxed text-slate-300 sm:text-[17px]"
            >
              {PROFILE_DATA.heroParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.52 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href={PROFILE_DATA.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-cyanx-400 via-cyanx-300 to-gold-300 px-7 py-3.5 text-sm font-bold text-obsidian-950 shadow-glow-cyan transition-all duration-300 hover:scale-[1.03] hover:shadow-glow-gold"
              >
                <FileText className="h-4 w-4" />
                Resume
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>

              <a
                href="#project"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-cyanx-400/50 hover:bg-cyanx-400/10 hover:text-cyanx-300"
              >
                Explore Projects
              </a>
            </motion.div>

            {/* Social Strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.62 }}
              className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6"
            >
              <span className="mr-2 font-mono text-xs uppercase tracking-widest text-slate-400">
                Connect
              </span>
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target={social.id === 'email' ? undefined : '_blank'}
                  rel={social.id === 'email' ? undefined : 'noopener noreferrer'}
                  aria-label={social.label}
                  title={social.label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-cyanx-400/50 hover:bg-cyanx-400/15 hover:text-cyanx-300"
                >
                  <SocialIcon id={social.id} className="h-4 w-4" />
                </a>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-slate-400 transition-colors hover:text-cyanx-300 sm:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.25em]">Scroll</span>
        <ArrowDown className="h-4 w-4" />
      </motion.a>
    </section>
  );
};
