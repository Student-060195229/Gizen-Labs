import React, { useState } from 'react';
import { FAQ_ITEMS } from '../data/gizenData';
import { IconRenderer } from './IconRenderer';

export const FaqSection: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  return (
    <section id="faq" className="py-24 bg-[#F6F7F8] relative">
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0F3D4E]/10 text-[#0F3D4E] font-mono text-xs font-bold uppercase tracking-widest mb-4">
            <IconRenderer name="Compass" className="w-4 h-4 text-[#1FA6A6]" />
            <span>Pertanyaan Umum (FAQ)</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0F3D4E] tracking-tight leading-tight mb-4 font-heading">
            Jawaban Transparan & Jelas
          </h2>
          <p className="text-sm sm:text-base text-[#1D1F23]/80 leading-relaxed font-sans">
            Informasi penting seputar proses kerja, estimasi pengerjaan, dan garansi pengembangan bersama Gizen Labs.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openFaqId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-white border-[#1FA6A6] shadow-md'
                    : 'bg-white/70 border-[#E6EEF1] hover:border-[#79B8B2]'
                }`}
              >
                <button
                  onClick={() => toggleFaq(item.id)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="text-sm sm:text-base font-bold text-[#0F3D4E] font-heading">
                    {item.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    isOpen ? 'bg-[#0F3D4E] text-[#1FA6A6]' : 'bg-[#E6EEF1] text-[#0F3D4E]'
                  }`}>
                    <IconRenderer name={isOpen ? 'Minus' : 'Plus'} className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-0 animate-fadeIn">
                    <p className="text-xs sm:text-sm text-[#1D1F23]/80 leading-relaxed border-t border-[#E6EEF1] pt-4 font-sans whitespace-pre-line">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
