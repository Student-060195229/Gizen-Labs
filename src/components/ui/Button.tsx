import React from 'react';
import { Link } from 'react-router-dom';

export type ButtonVariant =
  | 'primary'
  | 'teal'
  | 'secondary'
  | 'outlineDark'
  | 'ghost'
  | 'link';

export type ButtonSize = 'sm' | 'md' | 'lg';

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-navy hover:bg-navy-secondary text-white border border-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-dark',
  teal:
    'bg-teal hover:bg-teal-hover text-navy border border-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal',
  secondary:
    'bg-surface-white hover:bg-bg-secondary text-ink border border-border-base hover:border-teal-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-dark',
  outlineDark:
    'bg-transparent hover:bg-white/10 text-white border border-white/25 hover:border-white/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal',
  ghost:
    'bg-transparent hover:bg-bg-secondary text-ink border border-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-dark',
  link:
    'bg-transparent text-navy hover:text-teal-dark underline-offset-4 hover:underline border border-transparent px-0 min-h-0 py-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-dark',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-[40px] px-4 py-2 text-xs',
  md: 'min-h-[44px] px-5 py-2.5 text-sm',
  lg: 'min-h-[48px] px-7 py-3 text-sm',
};

const BASE_CLASSES =
  'group inline-flex items-center justify-center gap-2 rounded-[var(--radius-control)] font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed disabled:pointer-events-none';

interface SharedProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = SharedProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: undefined;
    href?: undefined;
  };

type ButtonAsLink = SharedProps & {
  to: string;
  href?: undefined;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  'aria-label'?: string;
};

type ButtonAsAnchor = SharedProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    to?: undefined;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

export const Button: React.FC<ButtonProps> = (props) => {
  const {
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    className = '',
    children,
  } = props;

  const sizeClass = variant === 'link' ? 'text-sm' : SIZE_CLASSES[size];

  const classes = [
    BASE_CLASSES,
    VARIANT_CLASSES[variant],
    sizeClass,
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if ('to' in props && props.to !== undefined) {
    const { to, onClick, 'aria-label': ariaLabel } = props;
    return (
      <Link to={to} onClick={onClick} aria-label={ariaLabel} className={classes}>
        {children}
      </Link>
    );
  }

  if ('href' in props && props.href !== undefined) {
    const {
      variant: _v,
      size: _s,
      fullWidth: _f,
      className: _c,
      children: _ch,
      to: _t,
      ...anchorProps
    } = props;
    return (
      <a {...anchorProps} className={classes}>
        {children}
      </a>
    );
  }

  const {
    variant: _v,
    size: _s,
    fullWidth: _f,
    className: _c,
    children: _ch,
    to: _t,
    href: _h,
    type = 'button',
    ...buttonProps
  } = props;

  return (
    <button type={type} {...buttonProps} className={classes}>
      {children}
    </button>
  );
};
