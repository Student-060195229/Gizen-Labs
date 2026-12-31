import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { CoreServiceItem } from '../../types';
import { IconRenderer } from '../IconRenderer';

interface ServiceCardProps {
  service: CoreServiceItem;
  visual?: React.ReactNode;
  highlightsCount?: number;
  ctaTo?: string;
  ctaLabel?: string;
  className?: string;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({
  service,
  visual,
  highlightsCount = 3,
  ctaTo = `/konsultasi-proyek?solution=${encodeURIComponent(service.title)}`,
  ctaLabel = 'Konsultasikan Layanan',
  className = '',
}) => {
  return (
    <article
      className={`bg-surface-white border border-border-base hover:border-teal-dark/50 rounded-[var(--radius-card)] p-6 sm:p-7 flex flex-col justify-between transition-[border-color,transform] duration-200 hover:-translate-y-0.5 ${className}`}
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-[var(--radius-control)] bg-bg-secondary text-teal-dark flex items-center justify-center shrink-0">
              <IconRenderer name={service.icon} className="w-4 h-4" />
            </span>
            <span className="font-mono text-xs font-semibold text-ink-muted tabular-nums">
              {service.number}
            </span>
          </div>
          <span className="text-xs font-semibold text-teal-dark">{service.subtitle}</span>
        </div>

        {visual && (
          <div className="mb-5 rounded-[var(--radius-control)] overflow-hidden border border-border-base bg-navy">
            {visual}
          </div>
        )}

        <h3 className="font-heading text-xl font-bold text-ink leading-snug mb-2">
          {service.title}
        </h3>
        <p className="text-[15px] text-ink-muted leading-relaxed mb-4">
          {service.shortDescription}
        </p>

        {highlightsCount > 0 && (
          <ul className="space-y-2.5 pt-3.5 border-t border-border-base/80 text-[13px] text-ink">
            {service.capabilities.slice(0, highlightsCount).map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check
                  className="w-4 h-4 text-teal-dark shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span className="leading-snug">{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-5 pt-4 border-t border-border-base/80 flex items-center justify-between gap-3">
        <Link
          to={ctaTo}
          className="group inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-teal-dark transition-colors"
        >
          <span>{ctaLabel}</span>
          <ArrowUpRight className="w-4 h-4 text-teal-dark transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </article>
  );
};
