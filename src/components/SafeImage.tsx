import { useState } from 'react';
import { GraduationCap } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackTitle = 'Winfield School System',
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#082B63] via-[#123F85] to-[#082B63] text-white/90 px-6 text-center"
        role="img"
        aria-label={alt}
      >
        <GraduationCap className="h-9 w-9 text-[#D8AD38]" strokeWidth={1.5} aria-hidden="true" />
        <p className="font-serif text-base font-medium text-white">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
