import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { COMPANY_DETAILS } from '../data/gizenData';
import { HalftonePlanetCanvas } from './HalftonePlanetCanvas';

const HERO_PARTICLES = [
  { top: '18%', left: '7%', size: 3, duration: '9s', delay: '0s' },
  { top: '34%', left: '42%', size: 2.5, duration: '11s', delay: '1.4s' },
  { top: '72%', left: '12%', size: 3, duration: '10s', delay: '2.2s' },
  { top: '80%', left: '47%', size: 2, duration: '8.5s', delay: '0.8s' },
  { top: '22%', left: '89%', size: 2.5, duration: '12s', delay: '1.8s' },
  { top: '66%', left: '92%', size: 3, duration: '9.5s', delay: '3s' },
];

export const WelcomeInteractiveHero: React.FC = () => {
  return (
    <section className="relative bg-studio-hero surface-grain text-white pt-24 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28 overflow-hidden">
      {/* Low-intensity drifting ambient particles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-[2]">
        {HERO_PARTICLES.map((p, idx) => (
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

      {/* Selective hairline bottom boundary */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#2DD4BF]/28 to-transparent z-[2]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Value Proposition & Primary Actions */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p
              className="text-xs sm:text-[13px] font-semibold tracking-wide text-[#99F6E4]/85 mb-5 hero-enter"
              style={{ '--hero-delay': '0ms' } as React.CSSProperties}
            >
              {COMPANY_DETAILS.category}
            </p>

            <h1
              className="font-heading font-extrabold text-white tracking-[-0.028em] leading-[1.05] text-[clamp(2.5rem,5vw,4.25rem)] text-balance mb-6 hero-enter"
              style={{ '--hero-delay': '60ms' } as React.CSSProperties}
            >
              Make AI Work for{' '}
              <span className="text-gradient-teal">Your Business.</span>
            </h1>

            <p
              className="text-base sm:text-lg text-[#D8E8EB] leading-[1.65] mb-9 max-w-xl hero-enter"
              style={{ '--hero-delay': '120ms' } as React.CSSProperties}
            >
              Studio teknologi AI untuk membangun website, menyesuaikan asisten AI sesuai SOP, menyiapkan materi promosi, dan merapikan alur kerja bisnis Anda.
            </p>

            <div
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-10 hero-enter"
              style={{ '--hero-delay': '180ms' } as React.CSSProperties}
            >
              <Link
                to="/konsultasi-proyek"
                className="group min-h-[50px] px-7 py-3.5 rounded-xl bg-[#2DD4BF] hover:bg-[#5EEAD4] active:scale-[0.98] text-[#07141E] font-bold text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_10px_28px_-6px_rgba(45,212,191,0.32)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_14px_32px_-6px_rgba(45,212,191,0.4)] transition-[background-color,box-shadow,transform] duration-250"
              >
                <span>Jadwalkan Konsultasi</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>

              <Link
                to="/solutions"
                className="group min-h-[50px] px-7 py-3.5 rounded-xl border border-white/22 hover:border-[#2DD4BF]/55 bg-white/[0.025] hover:bg-white/[0.07] active:scale-[0.98] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-[background-color,border-color,transform] duration-250"
              >
                <span>Jelajahi Solusi Kami</span>
                <ArrowRight className="w-4 h-4 text-[#5EEAD4] transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>

            <div
              className="pt-6 border-t border-white/10 text-xs sm:text-[13px] text-[#B8D2D6] flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-2.5 hero-enter"
              style={{ '--hero-delay': '270ms' } as React.CSSProperties}
            >
              <span className="font-semibold text-white shrink-0">Dirancang untuk:</span>
              <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>UMKM</span>
                <span aria-hidden="true" className="text-[#2DD4BF]/60">·</span>
                <span>E-Commerce</span>
                <span aria-hidden="true" className="text-[#2DD4BF]/60">·</span>
                <span>Bisnis Jasa</span>
                <span aria-hidden="true" className="text-[#2DD4BF]/60">·</span>
                <span>SME</span>
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Halftone Planet with Depth & Dynamic Orbit */}
          <div className="lg:col-span-6">
            <HalftonePlanetCanvas />
          </div>
        </div>
      </div>
    </section>
  );
};
