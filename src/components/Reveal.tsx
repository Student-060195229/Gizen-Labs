import React, { useEffect, useRef, useState } from 'react';

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' &&
  typeof window.matchMedia === 'function' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const matchesCurrentHash = (el: HTMLElement | null): boolean => {
  if (!el || typeof window === 'undefined' || !window.location.hash) {
    return false;
  }
  const targetId = decodeURIComponent(window.location.hash.slice(1));
  if (!targetId) return false;
  const target = document.getElementById(targetId);
  if (!target) return false;
  return target === el || el.contains(target) || target.contains(el);
};

export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState<boolean>(() => {
    if (prefersReducedMotion()) return true;
    if (typeof window !== 'undefined' && !('IntersectionObserver' in window)) {
      return true;
    }
    return false;
  });

  useEffect(() => {
    if (isVisible) return;
    const node = ref.current;
    if (!node) return;

    // Never leave direct anchor targets (or their wrappers/children) stuck at opacity: 0
    if (matchesCurrentHash(node)) {
      setIsVisible(true);
      return;
    }

    const handleHashChange = () => {
      if (matchesCurrentHash(node)) {
        setIsVisible(true);
      }
    };
    window.addEventListener('hashchange', handleHashChange);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [isVisible]);

  const style = delay
    ? ({ '--reveal-delay': `${delay}ms` } as React.CSSProperties)
    : undefined;

  return (
    <div
      ref={ref}
      style={style}
      className={`reveal ${isVisible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
};
