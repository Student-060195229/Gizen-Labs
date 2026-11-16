import React, { useState } from 'react';
import {
  TECH_ECOSYSTEM_CATEGORIES,
  THIRD_PARTY_COST_POLICY,
} from '../data/gizenData';
import { IconRenderer } from './IconRenderer';
import { ShieldCheck, Info } from 'lucide-react';

interface TechEcosystemSectionProps {
  showCostPolicy?: boolean;
}

export const TechEcosystemSection: React.FC<TechEcosystemSectionProps> = ({
  showCostPolicy = true,
}) => {
  const [activeTab, setActiveTab] = useState(TECH_ECOSYSTEM_CATEGORIES[0].id);

  const currentCategory =
    TECH_ECOSYSTEM_CATEGORIES.find((cat) => cat.id === activeTab) ||
    TECH_ECOSYSTEM_CATEGORIES[0];

  return (
    <section
      id="technology-ecosystem"
      className="py-20 bg-[#EFF5F6] border-y border-[#D8E6E8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-10">
          <p className="text-xs font-semibold text-[#0D7476] mb-2">
            Pendekatan Teknologi Bebas Vendor
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#0F3D4E] tracking-tight text-balance mb-4">
            Teknologi Dipilih Berdasarkan Kebutuhan Bisnis Anda.
          </h2>
          <p className="text-sm sm:text-base text-[#4F5B66] leading-relaxed">
            Gizen Labs tidak mengikat klien pada satu vendor atau software tertentu. Kami mengevaluasi, menghubungkan, dan mengonfigurasi tools yang paling sesuai dengan proses kerja serta anggaran usaha Anda.
          </p>
        </div>

        {/* Interactive Category Tabs */}
        <div
          className="flex flex-wrap items-center gap-2 mb-8"
          role="tablist"
          aria-label="Kategori Ekosistem Teknologi"
        >
          {TECH_ECOSYSTEM_CATEGORIES.map((cat) => {
            const isActive = cat.id === activeTab;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(cat.id)}
                className={`inline-flex items-center gap-2 min-h-[42px] px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#0F3D4E] text-white'
                    : 'bg-white text-[#4F5B66] border border-[#D8E6E8] hover:text-[#0F3D4E] hover:border-[#0D7476]'
                }`}
              >
                <IconRenderer name={cat.icon} className="w-4 h-4 shrink-0" />
                <span>{cat.category}</span>
              </button>
            );
          })}
        </div>

        {/* Category Summary & Tools Grid */}
        <div className="bg-white rounded-2xl border border-[#D8E6E8] p-6 sm:p-8 mb-8">
          <p className="text-sm text-[#4F5B66] mb-6 pb-5 border-b border-[#D8E6E8]/70">
            {currentCategory.summary}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {currentCategory.tools.map((tool) => (
              <div
                key={tool.name}
                className="p-5 rounded-xl bg-[#F7FAFB] border border-[#D8E6E8] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-2">
                    <h3 className="font-heading font-bold text-base text-[#0F3D4E]">
                      {tool.name}
                    </h3>
                    <span className="text-[11px] font-medium text-[#0D7476]">
                      {tool.role}
                    </span>
                  </div>
                  <p className="text-xs text-[#4F5B66] leading-relaxed">
                    {tool.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-[#D8E6E8]/70 flex items-start gap-2.5 text-xs text-[#4F5B66]">
            <Info className="w-4 h-4 text-[#0D7476] shrink-0 mt-0.5" />
            <p>
              <strong>Catatan Independen:</strong> Daftar platform di atas merupakan contoh teknologi yang dapat dipertimbangkan dan diintegrasikan sesuai kebutuhan proyek, bukan pernyataan kemitraan resmi (official partnership) antara Gizen Labs dengan vendor-vendor tersebut.
            </p>
          </div>
        </div>

        {/* Third-Party Cost & Ownership Policy */}
        {showCostPolicy && (
          <div className="bg-white rounded-2xl border border-[#D8E6E8] p-6 sm:p-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#D8E6E8]">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0D7476] mb-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Kebijakan Biaya Pihak Ketiga &amp; Kepemilikan Akun</span>
                </div>
                <h3 className="font-heading text-xl font-extrabold text-[#0F3D4E]">
                  Pemisahan Biaya Jasa Gizen Labs &amp; Biaya Platform Pihak Ketiga
                </h3>
              </div>
              <p className="text-xs text-[#4F5B66] max-w-md leading-relaxed">
                Biaya jasa Gizen Labs tidak digabungkan secara samar dengan biaya langganan software maupun anggaran iklan. Apabila memungkinkan, akun dan data bisnis dimiliki langsung oleh Anda.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {THIRD_PARTY_COST_POLICY.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-xl bg-[#F7FAFB] border border-[#D8E6E8]"
                >
                  <div className="text-xs font-bold text-[#0F3D4E] mb-0.5">
                    {item.label}
                  </div>
                  <div className="text-[11px] font-semibold text-[#0D7476] mb-2">
                    Dibayarkan ke: {item.paidTo}
                  </div>
                  <p className="text-xs text-[#4F5B66] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
