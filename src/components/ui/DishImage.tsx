import React, { useState } from 'react';

interface DishImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

export const DishImage: React.FC<DishImageProps> = ({
  src,
  alt,
  className = '',
  fallbackIcon,
  loading = 'lazy',
  fetchPriority,
}) => {
  const [hasError, setHasError] = useState(false);

  const resolvedIcon =
    fallbackIcon ||
    (alt.toLowerCase().includes('water')
      ? 'water_drop'
      : alt.toLowerCase().includes('charger')
      ? 'bolt'
      : alt.toLowerCase().includes('panadol')
      ? 'medication'
      : 'restaurant');

  if (hasError || !src) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br from-brand-peach via-brand-apricot to-brand-border-accent/40 flex flex-col items-center justify-center gap-1.5 p-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="w-12 h-12 rounded-full bg-light-surface/90 border border-brand-border-accent/60 inline-flex items-center justify-center shadow-sm">
          <span
            className="material-symbols-rounded text-[26px] text-light-on-primary-container"
            aria-hidden="true"
          >
            {resolvedIcon}
          </span>
        </span>
        <span className="font-label text-label-md text-light-on-primary-container line-clamp-2 max-w-[90%]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      className={className}
    />
  );
};
