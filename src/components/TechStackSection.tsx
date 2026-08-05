import React, { useState } from 'react';
import { TECH_STACK_CATEGORIES } from '../data/gizenData';
import { Layout, Server, Database, ShieldCheck, CheckCircle, Cpu, ArrowRight } from 'lucide-react';

interface TechStackSectionProps {
  onOpenContact: () => void;
}

export const TechStackSection: React.FC<TechStackSectionProps> = ({ onOpenContact }) => {
  const [activeTab, setActiveTab] = useState(TECH_STACK_CATEGORIES[0].id);

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Layout': return <Layout className="w-5 h-5" />;
      case 'Server': return <Server className="w-5 h-5" />;
      case 'Database': return <Database className="w-5 h-5" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5" />;
      default: return <Cpu className="w-5 h-5" />;
    }
  };

  const currentCategory = TECH_STACK_CATEGORIES.find(cat => cat.id === activeTab) || TECH_STACK_CATEGORIES[0];

  return (
    <section id="tech-stack" className="py-24 bg-[#EAF4F5]/60 border-y border-[#D8E6E8] relative overflow-hidden">
      {/* Background Decorative Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#1FA6A6_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.06] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0D7476]/10 border border-[#0D7476]/20 text-[#0F3D4E] text-xs font-semibold uppercase tracking-wider mb-4">
            <Cpu className="w-3.5 h-3.5 text-[#0D7476]" />
            <span>Teknologi & Tools Modern</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#17202A] tracking-tight mb-6">
            Teknologi Teruji.<br />
            <span className="text-gradient">Tanpa Kerumitan Teknis.</span>
          </h2>
          <p className="text-lg text-[#4F5B66] leading-relaxed">
            Kami menggunakan teknologi web modern yang teruji, cepat, dan aman (React, TypeScript, Tailwind CSS, Node.js) tanpa ketergantungan pada vendor tertentu.
          </p>
        </div>

        {/* Tab Selection Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {TECH_STACK_CATEGORIES.map((cat) => {
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`flex items-center gap-2.5 min-h-[48px] px-6 py-3 rounded-xl font-medium text-sm transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E] ${
                  isActive
                    ? 'bg-[#0F3D4E] text-white shadow-lg shadow-[#0F3D4E]/15 scale-[1.02]'
                    : 'bg-white text-[#4F5B66] border border-[#D8E6E8] hover:border-[#1FA6A6] hover:text-[#0F3D4E]'
                }`}
              >
                <span className={isActive ? 'text-[#79B8B2]' : 'text-[#0D7476]'}>
                  {getCategoryIcon(cat.icon)}
                </span>
                <span>{cat.category}</span>
              </button>
            );
          })}
        </div>

        {/* Active Tech Stack Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {currentCategory.technologies.map((tech, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl border border-[#D8E6E8] hover:border-[#1FA6A6] hover:shadow-xl hover:shadow-[#0F3D4E]/5 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-lg text-[#17202A] group-hover:text-[#0D7476] transition-colors">
                    {tech.name}
                  </h3>
                  <span className="px-2.5 py-1 rounded-md bg-[#EAF4F5] border border-[#D8E6E8] text-[#0F3D4E] text-xs font-semibold">
                    {tech.tag}
                  </span>
                </div>
                <p className="text-sm text-[#4F5B66] leading-relaxed mb-4">
                  {tech.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-[#D8E6E8]/60 flex items-center text-xs font-semibold text-[#18A67E] gap-1.5">
                <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                <span>Standar Rekayasa Teruji</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Box */}
        <div className="bg-gradient-to-r from-[#0F3D4E] to-[#0D7476] p-8 sm:p-10 rounded-3xl text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold mb-2">
              Punya Kebutuhan Teknologi atau Stack Spesifik?
            </h3>
            <p className="text-[#EAF4F5]/90 text-sm sm:text-base max-w-2xl">
              Kami dapat menyesuaikan pengembangan dengan infrastruktur, API, dan sistem yang sudah berjalan di bisnis Anda.
            </p>
          </div>
          <button
            onClick={onOpenContact}
            className="whitespace-nowrap min-h-[48px] px-6 py-3.5 rounded-xl bg-white text-[#0F3D4E] hover:bg-[#F7FAFB] font-bold text-sm transition-all duration-200 flex items-center gap-2 shadow-md cursor-pointer hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>Konsultasikan Stack Teknologi</span>
            <ArrowRight className="w-4 h-4 text-[#0D7476]" />
          </button>
        </div>
      </div>
    </section>
  );
};
