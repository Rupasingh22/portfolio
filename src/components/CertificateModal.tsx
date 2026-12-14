import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Award, Download, ExternalLink, FileText, X } from 'lucide-react';
import { CertificateFile, CertificateGroup } from '../types/portfolio';

interface CertificateModalProps {
  group: CertificateGroup | null;
  activeCert: CertificateFile | null;
  onSelectCert: (cert: CertificateFile) => void;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  group,
  activeCert,
  onSelectCert,
  onClose,
}) => {
  useEffect(() => {
    if (!group) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [group, onClose]);

  return (
    <AnimatePresence>
      {group && activeCert && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${group.issuer} Certificate Viewer`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-obsidian-950/85 p-3 backdrop-blur-xl sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-gold-400/35 bg-gold-400/15 text-gold-300">
                  <Award className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-cyanx-300">
                    {group.issuer} Credentials
                  </p>
                  <h3 className="font-display text-lg font-bold text-white">
                    {activeCert.title}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={activeCert.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-cyanx-400/40 bg-cyanx-400/10 px-3.5 py-2 text-xs font-semibold text-cyanx-300 transition-colors hover:bg-cyanx-400 hover:text-obsidian-950"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Open PDF</span>
                </a>

                <a
                  href={activeCert.fileUrl}
                  download={activeCert.fileName}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-gold-400/50 hover:text-gold-300"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Download</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] text-slate-300 transition-colors hover:border-rose-400/50 hover:bg-rose-500/15 hover:text-rose-300"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-12">
              {/* Certificate Selector Sidebar (when multiple) */}
              {group.certificates.length > 1 && (
                <div className="max-h-44 overflow-y-auto border-b border-white/10 bg-obsidian-950/60 p-3 lg:col-span-4 lg:max-h-none lg:border-b-0 lg:border-r lg:p-4">
                  <p className="mb-2.5 px-2 font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    All {group.issuer} Certificates ({group.certificates.length})
                  </p>
                  <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-1">
                    {group.certificates.map((cert, index) => {
                      const isSelected = cert.id === activeCert.id;
                      return (
                        <button
                          key={cert.id}
                          type="button"
                          onClick={() => onSelectCert(cert)}
                          className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-medium transition-all ${
                            isSelected
                              ? 'border border-cyanx-400/40 bg-cyanx-400/15 text-cyanx-200 shadow-glow-cyan'
                              : 'border border-transparent text-slate-300 hover:bg-white/[0.05] hover:text-white'
                          }`}
                        >
                          <FileText className="h-3.5 w-3.5 shrink-0 text-gold-300" />
                          <span className="truncate">
                            {index + 1}. {cert.title}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Embedded PDF Preview */}
              <div
                className={`flex min-h-[380px] flex-col bg-obsidian-950 p-3 sm:min-h-[480px] sm:p-4 ${
                  group.certificates.length > 1 ? 'lg:col-span-8' : 'lg:col-span-12'
                }`}
              >
                <iframe
                  key={activeCert.fileUrl}
                  src={`${activeCert.fileUrl}#view=FitH`}
                  title={activeCert.title}
                  className="h-full min-h-[380px] w-full flex-1 rounded-2xl border border-white/10 bg-slate-900 sm:min-h-[480px]"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
