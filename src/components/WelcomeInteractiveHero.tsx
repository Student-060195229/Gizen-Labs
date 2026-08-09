import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_DETAILS } from '../data/gizenData';
import { MessageSquare, ArrowRight } from 'lucide-react';
import { Logo } from './Logo';

export const WelcomeInteractiveHero: React.FC = () => {
  return (
    <section className="relative pt-16 pb-20 sm:pt-24 sm:pb-28 overflow-hidden bg-[#0B1E28]">
      {/* High Quality Background Image with Contrast Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://lh3.googleusercontent.com/d/1WGu5Sx0x6glzgf312p-9IFwmh9GjupNy" 
          alt="Gizen Labs Hero Background" 
          aria-hidden="true"
          width={1920}
          height={1080}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="w-full h-full object-cover object-center opacity-85 transition-opacity duration-300"
          onError={(e) => {
            (e.target as HTMLImageElement).src = "https://drive.google.com/thumbnail?id=1WGu5Sx0x6glzgf312p-9IFwmh9GjupNy&sz=w1920";
          }}
        />
        {/* High-Contrast Dual-Layer Scrim for Perfect Typography Legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1E28]/80 via-[#0B1E28]/65 to-[#0B1E28]" />
        <div className="absolute inset-0 bg-black/25" />
      </div>

      {/* Subtle Ambient Glow */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-[#1FA6A6]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Logo Badge Header */}
        <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-slate-900/85 backdrop-blur-md border border-white/20 shadow-xl mb-8">
          <div className="w-6 h-6 rounded-md overflow-hidden bg-white p-0.5 border border-[#1FA6A6]/50 shrink-0 shadow-xs">
            <Logo className="w-full h-full object-contain" />
          </div>
          <span className="text-xs font-semibold text-white tracking-wide">
            Membangun teknologi. Menyederhanakan bisnis.
          </span>
          <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse ml-0.5" />
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15] mb-6 drop-shadow-md">
          Pengembangan Website & <br />
          <span className="bg-gradient-to-r from-[#2DD4BF] via-[#38BDF8] to-[#A7F3D0] bg-clip-text text-transparent">
            Aplikasi Web Terstruktur
          </span>
        </h1>

        {/* Paragraph Description */}
        <p className="text-base sm:text-lg text-slate-100 leading-relaxed max-w-2xl mx-auto mb-10 font-normal drop-shadow-sm">
          Kami merancang dan membangun website profil usaha, landing page, aplikasi web kustom, serta dashboard visualisasi data berdaya muat cepat, responsif, dan mudah dioperasikan.
        </p>

        {/* Call to Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={COMPANY_DETAILS.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto min-h-[48px] px-8 py-3.5 rounded-xl bg-[#1FA6A6] hover:bg-[#158080] text-white font-extrabold text-xs transition-all duration-200 flex items-center justify-center gap-2.5 shadow-xl shadow-[#1FA6A6]/30 cursor-pointer hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <MessageSquare className="w-4 h-4 text-white" />
            <span>Konsultasi Langsung via WhatsApp</span>
            <ArrowRight className="w-4 h-4 text-white" />
          </a>

          <Link
            to="/services"
            className="w-full sm:w-auto min-h-[48px] px-8 py-3.5 rounded-xl bg-slate-900/80 backdrop-blur-md text-white border border-white/25 hover:border-white/50 hover:bg-slate-800/90 font-bold text-xs transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>Lihat Semua Layanan</span>
            <ArrowRight className="w-4 h-4 text-[#38BDF8]" />
          </Link>
        </div>
      </div>
    </section>
  );
};


