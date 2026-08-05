import React from 'react';
import { Link } from 'react-router-dom';

interface LogoProps {
  className?: string;
  alt?: string;
  link?: string;
  withBackground?: boolean;
  bgClassName?: string;
}

export const Logo: React.FC<LogoProps> = ({ 
  className = "w-full h-full object-contain", 
  alt = "Gizen Labs Logo",
  link,
  withBackground = false,
  bgClassName = "bg-white p-1 rounded-xl shadow-xs border border-[#D8E6E8]"
}) => {
  const imageElement = (
    <picture>
      <source type="image/webp" srcSet="/logo.webp" />
      <img
        src="/logo.png"
        alt={alt}
        width={128}
        height={128}
        loading="eager"
        decoding="async"
        className={className}
      />
    </picture>
  );

  const content = withBackground ? (
    <div className={`inline-flex items-center justify-center shrink-0 overflow-hidden ${bgClassName}`}>
      {imageElement}
    </div>
  ) : imageElement;

  if (link) {
    if (link.startsWith('http')) {
      return (
        <a href={link} target="_blank" rel="noopener noreferrer" className="inline-block">
          {content}
        </a>
      );
    }
    return (
      <Link to={link} className="inline-block">
        {content}
      </Link>
    );
  }

  return content;
};

