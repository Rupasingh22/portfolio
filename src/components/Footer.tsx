import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PROFILE_DATA, SOCIAL_LINKS } from '../config/portfolioData';
import { SocialIcon } from './SocialIcon';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 bg-obsidian-950 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyanx-400/30 bg-cyanx-400/10 font-display text-xs font-bold text-cyanx-300">
            RS
          </span>
          <small className="font-mono text-xs tracking-wide text-slate-400">
            {PROFILE_DATA.footerCredit}
          </small>
        </div>

        <div className="flex items-center gap-2.5">
          {SOCIAL_LINKS.map((social) => (
            <a
              key={social.id}
              href={social.href}
              target={social.id === 'email' ? undefined : '_blank'}
              rel={social.id === 'email' ? undefined : 'noopener noreferrer'}
              aria-label={social.label}
              title={social.label}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 transition-all duration-300 hover:border-cyanx-400/50 hover:bg-cyanx-400/15 hover:text-cyanx-300"
            >
              <SocialIcon id={social.id} className="h-4 w-4" />
            </a>
          ))}

          <a
            href="#home"
            aria-label="Back to top"
            title="Back to top"
            className="ml-2 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gold-400/30 bg-gold-400/10 text-gold-300 transition-all duration-300 hover:bg-gold-400 hover:text-obsidian-950"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};
