import React from 'react';
import { COMPANY_STATS } from '../data/gizenData';
import { IconRenderer } from './IconRenderer';

export const StatsSection: React.FC = () => {
  return (
    <section className="py-16 bg-[#0F3D4E] text-white relative overflow-hidden">
      
      {/* Background Accent Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {COMPANY_STATS.map((stat) => (
            <div
              key={stat.label}
              className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#1FA6A6] hover:bg-white/10 transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-xl bg-[#1FA6A6]/20 text-[#1FA6A6] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <IconRenderer name={stat.icon} className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white tracking-wide mb-2">
                {stat.label}
              </h3>
              <p className="text-xs text-[#E6EEF1]/70 leading-relaxed font-sans">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
