import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageSquare } from 'lucide-react';
import { COMPANY_DETAILS } from '../data/gizenData';
import { Reveal } from './Reveal';

interface ConsultationCtaBannerProps {
  headline?: string;
  description?: string;
}

export const ConsultationCtaBanner: React.FC<ConsultationCtaBannerProps> = ({
  headline = 'Diskusikan Prioritas Digital & AI Bisnis Anda.',
  description = 'Ceritakan hambatan harian yang paling menyita waktu tim. Kami bantu memetakan solusi yang paling masuk akal sebelum Anda menentukan ruang lingkup kerja.',
}) => {
  return (
    <section className="py-20 sm:py-24 bg-navy text-white relative overflow-hidden border-t border-white/10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <Reveal>
          <p className="text-xs font-semibold tracking-wide text-teal mb-3">
            Langkah Selanjutnya
          </p>
          <h2 className="font-heading text-3xl sm:text-[2.25rem] font-bold text-white tracking-[-0.025em] leading-[1.14] text-balance mb-4">
            {headline}
          </h2>
          <p className="text-[15px] text-ink-on-dark leading-relaxed max-w-[54ch] mx-auto mb-9">
            {description}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <Link
              to="/konsultasi-proyek"
              className="group min-h-[48px] px-7 py-3 rounded-[var(--radius-control)] bg-teal hover:bg-teal-hover text-navy font-semibold text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors duration-200"
            >
              <span>Jadwalkan Konsultasi</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <a
              href={COMPANY_DETAILS.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group min-h-[48px] px-7 py-3 rounded-[var(--radius-control)] border border-white/25 hover:border-white/50 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors duration-200"
            >
              <MessageSquare className="w-4 h-4 text-teal" />
              <span>Chat via WhatsApp</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
