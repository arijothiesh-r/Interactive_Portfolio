import React, { useEffect } from 'react';
import { Award, CheckCircle2, ExternalLink, ShieldAlert, X } from 'lucide-react';
import { CertificateItem } from '../../data/certificates';

interface CertificateModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ certificate, onClose }) => {
  useEffect(() => {
    if (!certificate) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [certificate, onClose]);

  if (!certificate) return null;

  return (
    <div
      className="fixed inset-0 z-[85] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={certificate.title}
      onClick={onClose}
    >
      <div
        className="glass-panel relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl p-5 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent-primary)]">
              <Award className="h-3.5 w-3.5" />
              <span>{certificate.category}</span>
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
              {certificate.title}
            </h3>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
              {certificate.issuer} · <span className="font-mono text-[var(--accent-metallic)]">{certificate.date}</span>
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] transition hover:border-[var(--accent-primary)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
          <picture>
            <source srcSet={certificate.imageWebp} type="image/webp" />
            <img
              src={certificate.imageFallback}
              alt={`${certificate.title} certificate issued by ${certificate.issuer}`}
              className="mx-auto max-h-[58vh] w-full object-contain"
            />
          </picture>
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-8 space-y-2">
            {certificate.highlights.map((item) => (
              <div key={item} className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text-secondary)]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                <span>{item}</span>
              </div>
            ))}
            {certificate.privacyNote && (
              <p className="flex items-center gap-1.5 text-[11px] font-mono text-[var(--text-muted)] pt-1">
                <ShieldAlert className="h-3.5 w-3.5 text-[var(--accent-metallic)]" />
                <span>{certificate.privacyNote}</span>
              </p>
            )}
          </div>

          <div className="md:col-span-4 flex md:justify-end">
            {certificate.verificationUrl && (
              <a
                href={certificate.verificationUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white shadow-md transition hover:brightness-110"
                style={{
                  background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                }}
              >
                <span>Verify Credential</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
