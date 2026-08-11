import React from 'react';
import { MessageSquare } from 'lucide-react';
import { COMPANY_DETAILS } from '../data/gizenData';

export const WhatsAppFloatingButton: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Floating Button - Opens WhatsApp Chat */}
      <a
        href={COMPANY_DETAILS.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative min-w-[48px] min-h-[48px] px-5 py-3.5 rounded-full bg-[#0F3D4E] text-white border border-[#1FA6A6]/40 shadow-xl hover:shadow-2xl hover:bg-[#18A67E] transition-all duration-300 flex items-center gap-2.5 cursor-pointer hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F3D4E]"
        aria-label="Hubungi WhatsApp Gizen Labs"
        title="Hubungi WhatsApp Gizen Labs"
      >
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#18A67E] group-hover:bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-[#18A67E] group-hover:bg-white"></span>
        </span>
        <MessageSquare className="w-5 h-5 text-white" />
        <span className="font-semibold text-xs tracking-wide hidden sm:inline-block">
          Chat WhatsApp
        </span>
      </a>
    </div>
  );
};
