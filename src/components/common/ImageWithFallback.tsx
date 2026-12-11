import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ImageWithFallbackProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string;
  aspectClassName?: string;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
  aspectClassName = '',
  ...rest
}) => {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#F3F2EF] text-[#787772] ${aspectClassName} ${className}`}
        role="img"
        aria-label={alt || fallbackLabel || 'Product visual'}
      >
        <ImageOff className="h-6 w-6 opacity-50" aria-hidden="true" />
        {fallbackLabel && (
          <span className="mt-2 px-4 text-center text-xs font-medium tracking-wide uppercase">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#F3F2EF] ${aspectClassName}`}>
      {!loaded && (
        <div
          className="absolute inset-0 animate-pulse bg-[#EAE8E3]"
          aria-hidden="true"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={rest.loading ?? 'lazy'}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`h-full w-full transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
        {...rest}
      />
    </div>
  );
};
