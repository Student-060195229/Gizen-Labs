import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { COMPANY_DETAILS } from '../data/gizenData';
import { VISUAL_ASSETS } from '../assets/visuals';

export const WelcomeInteractiveHero: React.FC = () => {
  return (
    <section className="relative bg-[#0B1E28] text-white pt-24 pb-16 sm:pt-28 sm:pb-24 overflow-hidden">
      <div className="absolute inset-0 bg-architectural-grid-dark opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Value Proposition & Primary Action */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-wide text-[#9CC8C3] mb-4">
              {COMPANY_DETAILS.name} · {COMPANY_DETAILS.category}
            </p>

            <h1 className="font-heading font-extrabold text-white tracking-tight leading-[1.08] text-[clamp(2.25rem,4.2vw,3.75rem)] text-balance mb-5">
              Make AI Work for{' '}
              <span className="text-[#79B8B2]">Your Business.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#EAF4F5] leading-relaxed mb-3 max-w-xl">
              {COMPANY_DETAILS.heroSubcopyId}
            </p>
            <p className="text-sm text-[#9CC8C3]/90 leading-relaxed mb-8 max-w-xl">
              {COMPANY_DETAILS.heroSubcopyEn}
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-8">
              <Link
                to="/konsultasi-proyek"
                className="min-h-[48px] px-6 py-3.5 rounded-lg bg-[#1FA6A6] hover:bg-[#198E8E] text-white font-bold text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors duration-150"
              >
                <span>Book a Consultation</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <Link
                to="/solutions"
                className="min-h-[48px] px-6 py-3.5 rounded-lg border border-white/25 hover:border-white/50 bg-white/5 hover:bg-white/10 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors duration-150"
              >
                <span>Explore Our Solutions</span>
                <ArrowRight className="w-4 h-4 text-[#79B8B2]" />
              </Link>
            </div>

            <div className="pt-6 border-t border-white/10 text-xs text-[#D8E6E8]/80 flex flex-wrap items-center gap-x-3 gap-y-1.5">
              <span className="font-semibold text-white">Dipercaya untuk kebutuhan:</span>
              <span>UMKM &amp; Usaha Lokal</span>
              <span aria-hidden="true">·</span>
              <span>E-Commerce</span>
              <span aria-hidden="true">·</span>
              <span>Bisnis Jasa</span>
              <span aria-hidden="true">·</span>
              <span>Perusahaan Berkembang</span>
            </div>
          </div>

          {/* Right Column: Clean Editorial Hero Visual */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-white/15 bg-[#0F2A37] shadow-2xl">
              <img
                src={VISUAL_ASSETS.heroConnectedWorkflows}
                alt="Ruang konsultasi strategi bisnis dan sistem digital Gizen Labs"
                width={1376}
                height={768}
                loading="eager"
                fetchPriority="high"
                className="w-full h-64 sm:h-80 lg:h-[420px] object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
