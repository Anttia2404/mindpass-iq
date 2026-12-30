import React from 'react';

interface MindPassLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: 'w-7 h-7',
  md: 'w-9 h-9',
  lg: 'w-11 h-11',
};

/**
 * Bespoke MindPass IQ Neo-Brutalist Brand Mark:
 * Purple rounded tile (#AF4FFD) with hard ink offset shadow (#13051E),
 * geometric "M" neural peak, electric yellow Pass checkmark (#F5FB3D),
 * and lime IQ signal dot (#66F055).
 */
export const MindPassLogo: React.FC<MindPassLogoProps> = ({
  size = 'md',
  showWordmark = false,
  className = '',
}) => (
  <span className={`inline-flex items-center gap-2 ${className}`}>
    <svg
      viewBox="0 0 64 64"
      className={`${SIZE_MAP[size]} shrink-0`}
      fill="none"
      aria-hidden="true"
    >
      <rect x="9" y="9" width="50" height="50" rx="14" fill="#13051E" />
      <rect
        x="5"
        y="5"
        width="50"
        height="50"
        rx="14"
        fill="#AF4FFD"
        stroke="#13051E"
        strokeWidth="3.5"
      />
      <circle cx="44" cy="16" r="4" fill="#66F055" stroke="#13051E" strokeWidth="2.2" />
      <path
        d="M15 43V21L26 33L34 23L42 33"
        stroke="#FFFFFF"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M27 42L34 46L46 28"
        stroke="#F5FB3D"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
    {showWordmark && (
      <span className="inline-flex items-center gap-1.5">
        <span className="font-extrabold text-xl sm:text-2xl tracking-tight lowercase text-[#13051E] dark:text-white">
          mindpass
        </span>
        <span className="px-2 py-0.5 rounded-md bg-[#F5FB3D] text-[#13051E] border-2 border-[#13051E] font-display font-black text-xs uppercase -rotate-2 shadow-[2px_2px_0px_#13051E]">
          IQ
        </span>
      </span>
    )}
  </span>
);
