import React from 'react';
import { MessageSquare } from 'lucide-react';
import { COMPANY_DETAILS } from '../data/gizenData';

export const WhatsAppFloatingButton: React.FC = () => {
  return (
    <div className="fixed bottom-5 right-5 z-40">
      <a
        href={COMPANY_DETAILS.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="min-w-[44px] min-h-[44px] px-4 py-2.5 rounded-full bg-[#0F3D4E] hover:bg-[#0D7476] text-white border border-white/15 shadow-lg transition-colors duration-200 flex items-center gap-2 cursor-pointer"
        aria-label="Konsultasi via WhatsApp Gizen Labs"
        title="Konsultasi via WhatsApp Gizen Labs"
      >
        <MessageSquare className="w-4 h-4 text-[#79B8B2]" />
        <span className="font-semibold text-xs whitespace-nowrap hidden sm:inline-block">
          WhatsApp
        </span>
      </a>
    </div>
  );
};
