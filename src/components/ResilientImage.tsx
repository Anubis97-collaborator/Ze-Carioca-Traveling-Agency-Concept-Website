import { useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  fallbackTitle?: string;
  objectFit?: 'cover' | 'contain';
}

export function ResilientImage({
  src,
  fallbackSrc,
  alt,
  className = '',
  aspectClassName = 'aspect-[4/3]',
  fallbackTitle,
  objectFit = 'cover',
}: ResilientImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setCurrentSrc(src);
    setHasError(false);
  }, [src]);

  const handleImageError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
      return;
    }
    setHasError(true);
  };

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-[#E9EEEA] text-[#354A40] p-6 text-center ${aspectClassName} ${className}`}
      >
        <ImageOff className="w-7 h-7 text-[#0E6F4E]" aria-hidden="true" />
        <p className="font-display text-base font-medium text-[#13221C]">
          {fallbackTitle || alt}
        </p>
      </div>
    );
  }

  const fitClass = objectFit === 'contain' ? 'object-contain' : 'object-cover';

  return (
    <img
      src={currentSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={handleImageError}
      className={`block w-full ${fitClass} ${className}`}
    />
  );
}
