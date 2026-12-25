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
  headline = "Let's Build the Right Website, AI & Promo Assets for Your Business.",
  description = 'Ceritakan kebutuhan website, asisten AI, materi promosi, atau pengelolaan pelanggan bisnis Anda. Kami bantu petakan prioritas kerja sebelum Anda memutuskan ruang lingkup proyek.',
}) => {
  return (
    <section className="py-20 bg-[#0B1E28] text-white relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <Reveal>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-balance mb-4">
            {headline}
          </h2>
          <p className="text-sm sm:text-base text-[#D8E6E8] leading-relaxed max-w-2xl mx-auto mb-8">
            {description}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              to="/konsultasi-proyek"
              className="group w-full sm:w-auto min-h-[48px] px-7 py-3.5 rounded-lg bg-[#1FA6A6] hover:bg-[#198E8E] active:scale-[0.99] text-white font-bold text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap transition-[background-color,transform] duration-150"
            >
              <span>Jadwalkan Konsultasi</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <a
              href={COMPANY_DETAILS.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full sm:w-auto min-h-[48px] px-7 py-3.5 rounded-lg border border-white/25 hover:border-white/50 active:scale-[0.99] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap transition-[border-color,transform] duration-150"
            >
              <MessageSquare className="w-4 h-4 text-[#79B8B2] transition-transform duration-150 group-hover:scale-105" />
              <span>Diskusi via WhatsApp</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
