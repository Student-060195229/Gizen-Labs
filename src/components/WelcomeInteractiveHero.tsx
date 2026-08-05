import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_DETAILS } from '../data/gizenData';
import { 
  MessageSquare, ArrowRight, CheckCircle2, 
  Code2, Monitor, ShieldCheck, Zap
} from 'lucide-react';
import { Logo } from './Logo';

export const WelcomeInteractiveHero: React.FC = () => {
  return (
    <section className="relative pt-12 pb-16 sm:pt-20 sm:pb-24 overflow-hidden bg-[#0B1E28]">
      {/* High Quality Background Image with Dark Gradient & Grid Overlay */}
      <div className="absolute inset-0 z-0">
        <picture>
          <source media="(max-width: 767px)" type="image/webp" srcSet="/hero-bg-mobile.webp" />
          <source type="image/webp" srcSet="/hero-bg.webp" />
          <img 
            src="/hero-bg.jpg" 
            alt="" 
            aria-hidden="true"
            width={1400}
            height={800}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-center opacity-25 scale-105"
          />
        </picture>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1E28]/90 via-[#0B1E28]/80 to-[#F7FAFB]" />
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
      </div>

      {/* Ambient Lighting Glows */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gradient-to-tr from-[#1FA6A6]/30 via-[#79B8B2]/20 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#1FA6A6]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Logo Badge Header */}
        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/95 backdrop-blur-md border border-[#D8E6E8] shadow-md mb-8">
          <div className="w-7 h-7 rounded-lg overflow-hidden bg-white p-0.5 border border-[#1FA6A6]/40 shrink-0 shadow-xs">
            <Logo className="w-full h-full object-contain" />
          </div>
          <span className="text-xs font-bold text-[#0F3D4E] tracking-wide">
            Selamat Datang di <span className="text-[#0D7476]">Gizen Labs</span>
          </span>
          <span className="w-2 h-2 rounded-full bg-[#18A67E] animate-ping" />
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12] mb-6 drop-shadow-sm">
          Pengembangan Website & <br />
          <span className="bg-gradient-to-r from-[#1FA6A6] via-[#79B8B2] to-[#A8E6CF] bg-clip-text text-transparent">Aplikasi Web Terstruktur.</span>
        </h1>

        {/* Paragraph description */}
        <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-3xl mx-auto mb-8 font-medium">
          Kami merancang dan membangun website profil usaha, landing page, aplikasi web kustom, serta dashboard visualisasi data berdaya muat cepat, responsif, dan mudah dioperasikan.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a
            href={COMPANY_DETAILS.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto min-h-[48px] px-8 py-3.5 rounded-xl bg-[#1FA6A6] hover:bg-[#188B8B] text-white font-extrabold text-xs transition-all duration-200 flex items-center justify-center gap-2.5 shadow-lg shadow-[#1FA6A6]/25 cursor-pointer hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <MessageSquare className="w-4 h-4 text-white" />
            <span>Konsultasi Langsung via WhatsApp</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <Link
            to="/services"
            className="w-full sm:w-auto min-h-[48px] px-8 py-3.5 rounded-xl bg-white/10 backdrop-blur-md text-white border border-white/20 hover:border-[#1FA6A6] hover:bg-white/20 font-bold text-xs transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>Lihat Semua Layanan</span>
            <ArrowRight className="w-4 h-4 text-[#79B8B2]" />
          </Link>
        </div>

        {/* Key Value Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
          <div className="bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-[#D8E6E8] shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EAF4F5] flex items-center justify-center shrink-0">
              <Code2 className="w-5 h-5 text-[#1FA6A6]" />
            </div>
            <div>
              <div className="font-extrabold text-xs text-[#0F3D4E]">90% React & TypeScript</div>
              <div className="text-[11px] text-[#4F5B66]">Standar Kode Modern</div>
            </div>
          </div>

          <div className="bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-[#D8E6E8] shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EAF4F5] flex items-center justify-center shrink-0">
              <Monitor className="w-5 h-5 text-[#1FA6A6]" />
            </div>
            <div>
              <div className="font-extrabold text-xs text-[#0F3D4E]">99% Tampilan Responsif</div>
              <div className="text-[11px] text-[#4F5B66]">HP, Tablet & Laptop</div>
            </div>
          </div>

          <div className="bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-[#D8E6E8] shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EAF4F5] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-[#18A67E]" />
            </div>
            <div>
              <div className="font-extrabold text-xs text-[#0F3D4E]">95% Kepemilikan Kode</div>
              <div className="text-[11px] text-[#4F5B66]">Tanpa Vendor Lock-in</div>
            </div>
          </div>

          <div className="bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-[#D8E6E8] shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EAF4F5] flex items-center justify-center shrink-0">
              <Zap className="w-5 h-5 text-[#1FA6A6]" />
            </div>
            <div>
              <div className="font-extrabold text-xs text-[#0F3D4E]">100% Konsultasi WhatsApp</div>
              <div className="text-[11px] text-[#4F5B66]">Respon Cepat & Transparan</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

