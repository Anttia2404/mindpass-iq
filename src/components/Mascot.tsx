import React from 'react';

/**
 * Compact brand emblem: Stormlikes-inspired puffy cloud wearing bold angular sunglasses
 */
export const MascotMini: React.FC<{ className?: string }> = ({ className = 'w-9 h-9' }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
    {/* Puffy cloud body */}
    <path
      d="M17 48H47C53.6 48 58 43.2 58 37.2C58 32 54.4 27.6 49.4 26.6C48.2 18.6 41.3 12.5 32.8 12.5C25.2 12.5 18.8 17.5 16.8 24.4C10.5 25 6 29.8 6 36C6 42.7 10.9 48 17 48Z"
      fill="#FFFFFF"
      stroke="#13051E"
      strokeWidth="3.8"
      strokeLinejoin="round"
    />
    {/* Angular cool sunglasses */}
    <path
      d="M17 29L30 30.5L28 38.5C27.5 40.3 25.8 41.4 24 41.1L18.5 40.2C16.7 39.9 15.5 38.2 15.8 36.4L17 29Z"
      fill="#13051E"
    />
    <path
      d="M47 29L34 30.5L36 38.5C36.5 40.3 38.2 41.4 40 41.1L45.5 40.2C47.3 39.9 48.5 38.2 48.2 36.4L47 29Z"
      fill="#13051E"
    />
    <path d="M29 31.5H35" stroke="#13051E" strokeWidth="3.2" strokeLinecap="round" />
    {/* Lens shine */}
    <path d="M19.5 32L22.5 37.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M38.5 32L41.5 37.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
    {/* Cheeky smirk */}
    <path
      d="M28.5 43.2C31 45 34.5 44.6 36.5 42.5"
      stroke="#13051E"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * Peeking sunglasses cloud mascot inside the iconic #E741F6 magenta widget banner
 * (directly echoing the Stormlikes free-likes card footer)
 */
export const MascotWidgetBanner: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div
    className={`relative overflow-hidden rounded-2xl border-2 border-[#13051E] bg-[#E741F6] h-36 sm:h-40 select-none ${className}`}
  >
    <svg
      viewBox="0 0 360 162"
      className="w-full h-full block"
      fill="none"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
    >
      {/* 4-point comic sparkles */}
      <path
        d="M112 22L116 34L128 38L116 42L112 54L108 42L96 38L108 34Z"
        fill="#13051E"
      />
      <path
        d="M324 14L327 25L338 28L327 31L324 42L321 31L310 28L321 25Z"
        stroke="#13051E"
        strokeWidth="2.5"
        fill="#F5FB3D"
      />
      <path
        d="M290 48L292 54L298 56L292 58L290 64L288 58L282 56L288 54Z"
        fill="#FFFFFF"
        stroke="#13051E"
        strokeWidth="2"
      />

      {/* Comic lightning + heart stickers bottom-left */}
      <path
        d="M42 128C42 128 29 119 29 111.5C29 107.5 32 104.5 35.8 104.5C38.4 104.5 40.7 106 42 108.2C43.3 106 45.6 104.5 48.2 104.5C52 104.5 55 107.5 55 111.5C55 119 42 128 42 128Z"
        fill="#F5FB3D"
        stroke="#13051E"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M18 96L30 96L24 108L34 108L18 124L22 111L13 111L18 96Z"
        fill="#13051E"
      />

      {/* Comic speech bubble "+100 IQ" */}
      <g transform="translate(20 20) rotate(-6)">
        <rect
          x="0"
          y="0"
          width="74"
          height="32"
          rx="16"
          fill="#FFFFFF"
          stroke="#13051E"
          strokeWidth="3"
        />
        <text
          x="37"
          y="21"
          textAnchor="middle"
          fill="#13051E"
          fontFamily="Barlow Condensed, sans-serif"
          fontWeight="900"
          fontSize="17"
        >
          +100 IQ
        </text>
      </g>

      {/* Rubber-hose left arm doing cheeky peace / point up */}
      <path
        d="M158 118C130 112 102 92 84 62C80 55 86 48 93 52C102 58 108 69 116 77C126 87 146 95 166 98"
        fill="#FFFFFF"
        stroke="#13051E"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Peace fingers */}
      <path
        d="M84 57L76 37C74.5 33 79.5 30 82 34L91 51"
        fill="#FFFFFF"
        stroke="#13051E"
        strokeWidth="3.8"
        strokeLinecap="round"
      />
      <path
        d="M92 52L94 34C94.5 29.5 100.5 30 100.5 34.5L99 54"
        fill="#FFFFFF"
        stroke="#13051E"
        strokeWidth="3.8"
        strokeLinecap="round"
      />

      {/* Big puffy cloud mascot body peeking from bottom-right */}
      <path
        d="M148 160C140 132 146 98 168 78C184 62 204 50 228 54C244 40 272 40 288 56C312 58 332 76 336 102C344 122 338 144 332 160Z"
        fill="#FFFFFF"
        stroke="#13051E"
        strokeWidth="4.2"
        strokeLinejoin="round"
      />

      {/* Bold angular sunglasses tilted playfully */}
      <g transform="translate(212 96) rotate(16)">
        <path
          d="M-38 -14L-3 -10L-8 14C-9.5 20 -15 23.5 -21 22.5L-34 20.5C-40 19.5 -44 14 -43 8L-38 -14Z"
          fill="#13051E"
        />
        <path
          d="M38 -14L3 -10L8 14C9.5 20 15 23.5 21 22.5L34 20.5C40 19.5 44 14 43 8L38 -14Z"
          fill="#13051E"
        />
        <path d="M-5 -7H5" stroke="#13051E" strokeWidth="4.5" strokeLinecap="round" />
        {/* Sharp lens highlight streaks */}
        <path d="M-29 -7L-22 13" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M16 -7L23 13" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
        {/* Cheeky grin */}
        <path
          d="M-8 28C-1 34 10 33 16 26"
          stroke="#13051E"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </g>

      {/* Cheeky right hand tapping chin */}
      <path
        d="M172 132C160 124 146 116 144 106C142 99 150 94 157 98L180 112"
        fill="#FFFFFF"
        stroke="#13051E"
        strokeWidth="3.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

/**
 * Standing / chilling mascot badge with comic sticker bubble for banners & hubs
 */
export const MascotSticker: React.FC<{ bubble?: string; bg?: string; className?: string }> = ({
  bubble = 'PASS!',
  bg = '#F5FB3D',
  className = 'w-28 h-28',
}) => (
  <div
    className={`relative rounded-2xl border-2 border-[#13051E] shadow-[3px_3px_0px_#13051E] flex items-center justify-center overflow-visible select-none ${className}`}
    style={{ backgroundColor: bg }}
  >
    <span className="absolute -top-3 -right-3 px-2.5 py-0.5 rounded-full bg-[#13051E] text-white font-display font-extrabold text-xs tracking-wide border-2 border-[#13051E] rotate-6">
      {bubble}
    </span>
    <MascotMini className="w-20 h-20" />
  </div>
);
