import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Button } from './ui/Button';

/**
 * Konfigurasi aset visual hero beranda.
 * Untuk mengganti visual hero nanti, cukup timpa file di folder `public/images/`
 * atau ubah path pada konstanta ini.
 */
const HERO_VISUAL = {
  webpSmall: '/images/hero-macmini-network-800.webp',
  webpLarge: '/images/hero-macmini-network.webp',
  fallbackJpg: '/images/hero-macmini-network.jpg',
  width: 1376,
  height: 768,
  alt: 'Rangkaian unit komputasi ringkas bergaya Mac Mini dari aluminium yang saling terhubung jalur serat teal di atas permukaan navy gelap',
} as const;

export const WelcomeInteractiveHero: React.FC = () => {
  return (
    <section className="relative bg-navy text-white pt-24 pb-0 sm:pt-28 lg:pt-36 lg:pb-24 overflow-hidden border-b border-white/10">
      {/* Konten teks kiri (~48% desktop), tetap bersih di atas latar navy */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pb-3 lg:pb-0">
        <div className="lg:w-[48%] xl:w-[46%] flex flex-col justify-center">
          <p
            className="text-xs sm:text-[13px] font-semibold tracking-wide text-teal mb-3.5 sm:mb-4 hero-enter"
            style={{ '--hero-delay': '0ms' } as React.CSSProperties}
          >
            Mitra Solusi Digital &amp; AI
          </p>

          <h1
            className="font-heading font-extrabold text-white tracking-[-0.028em] leading-[1.08] text-[1.95rem] sm:text-[2.75rem] lg:text-[3.35rem] text-balance mb-4 sm:mb-5 hero-enter"
            style={{ '--hero-delay': '50ms' } as React.CSSProperties}
          >
            Website, Otomasi &amp;{' '}
            <span className="text-teal">Asisten AI</span> untuk Bisnis Anda.
          </h1>

          <p
            className="text-sm sm:text-base lg:text-[17px] text-ink-on-dark leading-relaxed mb-6 sm:mb-8 max-w-[48ch] hero-enter"
            style={{ '--hero-delay': '100ms' } as React.CSSProperties}
          >
            Gizen Labs membantu pemilik usaha membangun website, merapikan alur kerja, dan menyiapkan asisten AI sesuai kebutuhan operasional tim.
          </p>

          <div
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 hero-enter"
            style={{ '--hero-delay': '150ms' } as React.CSSProperties}
          >
            <Button to="/konsultasi-proyek" variant="teal" size="lg">
              <span>Jadwalkan Konsultasi</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Button>

            <Button to="/solutions" variant="outlineDark" size="lg">
              <span>Lihat Solusi</span>
              <ArrowRight className="w-4 h-4 text-teal transition-transform duration-200 group-hover:translate-x-0.5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Visual menyatu penuh dengan header/hero navy (tanpa bingkai/kotak blok) */}
      <div
        className="relative w-full aspect-[16/10] sm:aspect-[16/9] lg:aspect-auto lg:absolute lg:inset-y-0 lg:right-0 lg:w-[66%] xl:w-[62%] pointer-events-none select-none overflow-hidden hero-enter"
        style={{ '--hero-delay': '120ms' } as React.CSSProperties}
      >
        <picture className="block w-full h-full">
          <source
            type="image/webp"
            srcSet={`${HERO_VISUAL.webpSmall} 800w, ${HERO_VISUAL.webpLarge} 1376w`}
            sizes="(min-width: 1024px) 64vw, 100vw"
          />
          <img
            src={HERO_VISUAL.fallbackJpg}
            width={HERO_VISUAL.width}
            height={HERO_VISUAL.height}
            alt={HERO_VISUAL.alt}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[72%_52%] lg:object-[72%_52%]"
          />
        </picture>

        {/* Masking gradien halus agar tepi gambar melebur sempurna ke latar #0B1B24 */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-0 bg-gradient-to-r from-navy via-navy/65 via-24% to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-navy via-transparent via-22% to-navy/75 lg:from-navy/75 lg:via-transparent lg:to-navy/45"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-navy/65 to-transparent"
        />
      </div>
    </section>
  );
};
