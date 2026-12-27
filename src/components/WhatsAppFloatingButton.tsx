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
        className="group min-w-[46px] min-h-[46px] px-4 py-2.5 rounded-md bg-[#0F3D4E] hover:bg-[#0D7476] active:scale-[0.98] text-white border border-[#55C9C0]/30 shadow-[0_8px_20px_-8px_rgba(9,24,34,0.45)] transition-[background-color,transform,border-color] duration-200 hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer"
        aria-label="Konsultasi via WhatsApp Gizen Labs"
        title="Konsultasi via WhatsApp Gizen Labs"
      >
        <MessageSquare className="w-4 h-4 text-[#55C9C0]" />
        <span className="font-semibold text-xs whitespace-nowrap hidden sm:inline-block">
          WhatsApp
        </span>
      </a>
    </div>
  );
};
