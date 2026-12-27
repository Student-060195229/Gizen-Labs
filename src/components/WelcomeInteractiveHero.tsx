import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { COMPANY_DETAILS } from '../data/gizenData';
import { HalftonePlanetCanvas } from './HalftonePlanetCanvas';

export const WelcomeInteractiveHero: React.FC = () => {
  return (
    <section className="relative bg-studio-hero surface-grain text-white pt-24 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-white/10 z-[2]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Headline & Restrained Actions */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p
              className="font-mono text-[11px] sm:text-xs font-medium tracking-wider text-[#9BC4C0] mb-5 hero-enter"
              style={{ '--hero-delay': '0ms' } as React.CSSProperties}
            >
              {COMPANY_DETAILS.category}
            </p>

            <h1
              className="font-heading font-bold text-white tracking-[-0.032em] leading-[1.05] text-[clamp(2.4rem,4.8vw,4.1rem)] text-balance mb-6 hero-enter"
              style={{ '--hero-delay': '50ms' } as React.CSSProperties}
            >
              Make AI Work for{' '}
              <span className="text-accent-teal">Your Business.</span>
            </h1>

            <p
              className="text-[15px] sm:text-[17px] text-[#CAD9DC] leading-[1.7] mb-9 max-w-[52ch] hero-enter"
              style={{ '--hero-delay': '100ms' } as React.CSSProperties}
            >
              Kami membantu pemilik usaha membangun website, menyesuaikan asisten AI sesuai SOP tim, menyiapkan materi promosi, dan merapikan alur kerja harian.
            </p>

            <div
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-10 hero-enter"
              style={{ '--hero-delay': '150ms' } as React.CSSProperties}
            >
              <Link
                to="/konsultasi-proyek"
                className="group min-h-[48px] px-6 py-3 rounded-md bg-[#28B8AE] hover:bg-[#38C8BE] text-[#091822] font-semibold text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors duration-200"
              >
                <span>Jadwalkan Konsultasi</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                to="/solutions"
                className="group min-h-[48px] px-6 py-3 rounded-md border border-white/20 hover:border-white/45 text-white font-medium text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors duration-200"
              >
                <span>Lihat Layanan</span>
                <ArrowRight className="w-4 h-4 text-[#74B0AC] transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div
              className="pt-6 border-t border-white/10 text-xs text-[#A8BCC0] flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2.5 hero-enter"
              style={{ '--hero-delay': '200ms' } as React.CSSProperties}
            >
              <span className="font-semibold text-[#E6EFF0] shrink-0">
                Melayani:
              </span>
              <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>UMKM</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span>E-Commerce</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span>Bisnis Jasa</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span>Perusahaan Berkembang</span>
              </span>
            </div>
          </div>

          {/* Right Column: Restrained Halftone Planet */}
          <div className="lg:col-span-6">
            <HalftonePlanetCanvas />
          </div>
        </div>
      </div>
    </section>
  );
};
