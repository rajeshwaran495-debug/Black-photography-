import { useState } from 'react';
import { Camera } from 'lucide-react';

interface SiteImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  eager?: boolean;
  fallbackTitle?: string;
}

export function SiteImage({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  eager = false,
  fallbackTitle,
}: SiteImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#141413] via-[#0b0b0a] to-[#1a1712] text-[#b3aea4] p-6 text-center ${className}`}
      >
        <Camera className="w-6 h-6 text-[#c9a86a]/80 mb-2" aria-hidden="true" />
        <span className="text-xs tracking-wide">{fallbackTitle || 'Placeholder Photo'}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      style={{ objectPosition }}
      className={`object-cover ${className}`}
    />
  );
}
