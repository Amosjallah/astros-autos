import { useState } from 'react';
import { Car } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#15161A] via-[#22242B] to-[#0B0B0D] text-white/80 p-6 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-3 border border-white/10">
          <Car className="w-6 h-6 text-[#DC141C]" />
        </div>
        <span className="text-xs font-medium tracking-wide text-white/75 line-clamp-2 max-w-[200px]">
          {fallbackLabel || alt}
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
      className={className}
    />
  );
}
