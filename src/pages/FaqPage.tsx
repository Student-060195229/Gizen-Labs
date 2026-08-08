import React, { useState } from 'react';
import { COMPANY_DETAILS, FAQ_ITEMS } from '../data/gizenData';
import { SEO } from '../components/SEO';
import { 
  HelpCircle, ChevronDown, MessageSquare, Search, ShieldCheck, ArrowRight 
} from 'lucide-react';

export const FaqPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const faqCategories = ['All', 'General', 'Engineering', 'Process', 'Consulting'];

  const filteredFaqs = FAQ_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
    const matchesSearch = item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#F7FAFB] text-[#17202A] pt-28 pb-20">
      <SEO
        title="FAQ Jasa Pembuatan Website Terbaik & Murah — Gizen Labs"
        description="Jawaban lengkap seputar biaya jasa pembuatan website murah, proses jasa website untuk bisnis & portofolio, teknologi, serta garansi dari Gizen Labs."
        keywords="Jasa Website, Jasa Website Murah, Jasa Website Terbaik, jasa website untuk bisnis, jasa website portofolio, jasa pembuatan website, FAQ Gizen Labs"
        path="/faq"
        schema={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": FAQ_ITEMS.map(item => ({
            "@type": "Question",
            "name": item.question,
            "acceptedAnswer": {
              "@type": "Answer",
              "text": item.answer
            }
          }))
        }}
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

      {/* Search & Categories Bar */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="relative mb-6">
          <label htmlFor="faq-search" className="sr-only">Cari pertanyaan FAQ</label>
          <Search className="w-5 h-5 text-[#4F5B66] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="faq-search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari pertanyaan atau kata kunci..."
            className="w-full min-h-[48px] pl-12 pr-4 py-3.5 rounded-2xl bg-white border border-[#D8E6E8] text-sm text-[#0F3D4E] focus:outline-none focus:border-[#1FA6A6] focus:ring-2 focus:ring-[#0F3D4E]/20 shadow-xs"
          />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          {faqCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`min-h-[48px] px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E] ${
                activeCategory === cat
                  ? 'bg-[#0F3D4E] text-white shadow-sm'
                  : 'bg-white text-[#4F5B66] border border-[#D8E6E8] hover:border-[#1FA6A6]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Accordion FAQ List */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4 mb-20">
        {filteredFaqs.length === 0 ? (
          <div className="bg-white p-8 rounded-2xl text-center border border-[#D8E6E8]">
            <p className="text-sm text-[#4F5B66]">Tidak ada pertanyaan yang sesuai dengan kata kunci pencarian Anda.</p>
          </div>
        ) : (
          filteredFaqs.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white rounded-2xl border border-[#D8E6E8] overflow-hidden transition-all shadow-xs"
              >
                <button
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="w-full min-h-[48px] p-6 text-left flex items-center justify-between gap-4 font-bold text-base text-[#0F3D4E] hover:text-[#0D7476] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E]"
                >
                  <span>{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-[#0D7476] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 border-t border-[#D8E6E8]/60 text-xs text-[#4F5B66] leading-relaxed animate-in fade-in duration-150 whitespace-pre-line">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })
        )}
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
