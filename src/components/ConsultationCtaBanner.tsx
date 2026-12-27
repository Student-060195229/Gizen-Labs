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
    <section className="py-20 sm:py-24 bg-studio-cta surface-grain text-white relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-white/10 z-[2]"
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <Reveal>
          <p className="font-mono text-[11px] font-medium tracking-wider text-[#9BC4C0] mb-4">
            Langkah Selanjutnya
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white tracking-[-0.028em] leading-[1.12] text-balance mb-4">
            {headline}
          </h2>
          <p className="text-[15px] text-[#C5D5D8] leading-[1.7] max-w-[54ch] mx-auto mb-9">
            {description}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <Link
              to="/konsultasi-proyek"
              className="group min-h-[48px] px-7 py-3 rounded-md bg-[#28B8AE] hover:bg-[#38C8BE] text-[#091822] font-semibold text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors duration-200"
            >
              <span>Jadwalkan Konsultasi</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <a
              href={COMPANY_DETAILS.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group min-h-[48px] px-7 py-3 rounded-md border border-white/22 hover:border-white/45 text-white font-medium text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors duration-200"
            >
              <MessageSquare className="w-4 h-4 text-[#74B0AC]" />
              <span>Chat via WhatsApp</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
