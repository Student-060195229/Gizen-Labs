import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageSquare } from 'lucide-react';
import { COMPANY_DETAILS } from '../data/gizenData';
import { Reveal } from './Reveal';

interface ConsultationCtaBannerProps {
  headline?: string;
  description?: string;
}

const CTA_PARTICLES = [
  { top: '24%', left: '10%', size: 2.5, duration: '10s', delay: '0s' },
  { top: '70%', left: '18%', size: 2, duration: '12s', delay: '1.5s' },
  { top: '30%', left: '88%', size: 3, duration: '9.5s', delay: '0.8s' },
  { top: '76%', left: '80%', size: 2, duration: '11s', delay: '2.4s' },
];

export const ConsultationCtaBanner: React.FC<ConsultationCtaBannerProps> = ({
  headline = 'Siap Membangun Solusi AI yang Benar-Benar Dipakai Tim Anda?',
  description = 'Ceritakan kebutuhan website, asisten AI, materi promosi, atau pengelolaan pelanggan bisnis Anda. Kami bantu petakan prioritas sebelum Anda memutuskan ruang lingkup proyek.',
}) => {
  return (
    <section className="py-24 sm:py-28 bg-studio-cta surface-grain text-white relative overflow-hidden">
      {/* Low-intensity drifting particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-[2]">
        {CTA_PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className="ambient-particle absolute rounded-full bg-[#5EEAD4]"
            style={
              {
                top: p.top,
                left: p.left,
                width: `${p.size}px`,
                height: `${p.size}px`,
                '--drift-duration': p.duration,
                '--drift-delay': p.delay,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* Hairline top divider with soft cyan highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#2DD4BF]/32 to-transparent z-[2]"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <Reveal>
          <p className="text-xs sm:text-[13px] font-semibold text-[#99F6E4]/85 mb-4">
            Mulai Diskusi Bisnis
          </p>
          <h2 className="font-heading text-3xl sm:text-5xl font-extrabold text-white tracking-[-0.025em] leading-[1.1] text-balance mb-5">
            {headline}
          </h2>
          <p className="text-sm sm:text-base text-[#CFE2E6] leading-relaxed max-w-2xl mx-auto mb-9">
            {description}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
            <Link
              to="/konsultasi-proyek"
              className="group min-h-[50px] px-8 py-3.5 rounded-xl bg-[#2DD4BF] hover:bg-[#5EEAD4] active:scale-[0.98] text-[#07141E] font-bold text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_10px_28px_-6px_rgba(45,212,191,0.32)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_14px_32px_-6px_rgba(45,212,191,0.4)] transition-[background-color,box-shadow,transform] duration-250"
            >
              <span>Jadwalkan Konsultasi</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            <a
              href={COMPANY_DETAILS.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group min-h-[50px] px-8 py-3.5 rounded-xl border border-white/22 hover:border-[#2DD4BF]/55 bg-white/[0.025] hover:bg-white/[0.07] active:scale-[0.98] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-[background-color,border-color,transform] duration-250"
            >
              <MessageSquare className="w-4 h-4 text-[#5EEAD4] transition-transform duration-200 group-hover:scale-105" />
              <span>Diskusi via WhatsApp</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
