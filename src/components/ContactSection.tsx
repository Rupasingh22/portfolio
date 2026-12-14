import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE_DATA, SOCIAL_LINKS } from '../config/portfolioData';
import { SectionHeading } from './SectionHeading';
import { SocialIcon } from './SocialIcon';

export const ContactSection: React.FC = () => {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderSubject, setSenderSubject] = useState('');
  const [messageBody, setMessageBody] = useState('');

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are blocked
    }
  };

  const handleComposeMail = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      senderSubject.trim() || `Portfolio Inquiry from ${senderName.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Hi Rupa,\n\n${messageBody.trim()}\n\nBest regards,\n${senderName.trim() || 'A Portfolio Visitor'}`
    );
    window.location.href = `mailto:${PROFILE_DATA.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.06] bg-obsidian-950 py-24 sm:py-28"
    >
      <div className="pointer-events-none absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-cyanx-500/12 blur-[130px]" />
      <div className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-gold-500/8 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Contact Me"
          subtitle={PROFILE_DATA.contact.intro}
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Contact Cards */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            {/* Email Card */}
            <div className="glass-panel group rounded-2xl p-6 transition-all duration-300 hover:border-cyanx-400/40 hover:shadow-glow-cyan">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyanx-400/30 bg-cyanx-400/10 text-cyanx-300">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-cyanx-300">
                      EMAIL
                    </h3>
                    <a
                      href={`mailto:${PROFILE_DATA.contact.email}`}
                      className="mt-1 block break-all text-base font-semibold text-white transition-colors hover:text-cyanx-300"
                    >
                      {PROFILE_DATA.contact.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE_DATA.contact.email, 'email')}
                  aria-label="Copy email address"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:border-cyanx-400/50 hover:text-cyanx-300"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Phone Card */}
            <div className="glass-panel group rounded-2xl p-6 transition-all duration-300 hover:border-gold-400/40 hover:shadow-glow-gold">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-gold-400/30 bg-gold-400/10 text-gold-300">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-gold-300">
                      PHONE
                    </h3>
                    <a
                      href={`tel:${PROFILE_DATA.contact.phone.replace(/\s+/g, '')}`}
                      className="mt-1 block text-base font-semibold text-white transition-colors hover:text-gold-300"
                    >
                      {PROFILE_DATA.contact.phone}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE_DATA.contact.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:border-gold-400/50 hover:text-gold-300"
                >
                  {copiedField === 'phone' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Location Card */}
            <div className="glass-panel rounded-2xl p-6 transition-all duration-300 hover:border-cyanx-400/40">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/30 bg-emerald-400/10 text-emerald-300">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-300">
                    LOCATION
                  </h3>
                  <p className="mt-1 text-base font-semibold text-white">
                    {PROFILE_DATA.contact.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="glass-card-subtle flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5">
              <span className="font-mono text-xs uppercase tracking-widest text-slate-400">
                Social Channels
              </span>
              <div className="flex items-center gap-2.5">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target={social.id === 'email' ? undefined : '_blank'}
                    rel={social.id === 'email' ? undefined : 'noopener noreferrer'}
                    aria-label={social.label}
                    title={social.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-all duration-300 hover:-translate-y-1 hover:border-cyanx-400/50 hover:bg-cyanx-400 hover:text-obsidian-950"
                  >
                    <SocialIcon id={social.id} className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Quick Message Composer */}
          <motion.form
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            onSubmit={handleComposeMail}
            className="glass-panel flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <h3 className="font-display text-2xl font-bold text-white">
                Send a Direct Message
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                Draft your note below and launch your email client directly addressed to{' '}
                <span className="text-cyanx-300">{PROFILE_DATA.contact.email}</span>.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-white/10 bg-obsidian-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-cyanx-400/60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-slate-300"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    required
                    value={senderSubject}
                    onChange={(e) => setSenderSubject(e.target.value)}
                    placeholder="Collaboration or opportunity"
                    className="w-full rounded-xl border border-white/10 bg-obsidian-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-cyanx-400/60"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={messageBody}
                  onChange={(e) => setMessageBody(e.target.value)}
                  placeholder="Share details about your project, role, or idea..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-obsidian-950/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-cyanx-400/60"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <span className="font-mono text-xs text-slate-400">
                Opens in your default mail app
              </span>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyanx-400 via-cyanx-300 to-gold-300 px-7 py-3 text-sm font-bold text-obsidian-950 shadow-glow-cyan transition-all duration-300 hover:scale-[1.03] hover:shadow-glow-gold"
              >
                <Send className="h-4 w-4" />
                Send Email
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};
