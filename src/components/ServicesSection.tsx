import React from 'react';
import { SERVICES } from '../data/gizenData';
import { ServiceItem } from '../types';
import { IconRenderer } from './IconRenderer';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
  onOpenContact: (subject?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService, onOpenContact }) => {
  return (
    <section id="services" className="py-24 bg-[#E6EEF1]/40 border-y border-[#E6EEF1] relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#0F3D4E]/10 text-[#0F3D4E] font-mono text-xs font-bold uppercase tracking-widest mb-4">
              <IconRenderer name="Cpu" className="w-4 h-4 text-[#1FA6A6]" />
              <span>Services & Capabilities</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0F3D4E] tracking-tight leading-tight font-heading">
              End-to-End Technology Engineering Solutions.
            </h2>
          </div>
          <p className="text-sm text-[#1D1F23]/75 max-w-md mt-4 md:mt-0 font-sans">
            We deliver full-stack software solutions designed for high performance, maintainability, data integrity, and measurable business ROI.
          </p>
        </div>

        {/* 6 Core Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="group bg-white rounded-3xl p-8 border border-[#E6EEF1] shadow-sm hover:shadow-xl hover:border-[#1FA6A6] transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
            >
              {/* Top Accent Gradient Border */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#0F3D4E] via-[#1FA6A6] to-[#79B8B2] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div>
                {/* Header Icon & Metric */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-[#0F3D4E] text-[#1FA6A6] flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-md">
                    <IconRenderer name={service.icon} className="w-6 h-6" />
                  </div>
                  <span className="text-[11px] font-mono font-bold bg-[#E6EEF1] text-[#0F3D4E] px-3 py-1 rounded-full border border-white">
                    {service.metrics}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="text-xl font-bold text-[#0F3D4E] mb-3 group-hover:text-[#1FA6A6] transition-colors font-heading">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#1D1F23]/80 leading-relaxed mb-6 font-sans">
                  {service.shortDescription}
                </p>

                {/* Capability Chips */}
                <div className="space-y-2 mb-8">
                  {service.capabilities.slice(0, 3).map((cap, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-[#1D1F23]/75">
                      <IconRenderer name="CheckCircle2" className="w-3.5 h-3.5 text-[#1FA6A6] shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-[#E6EEF1] flex items-center justify-between">
                <button
                  onClick={() => onSelectService(service)}
                  className="text-xs font-bold text-[#0F3D4E] hover:text-[#1FA6A6] transition-colors flex items-center gap-1.5 cursor-pointer font-mono uppercase tracking-wider"
                >
                  <span>Architecture Deep Dive</span>
                  <IconRenderer name="ArrowRight" className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => onOpenContact(`Advisory Interest: ${service.title}`)}
                  className="p-2 rounded-full bg-[#E6EEF1] hover:bg-[#0F3D4E] hover:text-white text-[#0F3D4E] transition-colors cursor-pointer"
                  title="Inquire about this service"
                >
                  <IconRenderer name="Send" className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
