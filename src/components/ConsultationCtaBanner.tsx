import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageSquare } from 'lucide-react';
import { COMPANY_DETAILS } from '../data/gizenData';

interface ConsultationCtaBannerProps {
  headline?: string;
  description?: string;
}

export const ConsultationCtaBanner: React.FC<ConsultationCtaBannerProps> = ({
  headline = 'Mari Temukan Solusi AI & Pemasaran yang Tepat untuk Bisnis Anda.',
  description = 'Konsultasi awal bertujuan memahami tantangan operasional, alur kerja, pemasaran, serta pengelolaan pelanggan bisnis Anda sebelum menentukan teknologi atau ruang lingkup implementasi.',
}) => {
  return (
    <section className="py-20 bg-[#0B1E28] text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-architectural-grid-dark opacity-45 pointer-events-none" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-balance mb-4">
          {headline}
        </h2>
        <p className="text-sm sm:text-base text-[#D8E6E8] leading-relaxed max-w-2xl mx-auto mb-8">
          {description}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Link
            to="/konsultasi-proyek"
            className="w-full sm:w-auto min-h-[48px] px-7 py-3.5 rounded-lg bg-[#1FA6A6] hover:bg-[#198E8E] text-white font-bold text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors"
          >
            <span>Jadwalkan Konsultasi</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>

          <a
            href={COMPANY_DETAILS.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto min-h-[48px] px-7 py-3.5 rounded-lg border border-white/25 hover:border-white/50 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors"
          >
            <MessageSquare className="w-4 h-4 text-[#79B8B2]" />
            <span>Diskusi via WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
};
