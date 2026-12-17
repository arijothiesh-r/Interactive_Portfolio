import React, { Suspense, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Award,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  Grid3X3,
  Pause,
  Play,
  Rotate3D,
  ShieldCheck,
} from 'lucide-react';
import {
  CERTIFICATE_CATEGORIES,
  CERTIFICATES,
  TEXT_CREDENTIALS,
  CertificateCategory,
  CertificateItem,
} from '../../data/certificates';
import { useTheme } from '../../hooks/useTheme';
import { getDeviceTier, isWebGLAvailable } from '../../lib/webgl';
import { CertificateModal } from '../../components/certificates/CertificateModal';

const LazyCarousel3D = React.lazy(() =>
  import('../../components/3d/CertificateCarousel3D').then((m) => ({
    default: m.CertificateCarousel3D,
  }))
);

export const CertificatesSection: React.FC = () => {
  const { theme, ambient3DEnabled, reducedMotion } = useTheme();
  const [webglOk] = useState(() => isWebGLAvailable());
  const tier = useMemo(() => getDeviceTier(), []);

  const [category, setCategory] = useState<CertificateCategory>('All');
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [viewMode, setViewMode] = useState<'3d' | 'grid'>(() =>
    tier === 'mobile' || !webglOk || reducedMotion ? 'grid' : '3d'
  );
  const [modalCert, setModalCert] = useState<CertificateItem | null>(null);

  const filtered = useMemo(
    () =>
      category === 'All'
        ? CERTIFICATES
        : CERTIFICATES.filter((c) => c.category === category),
    [category]
  );

  const safeIndex = activeIndex % Math.max(1, filtered.length);
  const activeCert = filtered[safeIndex] ?? filtered[0];

  const handlePrev = () => {
    setAutoRotate(false);
    setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
  };

  const handleNext = () => {
    setAutoRotate(false);
    setActiveIndex((prev) => (prev + 1) % filtered.length);
  };

  const show3D = viewMode === '3d' && webglOk && ambient3DEnabled && !reducedMotion;

  return (
    <section id="certificates" className="relative z-10 py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={reducedMotion ? undefined : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[var(--accent-primary)]">
              06 · 3D Certificate Exhibition
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-bold tracking-tight text-[var(--text-primary)]">
              Verified Certifications
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-[var(--text-secondary)]">
              Explore all nine privacy-safe credential artifacts in an interactive 3D circular gallery
              or accessible grid view, alongside additional text-based resume credentials.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setViewMode(show3D ? 'grid' : '3d')}
              disabled={!webglOk || !ambient3DEnabled || reducedMotion}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-primary)] disabled:opacity-50"
            >
              {show3D ? <Grid3X3 className="h-4 w-4 text-[var(--accent-primary)]" /> : <Rotate3D className="h-4 w-4 text-[var(--accent-primary)]" />}
              <span>{show3D ? 'Switch to Grid View' : 'Switch to 3D Gallery'}</span>
            </button>

            {show3D && (
              <button
                type="button"
                onClick={() => setAutoRotate((prev) => !prev)}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-primary)]"
              >
                {autoRotate ? (
                  <>
                    <Pause className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                    <span>Auto-Rotate: On</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 text-[var(--accent-metallic)]" />
                    <span>Auto-Rotate: Off</span>
                  </>
                )}
              </button>
            )}
          </div>
        </motion.div>

        {/* Category Filters */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter certificates by category">
            {CERTIFICATE_CATEGORIES.map((cat) => {
              const selected = category === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    setActiveIndex(0);
                  }}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                    selected
                      ? 'text-white shadow-md'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                  style={
                    selected
                      ? { background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))' }
                      : undefined
                  }
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <span className="font-mono text-xs text-[var(--text-secondary)]">
            Showing <strong className="text-[var(--accent-primary)]">{safeIndex + 1}</strong> of{' '}
            {filtered.length} certificates
          </span>
        </div>

        {/* 3D Circular Exhibition OR Accessible Grid View */}
        {show3D ? (
          <div
            className="space-y-6"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={() => setIsPaused(true)}
            onBlur={() => setIsPaused(false)}
          >
            <div className="relative">
              <Suspense
                fallback={
                  <div className="flex h-[390px] items-center justify-center rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)]/60 font-mono text-xs text-[var(--text-secondary)]">
                    Loading 3D Certificate Exhibition…
                  </div>
                }
              >
                <LazyCarousel3D
                  certificates={filtered}
                  activeIndex={safeIndex}
                  onSelectIndex={setActiveIndex}
                  onOpenModal={setModalCert}
                  autoRotate={autoRotate}
                  isPaused={isPaused}
                  theme={theme}
                />
              </Suspense>

              {/* Prev / Next Carousel Buttons */}
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous certificate"
                className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-glass-strong)] text-[var(--text-primary)] shadow-lg backdrop-blur-md transition hover:scale-105 hover:text-[var(--accent-primary)]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next certificate"
                className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-glass-strong)] text-[var(--text-primary)] shadow-lg backdrop-blur-md transition hover:scale-105 hover:text-[var(--accent-primary)]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Active Foreground Certificate Spotlight Card */}
            {activeCert && (
              <div className="glass-panel rounded-3xl p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                <div className="md:col-span-3 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
                  <img
                    src={activeCert.imageWebp}
                    alt={activeCert.title}
                    className="h-32 w-full object-cover"
                    loading="lazy"
                  />
                </div>

                <div className="md:col-span-6 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-primary)]/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-primary)]">
                      <ShieldCheck className="h-3 w-3" />
                      <span>{activeCert.category}</span>
                    </span>
                    <span className="font-mono text-xs text-[var(--accent-metallic)]">
                      {activeCert.date}
                    </span>
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                    {activeCert.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                    Issued by <strong className="text-[var(--text-primary)]">{activeCert.issuer}</strong>
                  </p>
                </div>

                <div className="md:col-span-3 flex flex-wrap md:flex-col gap-2 md:items-end">
                  <button
                    type="button"
                    onClick={() => setModalCert(activeCert)}
                    className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold text-white shadow-md transition hover:brightness-110"
                    style={{
                      background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                    }}
                  >
                    <Eye className="h-4 w-4" />
                    <span>View Certificate</span>
                  </button>

                  {activeCert.verificationUrl && (
                    <a
                      href={activeCert.verificationUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[var(--accent-primary)]"
                    >
                      <span>Verify Link</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Accessible List / Grid Alternative */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((cert) => (
              <article
                key={cert.id}
                className="glass-card group rounded-2xl overflow-hidden flex flex-col justify-between transition hover:-translate-y-1"
              >
                <button
                  type="button"
                  onClick={() => setModalCert(cert)}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-secondary)] text-left"
                >
                  <picture>
                    <source srcSet={cert.imageWebp} type="image/webp" />
                    <img
                      src={cert.imageFallback}
                      alt={cert.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </picture>
                  <span className="absolute top-3 left-3 rounded-full bg-[var(--bg-glass-strong)] px-2.5 py-1 font-mono text-[10px] font-semibold text-[var(--accent-primary)] border border-[var(--border-subtle)] backdrop-blur-md">
                    {cert.category}
                  </span>
                </button>

                <div className="p-5 flex flex-col flex-1 justify-between gap-4">
                  <div>
                    <span className="font-mono text-[11px] text-[var(--accent-metallic)]">
                      {cert.date}
                    </span>
                    <h3 className="mt-1 font-display text-base font-bold text-[var(--text-primary)]">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-xs text-[var(--text-secondary)]">{cert.issuer}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[var(--border-subtle)]">
                    <button
                      type="button"
                      onClick={() => setModalCert(cert)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent-primary)]/15 px-3 py-1.5 text-xs font-semibold text-[var(--accent-primary)] transition hover:bg-[var(--accent-primary)]/25"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>View Certificate</span>
                    </button>
                    {cert.verificationUrl && (
                      <a
                        href={cert.verificationUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                      >
                        <span>Verify</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Accessible Quick Selector Strip below 3D Carousel */}
        {show3D && (
          <div className="mt-6 flex gap-2.5 overflow-x-auto pb-2" aria-label="Certificate quick selector">
            {filtered.map((cert, idx) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => {
                  setAutoRotate(false);
                  setActiveIndex(idx);
                }}
                className={`shrink-0 flex items-center gap-2.5 rounded-xl border px-3 py-2 text-left transition ${
                  idx === safeIndex
                    ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)]/10'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-card)]/70 opacity-75 hover:opacity-100'
                }`}
              >
                <img
                  src={cert.imageWebp}
                  alt=""
                  className="h-8 w-11 rounded object-cover"
                  loading="lazy"
                />
                <div className="max-w-[155px]">
                  <p className="truncate text-xs font-semibold text-[var(--text-primary)]">
                    {cert.title}
                  </p>
                  <p className="truncate font-mono text-[10px] text-[var(--text-muted)]">
                    {cert.issuer}
                  </p>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Additional Text-Based Resume Credentials */}
        <div className="mt-12">
          <div className="flex items-center gap-2 mb-4">
            <Award className="h-4 w-4 text-[var(--accent-metallic)]" />
            <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
              Additional Resume Credentials
            </h3>
            <span className="font-mono text-[11px] text-[var(--text-muted)]">
              (Text-based until certificate images are supplied)
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {TEXT_CREDENTIALS.map((cred) => (
              <div key={cred.id} className="glass-card rounded-2xl p-5 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--accent-primary)]">
                    {cred.category}
                  </span>
                  <span className="font-mono text-xs text-[var(--accent-metallic)]">{cred.date}</span>
                </div>
                <h4 className="font-display text-base font-bold text-[var(--text-primary)]">
                  {cred.title}
                </h4>
                <p className="text-xs font-medium text-[var(--text-secondary)]">{cred.issuer}</p>
                <p className="text-[11px] text-[var(--text-muted)] pt-1">{cred.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <CertificateModal certificate={modalCert} onClose={() => setModalCert(null)} />
    </section>
  );
};
