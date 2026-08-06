import React from 'react';
import { TESTIMONIALS } from '../data/gizenData';
import { IconRenderer } from './IconRenderer';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-[#EAF4F5]/40 border-y border-[#D8E6E8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0F3D4E]/10 text-[#0F3D4E] font-mono text-xs font-bold uppercase tracking-widest mb-4">
            <IconRenderer name="HeartHandshake" className="w-4 h-4 text-[#0D7476]" />
            <span>Komitmen & Standar Kerja</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F3D4E] tracking-tight leading-tight mb-4">
            Prinsip Layanan & Kualitas Gizen Labs.
          </h2>
          <p className="text-sm sm:text-base text-[#4F5B66] leading-relaxed">
            Kami mengutamakan kejujuran, kepemilikan kode penuh bagi klien, serta kualitas hasil pengerjaan yang rapi dan terstruktur.
          </p>
        </div>

        {/* Testimonials / Commitments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl p-8 border border-[#D8E6E8] shadow-sm hover:border-[#1FA6A6] transition-all duration-300 flex flex-col justify-between space-y-6"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1 text-amber-500">
                    {[...Array(item.rating)].map((_, i) => (
                      <IconRenderer key={`star-${item.id}-${i}`} name="Star" className="w-4 h-4 fill-amber-500" />
                    ))}
                  </div>
                  <span className="text-[10px] font-mono font-bold bg-[#0F3D4E] text-[#79B8B2] px-3 py-1 rounded-full uppercase">
                    {item.impactMetric}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#17202A] leading-relaxed font-sans mb-6">
                  "{item.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-[#D8E6E8] flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-white border border-[#1FA6A6] p-1 flex items-center justify-center shrink-0">
                  <img
                    src={item.avatar}
                    alt={item.author}
                    width={40}
                    height={40}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0F3D4E]">{item.author}</h3>
                  <p className="text-xs text-[#4F5B66]">{item.role} • <span className="font-semibold text-[#0F3D4E]">{item.organization}</span></p>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
