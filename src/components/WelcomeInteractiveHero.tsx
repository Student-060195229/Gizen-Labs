import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { COMPANY_DETAILS } from '../data/gizenData';
import { HalftonePlanetCanvas } from './HalftonePlanetCanvas';

export const WelcomeInteractiveHero: React.FC = () => {
  return (
    <section className="relative bg-[#0B1E28] text-white pt-24 pb-16 sm:pt-28 sm:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Value Proposition & Primary Action */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p
              className="text-xs font-semibold tracking-wide text-[#9CC8C3] mb-4 hero-enter"
              style={{ '--hero-delay': '0ms' } as React.CSSProperties}
            >
              {COMPANY_DETAILS.category}
            </p>

            <h1
              className="font-heading font-extrabold text-white tracking-tight leading-[1.08] text-[clamp(2.25rem,4.2vw,3.75rem)] text-balance mb-5 hero-enter"
              style={{ '--hero-delay': '70ms' } as React.CSSProperties}
            >
              Make AI Work for{' '}
              <span className="text-[#79B8B2]">Your Business.</span>
            </h1>

            <p
              className="text-base sm:text-lg text-[#EAF4F5] leading-relaxed mb-8 max-w-xl hero-enter"
              style={{ '--hero-delay': '140ms' } as React.CSSProperties}
            >
              {COMPANY_DETAILS.heroSubcopy}
            </p>

            <div
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-8 hero-enter"
              style={{ '--hero-delay': '210ms' } as React.CSSProperties}
            >
              <Link
                to="/konsultasi-proyek"
                className="group min-h-[48px] px-6 py-3.5 rounded-lg bg-[#1FA6A6] hover:bg-[#198E8E] active:scale-[0.99] text-white font-bold text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap transition-[background-color,transform] duration-150"
              >
                <span>Jadwalkan Konsultasi</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                to="/solutions"
                className="group min-h-[48px] px-6 py-3.5 rounded-lg border border-white/25 hover:border-white/50 bg-white/5 hover:bg-white/10 active:scale-[0.99] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap transition-[background-color,border-color,transform] duration-150"
              >
                <span>Jelajahi Solusi Kami</span>
                <ArrowRight className="w-4 h-4 text-[#79B8B2] transition-transform duration-150 group-hover:translate-x-1" />
              </Link>
            </div>

            <div
              className="pt-6 border-t border-white/10 text-xs text-[#D8E6E8]/80 flex flex-wrap items-center gap-x-2 gap-y-1.5 hero-enter"
              style={{ '--hero-delay': '260ms' } as React.CSSProperties}
            >
              <span className="font-semibold text-white">Dirancang untuk:</span>
              <span>UMKM, E-Commerce, Bisnis Jasa, dan SME</span>
            </div>
          </div>

          {/* Right Column: Seamless Transparent Halftone / Dot-Matrix Planet Illustration */}
          <div className="lg:col-span-6">
            <HalftonePlanetCanvas />
          </div>
        </div>
      </div>
    </section>
  );
};
