import React from 'react';
import { Link } from 'react-router-dom';
import { GIZEN_LOGO_DIRECT_URL, GIZEN_LOGO_DRIVE_URL } from '../assets/logoData';

interface LogoProps {
  className?: string;
  alt?: string;
  link?: string;
  withBackground?: boolean;
  bgClassName?: string;
  useDirectDriveSource?: boolean;
}

export const DRIVE_LOGO_LINK = GIZEN_LOGO_DRIVE_URL;
export const DIRECT_LOGO_IMAGE_URL = GIZEN_LOGO_DIRECT_URL;

export const Logo: React.FC<LogoProps> = ({ 
  className = "w-full h-full object-contain", 
  alt = "Gizen Labs Logo",
  link,
  withBackground = false,
  bgClassName = "bg-surface-white p-1 rounded-[var(--radius-card)] shadow-xs border border-border-base",
  useDirectDriveSource = true,
}) => {
  const imageElement = (
    <img
      src={GIZEN_LOGO_DIRECT_URL}
      alt={alt}
      width={128}
      height={128}
      loading="eager"
      decoding="async"
      referrerPolicy="no-referrer"
      className={className}
      onError={(e) => {
        // Fallback to local image if remote direct link fails
        (e.target as HTMLImageElement).src = '/logo.png';
      }}
    />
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


