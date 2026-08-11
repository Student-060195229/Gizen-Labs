import React from 'react';
import { COMPANY_DETAILS, FAQ_ITEMS } from '../data/gizenData';
import { SEO } from '../components/SEO';
import { FaqAccordion } from '../components/FaqAccordion';
import { MessageSquare, ArrowRight } from 'lucide-react';

export const FaqPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F7FAFB] text-[#17202A] pt-28 pb-20">
      <SEO
        title="FAQ Jasa Pembuatan Website Terbaik & Murah — Gizen Labs"
        description="Jawaban lengkap seputar biaya jasa pembuatan website murah, proses jasa website untuk bisnis & portofolio, teknologi, serta garansi dari Gizen Labs."
        keywords="Jasa Website, Jasa Website Murah, Jasa Website Terbaik, jasa website untuk bisnis, jasa website portofolio, jasa pembuatan website, FAQ Gizen Labs"
        path="/faq"
      />
      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="bg-[#0B1E28] text-white rounded-3xl p-8 sm:p-14 relative overflow-hidden shadow-xl border border-[#1FA6A6]/20 text-center">
          <picture>
            <source type="image/webp" srcSet="/hero-bg.webp" />
            <img 
              src="/hero-bg.jpg" 
              alt="" 
              width={1400}
              height={800}
              loading="lazy"
              decoding="async"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover object-center opacity-25"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B1E28]/95 via-[#0B1E28]/85 to-[#0F3D4E]/90" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-[#1FA6A6]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-3xl mx-auto relative z-10">
            <span className="text-[#79B8B2] text-xs font-extrabold uppercase tracking-widest block mb-3">
              Bantuan & FAQ
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
              Pertanyaan yang Sering Diajukan
            </h1>
            <p className="text-base sm:text-lg text-[#EAF4F5] leading-relaxed max-w-2xl mx-auto">
              Jawaban lengkap seputar estimasi pengerjaan, skema pembayaran, kepemilikan kode, dan garansi layanan di Gizen Labs.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Accordion & Dynamic JSON-LD Schema Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <FaqAccordion
          items={FAQ_ITEMS}
          title=""
          description=""
          showSearch={true}
          showCategories={true}
          showSchemaInspector={false}
          schemaScope="all"
          allowMultipleOpen={true}
        />
      </section>

      {/* WhatsApp CTA */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-[#0F3D4E] text-white p-10 rounded-3xl shadow-xl">
          <h2 className="text-2xl font-extrabold mb-3">Masih Memiliki Pertanyaan?</h2>
          <p className="text-xs sm:text-sm text-[#EAF4F5] max-w-xl mx-auto mb-6 leading-relaxed">
            Setiap bisnis memiliki tantangan yang berbeda. Jika Anda belum menemukan jawaban yang dicari, jangan ragu menghubungi tim Gizen Labs. Kami siap membantu memahami kebutuhan Anda dan mendiskusikan solusi yang paling sesuai.
          </p>
          <a
            href={COMPANY_DETAILS.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center min-h-[48px] gap-2 px-8 py-3.5 rounded-xl bg-[#1FA6A6] hover:bg-[#188B8B] text-white font-extrabold text-xs transition-all shadow-md cursor-pointer hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <MessageSquare className="w-4 h-4 text-white" />
            <span>Diskusi Langsung via WhatsApp</span>
            <ArrowRight className="w-4 h-4 text-white" />
          </a>
        </div>
      </section>
    </div>
  );
};

