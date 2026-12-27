import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { CaseStudyItem } from '../types';
import { X, CheckCircle2, ArrowUpRight } from 'lucide-react';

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

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-[#091822]/80 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl border border-[#D8E6E8] max-w-3xl w-full max-h-[calc(100dvh-1.5rem)] sm:max-h-[calc(100dvh-3rem)] flex flex-col overflow-hidden shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Pinned Header: Title & Close button remain visible regardless of scroll depth */}
        <div className="shrink-0 flex items-start justify-between gap-4 px-5 py-4 sm:px-8 sm:py-5 border-b border-[#D8E6E8] bg-[#FCFBF9]">
          <div className="min-w-0 pr-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#0D7476] font-semibold mb-1.5">
              <span>{project.statusLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{project.category}</span>
            </div>
            <h2
              id="case-study-modal-title"
              className="font-heading text-lg sm:text-2xl font-extrabold text-[#0F3D4E] leading-tight"
            >
              {project.title}
            </h2>
            <p className="text-xs text-[#4F5B66] mt-1">{project.clientContext}</p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="shrink-0 min-w-[44px] min-h-[44px] rounded-lg bg-white border border-[#D8E6E8] text-[#4F5B66] hover:text-[#0F3D4E] hover:border-[#0D7476] flex items-center justify-center cursor-pointer transition-colors"
            aria-label="Tutup detail studi kasus"
            title="Tutup (Esc)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Internally Scrollable Content */}
        <div
          ref={scrollBodyRef}
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-5 sm:px-8 sm:py-6"
        >
          <div className="rounded-xl overflow-hidden border border-[#D8E6E8] mb-6 bg-[#0B1E28]">
            <img
              src={project.imageUrl}
              alt={project.title}
              width={800}
              height={480}
              referrerPolicy="no-referrer"
              className="w-full h-48 sm:h-64 object-cover"
            />
          </div>

          {/* 7-Part Structured Case Study */}
          <div className="space-y-6 text-sm">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F3D4E] mb-1.5">
                1. Project Overview
              </h3>
              <p className="text-[#4F5B66] leading-relaxed">{project.overview}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              <div className="p-4 rounded-xl bg-[#F7FAFB] border border-[#D8E6E8]">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F3D4E] mb-1.5">
                  2. Business Challenge
                </h3>
                <p className="text-xs text-[#4F5B66] leading-relaxed">
                  {project.businessChallenge}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#EFF5F6] border border-[#D8E6E8]">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F3D4E] mb-1.5">
                  3. Proposed Solution
                </h3>
                <p className="text-xs text-[#17202A] leading-relaxed">
                  {project.proposedSolution}
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F3D4E] mb-2">
                4. Technology Stack
              </h3>
              <p className="text-xs font-medium text-[#4F5B66]">
                {project.techUsed.join(' · ')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-[#D8E6E8]">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F3D4E] mb-2.5">
                  5. Implementation Process
                </h3>
                <ol className="space-y-2 text-xs text-[#4F5B66]">
                  {project.implementationProcess.map((step, idx) => (
                    <li key={step} className="flex items-start gap-2">
                      <span className="font-mono font-bold text-[#0D7476] tabular-nums">
                        0{idx + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F3D4E] mb-2.5">
                  6. Hasil Kerja
                </h3>
                <ul className="space-y-2 text-xs text-[#17202A]">
                  {project.deliverables.map((del) => (
                    <li key={del} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0D7476] shrink-0 mt-0.5" />
                      <span>{del}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#F7FAFB] border border-[#D8E6E8]">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#0F3D4E] mb-2.5">
                7. Operational Value &amp; Expected Results
              </h3>
              <ul className="space-y-2 text-xs text-[#17202A]">
                {project.results.map((res) => (
                  <li key={res} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#18A67E] shrink-0 mt-0.5" />
                    <span>{res}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#D8E6E8] flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-[#4F5B66] text-center sm:text-left">
              Ingin menerapkan pendekatan serupa untuk alur kerja bisnis Anda?
            </p>
            <Link
              to={`/konsultasi-proyek?solution=${encodeURIComponent(project.category)}`}
              onClick={onClose}
              className="w-full sm:w-auto min-h-[44px] px-5 py-2.5 rounded-lg bg-[#0F3D4E] hover:bg-[#0D7476] text-white font-bold text-xs inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors"
            >
              <span>Jadwalkan Konsultasi</span>
              <ArrowUpRight className="w-4 h-4 text-[#79B8B2]" />
            </Link>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};
