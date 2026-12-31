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
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 sm:mb-8 lg:mb-10">
      <div
        className={`bg-navy text-white rounded-[var(--radius-panel)] px-5 py-7 sm:px-9 sm:py-9 lg:px-12 lg:py-10 border border-navy-secondary relative overflow-hidden ${
          isCentered ? 'text-center' : 'text-left'
        }`}
      >
        <div className={`relative z-10 ${isCentered ? 'max-w-3xl mx-auto' : 'max-w-3xl'}`}>
          <p className="text-xs font-semibold tracking-wide text-teal mb-2">
            {kicker}
          </p>
          <h1 className="font-heading text-2xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-white tracking-[-0.025em] leading-[1.14] text-balance mb-3">
            {title}
          </h1>
          <p className="text-sm sm:text-base text-ink-on-dark leading-relaxed max-w-[62ch]">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
};
