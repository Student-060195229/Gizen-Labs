import React from 'react';
import { MessageSquare } from 'lucide-react';
import { COMPANY_DETAILS } from '../data/gizenData';

export const WhatsAppFloatingButton: React.FC = () => {
  return (
    <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(0.75rem,env(safe-area-inset-right))] sm:bottom-5 sm:right-4 z-30">
      <a
        href={COMPANY_DETAILS.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative w-11 h-11 rounded-[var(--radius-control)] bg-navy hover:bg-teal-dark active:scale-[0.98] text-white border border-teal/40 shadow-[var(--shadow-floating)] transition-[background-color,transform,border-color] duration-200 hover:-translate-y-0.5 flex items-center justify-center cursor-pointer"
        aria-label="Konsultasi via WhatsApp Gizen Labs"
        title="Konsultasi via WhatsApp Gizen Labs"
      >
        <MessageSquare className="w-4 h-4 text-teal" aria-hidden="true" />
        <span
          aria-hidden="true"
          className="pointer-events-none hidden lg:flex items-center px-2.5 py-1.5 rounded-[var(--radius-control)] bg-navy-secondary text-white text-xs font-semibold whitespace-nowrap border border-teal/30 shadow-lg absolute right-full mr-2 opacity-0 translate-x-1 transition-[opacity,transform] duration-150 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0"
        >
          WhatsApp
        </span>
      </a>
    </div>
  );
};
