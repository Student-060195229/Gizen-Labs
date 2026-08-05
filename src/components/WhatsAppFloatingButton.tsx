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
                <h4 className="font-bold text-sm text-[#0F3D4E]">{COMPANY_DETAILS.name}</h4>
                <p className="text-[11px] text-[#18A67E] font-medium flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#18A67E] animate-pulse" />
                  Online for Consultation
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg text-[#5B6570] hover:bg-[#EAF4F5] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-[#5B6570] leading-relaxed mb-4">
            Halo! Need advice on your website, web application, or custom business software? Chat directly with our engineering lead via WhatsApp.
          </p>

          <a
            href={COMPANY_DETAILS.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-2.5 px-4 rounded-xl bg-[#18A67E] hover:bg-[#158e6c] text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer hover:scale-[1.01]"
          >
            <MessageSquare className="w-4 h-4" />
            Start WhatsApp Chat
            <ArrowUpRight className="w-3.5 h-3.5 opacity-80" />
          </a>

          <div className="mt-3 text-[10px] text-[#5B6570] flex items-center justify-center gap-1">
            <ShieldCheck className="w-3 h-3 text-[#1FA6A6]" />
            Free Consultation • No Obligations
          </div>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative px-4 py-3 rounded-full bg-[#0F3D4E] text-white border border-[#1FA6A6]/40 shadow-xl hover:shadow-2xl hover:bg-[#1FA6A6] transition-all duration-300 flex items-center gap-2.5 cursor-pointer hover:scale-105"
        title="Chat with Gizen Labs via WhatsApp"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#18A67E] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-[#18A67E]"></span>
        </span>
        <MessageSquare className="w-5 h-5 text-white" />
        <span className="font-semibold text-xs tracking-wide hidden sm:inline-block">
          Consult via WhatsApp
        </span>
      </button>
    </div>
  );
};
