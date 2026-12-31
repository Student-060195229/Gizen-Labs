import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CaseStudyItem } from '../../types';
import { formatCaseStudyStatus } from '../../utils/labels';

interface CaseStudyCardProps {
  study: CaseStudyItem;
  preview?: React.ReactNode;
  onSelect: (study: CaseStudyItem) => void;
  featured?: boolean;
  reverse?: boolean;
  ctaLabel?: string;
  showChallengeSolution?: boolean;
  showTechStack?: boolean;
  className?: string;
}

export const CaseStudyCard: React.FC<CaseStudyCardProps> = ({
  study,
  preview,
  onSelect,
  featured = false,
  reverse = false,
  ctaLabel,
  showChallengeSolution = false,
  showTechStack = false,
  className = '',
}) => {
  const statusText = study.demoTypeLabel || formatCaseStudyStatus(study.statusLabel);
  const resolvedCtaLabel =
    ctaLabel ??
    (study.demoUrl
      ? 'Lihat Demo'
      : study.demoTypeLabel === 'Demo Website'
        ? 'Lihat Preview'
        : 'Lihat Detail');

  return (
    <article
      className={`bg-surface-white border border-border-base hover:border-teal-dark/50 rounded-[var(--radius-card)] overflow-hidden transition-[border-color,transform] duration-200 hover:-translate-y-0.5 ${
        featured ? 'grid grid-cols-1 lg:grid-cols-12' : 'flex flex-col h-full'
      } ${className}`}
    >
      <div
        className={`bg-bg-secondary ${
          featured
            ? `lg:col-span-7 border-b lg:border-b-0 border-border-base flex items-center justify-center p-3 sm:p-4 ${
                reverse ? 'lg:order-2 lg:border-l' : 'lg:order-1 lg:border-r'
              }`
            : 'border-b border-border-base'
        }`}
      >
        <div className={`w-full ${featured ? 'rounded-[var(--radius-control)] overflow-hidden border border-border-base' : ''}`}>
          {preview}
        </div>
      </div>

      <div
        className={`p-5 sm:p-6 flex flex-col justify-between ${
          featured
            ? `lg:col-span-5 lg:p-7 ${reverse ? 'lg:order-1' : 'lg:order-2'}`
            : 'flex-1'
        }`}
      >
        <div>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs mb-3">
            <span className="font-semibold text-teal-dark">{statusText}</span>
            <span className="text-ink-muted/60" aria-hidden="true">
              ·
            </span>
            <span className="text-ink-muted font-medium">{study.category}</span>
          </div>

          <h3
            className={`font-heading font-bold text-ink leading-snug mb-3 ${
              featured ? 'text-xl sm:text-2xl lg:text-[1.6rem]' : 'text-lg sm:text-xl'
            }`}
          >
            {study.title}
          </h3>

          {showChallengeSolution ? (
            <div className="space-y-3.5 mb-5">
              <div>
                <p className="text-xs font-semibold text-navy mb-1">Masalah Bisnis</p>
                <p className="text-[15px] text-ink-muted leading-relaxed">
                  {study.businessChallenge}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-teal-dark mb-1">
                  Solusi yang Diusulkan
                </p>
                <p className="text-[15px] text-ink-muted leading-relaxed">
                  {study.proposedSolution}
                </p>
              </div>
            </div>
          ) : (
            <p className="text-[15px] text-ink-muted leading-relaxed mb-5">
              {study.overview}
            </p>
          )}

          {showTechStack && (
            <p className="text-xs text-ink-muted mb-5 pt-3 border-t border-border-base/70 leading-relaxed">
              <span className="font-semibold text-navy mr-1.5">Teknologi yang Digunakan:</span>
              <span className="font-mono">{study.techUsed.join(' · ')}</span>
            </p>
          )}
        </div>

        <div className="pt-4 border-t border-border-base/80 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-medium text-ink-muted">{study.clientContext}</span>
          <button
            type="button"
            onClick={() => onSelect(study)}
            className="group inline-flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-navy hover:text-teal-dark whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <span>{resolvedCtaLabel}</span>
            <ArrowUpRight className="w-4 h-4 text-teal-dark transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </article>
  );
};
