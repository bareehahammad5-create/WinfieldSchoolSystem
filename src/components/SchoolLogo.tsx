import { useState } from 'react';
import { SCHOOL_INFO } from '../data/schoolData';

interface SchoolLogoProps {
  className?: string;
}

export function SchoolLogo({ className = 'h-11 w-11' }: SchoolLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`${className} flex items-center justify-center rounded-md bg-[#082B63] text-[#D8AD38] font-serif font-bold text-lg shrink-0`}
        aria-label="Winfield School System crest"
      >
        W
      </div>
    );
  }

  return (
    <img
      src={SCHOOL_INFO.logoSrc}
      alt="Winfield School System Official Crest"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} object-contain shrink-0 select-none`}
    />
  );
}
