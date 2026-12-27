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
        className="group min-w-[46px] min-h-[46px] px-4 py-2.5 rounded-full bg-[#0F3D4E] hover:bg-[#0D7476] active:scale-[0.97] text-white border border-[#2DD4BF]/25 shadow-[0_10px_28px_rgba(7,21,32,0.28)] transition-[background-color,transform,border-color] duration-200 hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer"
        aria-label="Konsultasi via WhatsApp Gizen Labs"
        title="Konsultasi via WhatsApp Gizen Labs"
      >
        <MessageSquare className="w-4 h-4 text-[#5EEAD4]" />
        <span className="font-semibold text-xs whitespace-nowrap hidden sm:inline-block">
          WhatsApp
        </span>
      </a>
    </div>
  );
};
