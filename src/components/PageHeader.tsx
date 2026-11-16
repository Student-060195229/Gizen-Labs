import React from 'react';

interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
  align?: 'left' | 'center';
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  kicker,
  title,
  description,
  align = 'left',
}) => {
  const isCentered = align === 'center';

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-16">
      <div
        className={`bg-[#0B1E28] text-white rounded-2xl p-8 sm:p-12 lg:p-14 relative overflow-hidden border border-[#1FA6A6]/20 ${
          isCentered ? 'text-center' : 'text-left'
        }`}
      >
        <div className="absolute inset-0 bg-architectural-grid-dark opacity-45 pointer-events-none" />
        <div className={`relative z-10 ${isCentered ? 'max-w-3xl mx-auto' : 'max-w-3xl'}`}>
          <p className="text-xs font-semibold tracking-wide text-[#79B8B2] mb-3">
            {kicker}
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.12] text-balance mb-4">
            {title}
          </h1>
          <p className="text-sm sm:text-base text-[#D8E6E8] leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
};
