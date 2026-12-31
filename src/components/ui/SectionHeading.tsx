import React from 'react';

interface SectionHeadingProps {
  kicker?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  as?: 'h1' | 'h2' | 'h3';
  action?: React.ReactNode;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  kicker,
  title,
  description,
  align = 'left',
  tone = 'light',
  as = 'h2',
  action,
  className = '',
}) => {
  const isCentered = align === 'center';
  const isDark = tone === 'dark';

  const HeadingTag = as;
  const headingSize =
    as === 'h1'
      ? 'text-[2.15rem] sm:text-5xl lg:text-[3.5rem] leading-[1.08] font-extrabold'
      : as === 'h2'
        ? 'text-[1.75rem] sm:text-[2rem] lg:text-[2.5rem] leading-[1.14] font-bold'
        : 'text-xl sm:text-2xl leading-snug font-bold';

  const titleColor = isDark ? 'text-white' : 'text-ink';
  const descColor = isDark ? 'text-ink-on-dark' : 'text-ink-muted';
  const kickerColor = isDark ? 'text-teal' : 'text-teal-dark';

  const content = (
    <div className={isCentered ? 'max-w-2xl mx-auto text-center' : 'max-w-2xl'}>
      {kicker && (
        <p className={`text-xs font-semibold tracking-wide mb-2.5 ${kickerColor}`}>
          {kicker}
        </p>
      )}
      <HeadingTag
        className={`font-heading tracking-[-0.025em] text-balance ${headingSize} ${titleColor}`}
      >
        {title}
      </HeadingTag>
      {description && (
        <p
          className={`mt-3.5 text-sm sm:text-[15px] leading-relaxed ${
            isCentered ? 'mx-auto max-w-[58ch]' : 'max-w-[60ch]'
          } ${descColor}`}
        >
          {description}
        </p>
      )}
    </div>
  );

  if (action && !isCentered) {
    return (
      <div
        className={`flex flex-col md:flex-row md:items-end justify-between gap-5 ${className}`}
      >
        {content}
        <div className="shrink-0">{action}</div>
      </div>
    );
  }

  return (
    <div className={className}>
      {content}
      {action && isCentered && <div className="mt-6 flex justify-center">{action}</div>}
    </div>
  );
};
