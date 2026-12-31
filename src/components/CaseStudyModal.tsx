import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { CaseStudyItem } from '../types';
import {
  formatCaseStudyStatus,
  getCaseStudyStatusDescription,
} from '../utils/labels';
import { CaseStudyPreview } from './CaseStudyPreviews';
import { X, Check, ArrowUpRight } from 'lucide-react';

interface CaseStudyModalProps {
  project: CaseStudyItem | null;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({
  project,
  onClose,
}) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const scrollBodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    // Move focus to the close button so keyboard users immediately see where they are
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus({ preventScroll: true });
    }, 0);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus({ preventScroll: true });
    };
  }, [project, onClose]);

  if (!project || typeof document === 'undefined') return null;

  const statusLabel = formatCaseStudyStatus(project.statusLabel);
  const statusDescription = getCaseStudyStatusDescription(project.statusLabel);

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-navy/80 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-surface-white rounded-[var(--radius-panel)] border border-border-base max-w-4xl w-full max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)] flex flex-col overflow-hidden shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header modal tetap terlihat saat isi digulir */}
        <div className="shrink-0 flex items-start justify-between gap-4 px-5 py-4 sm:px-8 sm:py-5 border-b border-border-base bg-bg-main">
          <div className="min-w-0 pr-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold mb-1.5">
              <span className="text-teal-dark">{project.demoTypeLabel || statusLabel}</span>
              <span className="text-ink-muted/60" aria-hidden="true">
                ·
              </span>
              <span className="text-ink-muted">{project.category}</span>
            </div>
            <h2
              id="case-study-modal-title"
              className="font-heading text-lg sm:text-2xl font-extrabold text-ink leading-tight"
            >
              {project.title}
            </h2>
            <p className="text-xs text-ink-muted mt-1">{project.clientContext}</p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="shrink-0 min-w-[44px] min-h-[44px] rounded-[var(--radius-control)] bg-surface-white border border-border-base text-ink-muted hover:text-ink hover:border-teal-dark flex items-center justify-center cursor-pointer transition-colors"
            aria-label="Tutup detail studi kasus"
            title="Tutup (Esc)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Konten internal dapat digulir */}
        <div
          ref={scrollBodyRef}
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-5 sm:px-8 sm:py-6"
        >
          <div className="rounded-[var(--radius-card)] overflow-hidden border border-border-base mb-6 bg-bg-secondary">
            <CaseStudyPreview projectId={project.id} />
          </div>

          <div className="space-y-6 text-sm">
            {/* 1. Ringkasan Proyek */}
            <div>
              <h3 className="text-xs font-bold tracking-wide text-navy mb-1.5">
                1. Ringkasan Proyek
              </h3>
              <p className="text-[15px] text-ink-muted leading-relaxed">{project.overview}</p>
            </div>

            {/* 2. Status Proyek */}
            <div className="p-4 rounded-[var(--radius-card)] bg-bg-main border border-border-base">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <h3 className="text-xs font-bold tracking-wide text-navy">
                  2. Status Proyek
                </h3>
                <span className="text-xs font-semibold text-teal-dark">{statusLabel}</span>
              </div>
              <p className="text-[13px] text-ink-muted leading-relaxed">{statusDescription}</p>
            </div>

            {/* 3. Masalah Bisnis & 4. Solusi yang Diusulkan */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              <div className="p-4 rounded-[var(--radius-card)] bg-bg-main border border-border-base">
                <h3 className="text-xs font-bold tracking-wide text-navy mb-1.5">
                  3. Masalah Bisnis
                </h3>
                <p className="text-[13px] text-ink-muted leading-relaxed">
                  {project.businessChallenge}
                </p>
              </div>
              <div className="p-4 rounded-[var(--radius-card)] bg-bg-secondary border border-border-base">
                <h3 className="text-xs font-bold tracking-wide text-teal-dark mb-1.5">
                  4. Solusi yang Diusulkan
                </h3>
                <p className="text-[13px] text-ink leading-relaxed">
                  {project.proposedSolution}
                </p>
              </div>
            </div>

            {/* 5. Alur Kerja & 6. Hasil Kerja */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-border-base">
              <div>
                <h3 className="text-xs font-bold tracking-wide text-navy mb-2.5">
                  5. Alur Kerja Implementasi
                </h3>
                <ol className="space-y-2.5 text-[13px] text-ink-muted">
                  {project.implementationProcess.map((step, idx) => (
                    <li key={step} className="flex items-start gap-2.5">
                      <span className="font-mono font-semibold text-teal-dark tabular-nums shrink-0">
                        0{idx + 1}.
                      </span>
                      <span className="leading-snug">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <h3 className="text-xs font-bold tracking-wide text-navy mb-2.5">
                  6. Hasil Kerja
                </h3>
                <ul className="space-y-2.5 text-[13px] text-ink">
                  {project.deliverables.map((del) => (
                    <li key={del} className="flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-teal-dark shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="leading-snug">{del}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 7. Teknologi yang Digunakan */}
            <div className="pt-2 border-t border-border-base">
              <h3 className="text-xs font-bold tracking-wide text-navy mb-2">
                7. Teknologi yang Digunakan
              </h3>
              <p className="font-mono text-xs font-medium text-ink-muted">
                {project.techUsed.join(' · ')}
              </p>
            </div>

            {/* 8. Ruang Lingkup & Nilai Operasional */}
            <div className="p-5 rounded-[var(--radius-card)] bg-bg-main border border-border-base space-y-3">
              <div>
                <h3 className="text-xs font-bold tracking-wide text-navy mb-1">
                  8. Ruang Lingkup &amp; Nilai Operasional
                </h3>
                <p className="text-xs font-medium text-teal-dark">{project.clientContext}</p>
              </div>
              <ul className="space-y-2 text-[13px] text-ink">
                {project.results.map((res) => (
                  <li key={res} className="flex items-start gap-2.5">
                    <Check
                      className="w-4 h-4 text-teal-dark shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{res}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 9. CTA Konsultasi Kebutuhan Serupa */}
          <div className="mt-8 pt-6 border-t border-border-base flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[13px] text-ink-muted text-center sm:text-left">
              Ingin menerapkan pendekatan serupa untuk alur kerja bisnis Anda?
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
              {project.demoUrl && (
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-[var(--radius-control)] bg-surface-white border border-border-base hover:border-teal-dark text-navy font-semibold text-xs inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors"
                >
                  <span>Lihat Demo</span>
                  <ArrowUpRight className="w-4 h-4 text-teal-dark transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}
              <Link
                to={`/konsultasi-proyek?solution=${encodeURIComponent(project.category)}`}
                onClick={onClose}
                className="group w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-[var(--radius-control)] bg-navy hover:bg-teal-dark text-white font-semibold text-xs inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors"
              >
                <span>Konsultasi Kebutuhan Serupa</span>
                <ArrowUpRight className="w-4 h-4 text-teal transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};
