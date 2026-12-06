import React, { useState } from 'react';
import { ALABIQ_ICON_URL, ALABIQ_LOGO_URL } from '../../data/mockData';

interface AlabiqLogoProps {
  className?: string;
  onClick?: () => void;
  variant?: 'full' | 'icon';
}

export const AlabiqLogo: React.FC<AlabiqLogoProps> = ({
  className = '',
  onClick,
  variant = 'full',
}) => {
  const [imgError, setImgError] = useState(false);
  const src = variant === 'icon' ? ALABIQ_ICON_URL : ALABIQ_LOGO_URL;

  const content = (
    <span
      className={`bg-light-surface border border-light-outline-variant rounded-full ${
        variant === 'icon' ? 'p-0' : 'px-gutter-md py-gutter-xs'
      } inline-flex items-center justify-center shadow-sm ${className}`}
    >
      {!imgError ? (
        <img
          src={src}
          alt="Alabiq Delivery"
          onError={() => setImgError(true)}
          width={variant === 'icon' ? 512 : 726}
          height={variant === 'icon' ? 512 : 511}
          decoding="async"
          className={
            variant === 'icon'
                ? 'h-12 w-12 object-contain'
              : 'h-9 w-auto max-w-[150px] object-contain'
          }
        />
      ) : (
        <span className="font-display text-title-md text-light-on-surface tracking-tight whitespace-nowrap px-2 py-1">
          Alabiq
        </span>
      )}
    </span>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-brand-orange-deep rounded-full"
      >
        {content}
      </button>
    );
  }

  return content;
};
