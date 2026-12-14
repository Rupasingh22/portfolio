import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, ChevronDown, ExternalLink, Eye, FileCheck2 } from 'lucide-react';
import { CERTIFICATES_DATA } from '../config/portfolioData';
import { CertificateFile, CertificateGroup } from '../types/portfolio';
import { CertificateModal } from './CertificateModal';
import { SectionHeading } from './SectionHeading';

export const CertificatesSection: React.FC = () => {
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({});
  const [modalGroup, setModalGroup] = useState<CertificateGroup | null>(null);
  const [activeCert, setActiveCert] = useState<CertificateFile | null>(null);

  const toggleGroup = (id: string) => {
    setExpandedGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const openModal = (group: CertificateGroup, cert?: CertificateFile) => {
    setModalGroup(group);
    setActiveCert(cert ?? group.certificates[0] ?? null);
  };

  const closeModal = () => {
    setModalGroup(null);
    setActiveCert(null);
  };

  return (
    <section
      id="certificate"
      className="relative overflow-hidden border-t border-white/[0.06] bg-obsidian-900 py-24 sm:py-28"
    >
      <div className="pointer-events-none absolute left-1/3 top-20 h-80 w-80 rounded-full bg-gold-500/8 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Verified Credentials"
          title="My Certificates"
          subtitle="Industry-recognized certifications across web development, programming, cloud fundamentals, networking, and emerging technologies."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {CERTIFICATES_DATA.map((group, index) => {
            const isExpanded = Boolean(expandedGroups[group.id]);

            return (
              <motion.article
                key={group.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.09,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group glass-panel flex flex-col overflow-hidden rounded-3xl transition-all duration-300 hover:border-gold-400/45 hover:shadow-glow-gold"
              >
                {/* Cover Preview Image */}
                <div
                  onClick={() => openModal(group)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openModal(group);
                    }
                  }}
                  aria-label={`Preview ${group.issuer} certificates`}
                  className="relative h-48 cursor-pointer overflow-hidden bg-obsidian-800"
                >
                  <picture>
                    <source srcSet={group.coverImage} type="image/webp" />
                    <img
                      src={group.fallbackImage}
                      alt={group.issuer}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </picture>

                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/35 to-transparent" />

                  {/* Certificate Count Pill */}
                  <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-gold-400/40 bg-obsidian-950/80 px-3 py-1 font-mono text-[11px] font-semibold text-gold-300 backdrop-blur-md">
                    <Award className="h-3.5 w-3.5" />
                    {group.certificates.length}{' '}
                    {group.certificates.length === 1 ? 'Certificate' : 'Certificates'}
                  </span>

                  {/* Hover Preview Trigger */}
                  <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-obsidian-950/80 px-3 py-1.5 text-[11px] font-semibold text-white opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
                    <Eye className="h-3.5 w-3.5 text-cyanx-300" />
                    Preview
                  </span>
                </div>

                {/* Card Details */}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-xl font-bold text-white transition-colors group-hover:text-gold-300">
                    {group.issuer}
                  </h3>

                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-300">
                    {group.description}
                  </p>

                  {/* Action Buttons */}
                  <div className="mt-6 flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => toggleGroup(group.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-cyanx-400/40 bg-cyanx-400/10 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-cyanx-300 transition-all duration-300 hover:bg-cyanx-400 hover:text-obsidian-950"
                    >
                      <span>{isExpanded ? 'Hide List' : 'View Certificates'}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => openModal(group)}
                      aria-label={`Open ${group.issuer} modal viewer`}
                      title="Open Interactive Viewer"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04] text-slate-300 transition-colors hover:border-gold-400/50 hover:bg-gold-400/15 hover:text-gold-300"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Expandable Certificate Gallery List */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 max-h-64 space-y-2 overflow-y-auto border-t border-white/10 pt-4 pr-1">
                          {group.certificates.map((cert) => (
                            <div
                              key={cert.id}
                              className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-obsidian-950/75 px-3 py-2 text-xs transition-colors hover:border-cyanx-400/40"
                            >
                              <button
                                type="button"
                                onClick={() => openModal(group, cert)}
                                className="flex min-w-0 flex-1 items-center gap-2 text-left font-medium text-slate-200 hover:text-cyanx-300"
                              >
                                <FileCheck2 className="h-3.5 w-3.5 shrink-0 text-gold-300" />
                                <span className="truncate">{cert.title}</span>
                              </button>

                              <a
                                href={cert.fileUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open ${cert.title} PDF in new tab`}
                                title="Open PDF in new tab"
                                className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] text-slate-300 transition-colors hover:bg-cyanx-400/20 hover:text-cyanx-300"
                              >
                                <ExternalLink className="h-3.5 w-3.5" />
                              </a>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Interactive Modal PDF Viewer */}
      <CertificateModal
        group={modalGroup}
        activeCert={activeCert}
        onSelectCert={setActiveCert}
        onClose={closeModal}
      />
    </section>
  );
};
