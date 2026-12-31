import React from 'react';
import { AlertCircle } from 'lucide-react';

interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  optionalLabel?: string;
  hint?: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}

export const getFieldInputClassName = (hasError?: boolean): string =>
  `w-full min-h-[44px] px-3.5 py-2.5 rounded-[var(--radius-control)] text-sm text-ink bg-bg-main border transition-colors focus:outline-none focus:bg-surface-white disabled:opacity-60 disabled:cursor-not-allowed ${
    hasError
      ? 'border-red-600 focus:border-red-600 ring-1 ring-red-600/20'
      : 'border-border-base focus:border-teal-dark'
  }`;

export const FormField: React.FC<FormFieldProps> = ({
  id,
  label,
  required = false,
  optionalLabel,
  hint,
  error,
  className = '',
  children,
}) => {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className={`space-y-1.5 scroll-mt-28 ${className}`}>
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={id} className="block text-sm font-semibold text-ink">
          {label}{' '}
          {required && (
            <span className="text-teal-dark" aria-hidden="true">
              *
            </span>
          )}
        </label>
        {optionalLabel && (
          <span className="text-xs text-ink-muted shrink-0">{optionalLabel}</span>
        )}
      </div>

      {children}

      {hint && !error && (
        <p id={hintId} className="text-xs text-[#52646B] leading-relaxed">
          {hint}
        </p>
      )}

      {error && (
        <p
          id={errorId}
          role="alert"
          className="text-xs font-medium text-red-700 flex items-start gap-1.5 pt-0.5"
        >
          <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
};
