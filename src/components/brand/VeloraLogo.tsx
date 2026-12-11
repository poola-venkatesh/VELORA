import React from 'react';

interface VeloraLogoProps {
  variant?: 'horizontal' | 'icon' | 'stacked';
  theme?: 'dark' | 'light';
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const VeloraLogo: React.FC<VeloraLogoProps> = ({
  variant = 'horizontal',
  theme = 'dark',
  showTagline = false,
  size = 'md',
  className = '',
}) => {
  const primaryFill = theme === 'dark' ? '#171717' : '#FAFAF8';
  const accentFill = '#7254D8';
  const textClass = theme === 'dark' ? 'text-[#171717]' : 'text-[#FAFAF8]';
  const taglineClass = theme === 'dark' ? 'text-[#52524E]' : 'text-[#A3A29C]';

  const markSizes = {
    sm: 'h-6 w-6',
    md: 'h-7 w-7',
    lg: 'h-9 w-9',
  };

  const wordmarkSizes = {
    sm: 'text-[15px] tracking-[0.22em]',
    md: 'text-[18px] tracking-[0.24em]',
    lg: 'text-[22px] tracking-[0.26em]',
  };

  const renderMark = (customSize?: string) => (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={customSize ?? markSizes[size]}
      aria-hidden="true"
    >
      {/* Primary descending architectural V-ribbon */}
      <path d="M6.5 9H14.2L27.84 33.2L24 40L6.5 9Z" fill={primaryFill} />
      {/* Precision separated ascending shoulder */}
      <path d="M33.8 9H41.5L29.59 30.1L25.74 23.28L33.8 9Z" fill={primaryFill} />
      {/* Signature violet faceted prism core */}
      <path d="M24 8.6L27.8 15.3L24 22L20.2 15.3L24 8.6Z" fill={accentFill} />
    </svg>
  );

  if (variant === 'icon') {
    return (
      <span className={`inline-flex items-center justify-center ${className}`} aria-label="VELORA">
        {renderMark()}
      </span>
    );
  }

  if (variant === 'stacked') {
    return (
      <span className={`inline-flex flex-col items-center gap-2 select-none ${className}`}>
        {renderMark('h-10 w-10')}
        <span className="flex flex-col items-center leading-none">
          <span className={`font-sans font-semibold uppercase ${wordmarkSizes[size]} ${textClass}`}>
            VELORA
          </span>
          {showTagline && (
            <span className={`mt-1.5 text-[11px] font-medium tracking-[0.14em] uppercase ${taglineClass}`}>
              Shopping, Refined.
            </span>
          )}
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {renderMark()}
      <span className="flex flex-col leading-none">
        <span className={`font-sans font-semibold uppercase ${wordmarkSizes[size]} ${textClass}`}>
          VELORA
        </span>
        {showTagline && (
          <span className={`mt-1 text-[10px] font-medium tracking-[0.16em] uppercase ${taglineClass}`}>
            Shopping, Refined.
          </span>
        )}
      </span>
    </span>
  );
};
