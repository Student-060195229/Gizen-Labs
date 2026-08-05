import React, { useState } from 'react';
import { MessageSquare, X, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { COMPANY_DETAILS } from '../data/gizenData';

export const WhatsAppFloatingButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Expanded Quick Contact Card */}
      {isOpen && (
        <div className="mb-3 w-80 bg-white rounded-2xl border border-[#D8E6E8] shadow-2xl p-5 text-[#17202A] animate-in fade-in slide-in-from-bottom-3 duration-200">
          <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#D8E6E8]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#18A67E]/15 flex items-center justify-center text-[#18A67E] font-bold text-xs">
                GL
              </div>
              <div>
                <h3 className="font-bold text-sm text-[#0F3D4E]">{COMPANY_DETAILS.name}</h3>
                <p className="text-[11px] text-[#0D7476] font-medium flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#18A67E] animate-pulse" />
                  Aktif untuk Konsultasi
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="min-w-[48px] min-h-[48px] flex items-center justify-center p-2 rounded-lg text-[#4F5B66] hover:bg-[#EAF4F5] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E]"
              aria-label="Tutup pesan WhatsApp"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <p className="text-xs text-[#4F5B66] leading-relaxed mb-4">
            Halo! Butuh konsultasi pembuatan website, aplikasi web, atau sistem kustom usaha Anda? Diskusi langsung dengan tim teknis kami via WhatsApp.
          </p>

          <a
            href={COMPANY_DETAILS.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full min-h-[48px] py-3 px-4 rounded-xl bg-[#0F3D4E] hover:bg-[#1FA6A6] text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer hover:scale-[1.01] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E]"
          >
            <MessageSquare className="w-4 h-4 text-[#79B8B2]" />
            <span>Mulai Chat WhatsApp</span>
            <ArrowUpRight className="w-4 h-4 opacity-80" />
          </a>

          <div className="mt-3 text-[10px] text-[#4F5B66] flex items-center justify-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#0D7476]" />
            <span>Konsultasi Gratis • Respon Cepat</span>
          </div>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative min-w-[48px] min-h-[48px] px-5 py-3.5 rounded-full bg-[#0F3D4E] text-white border border-[#1FA6A6]/40 shadow-xl hover:shadow-2xl hover:bg-[#1FA6A6] transition-all duration-300 flex items-center gap-2.5 cursor-pointer hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E]"
        aria-label="Konsultasi via WhatsApp"
        aria-expanded={isOpen}
        title="Chat dengan Gizen Labs via WhatsApp"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#18A67E] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-[#18A67E]"></span>
        </span>
        <MessageSquare className="w-5 h-5 text-white" />
        <span className="font-semibold text-xs tracking-wide hidden sm:inline-block">
          Konsultasi WhatsApp
        </span>
      </button>
    </div>
  );
};
