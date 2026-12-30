import React from 'react';
import type { CellElement, VisualCell, VisualQuestionData } from '../types';

const COLOR_MAP = {
  primary: { stroke: '#4f46e5', fill: '#4f46e5', tint: '#c7d2fe' },
  secondary: { stroke: '#0f172a', fill: '#0f172a', tint: '#cbd5e1' },
  accent: { stroke: '#d97706', fill: '#f59e0b', tint: '#fde68a' },
  neutral: { stroke: '#64748b', fill: '#475569', tint: '#e2e8f0' },
};

function renderShapePath(el: CellElement, cx: number, cy: number, r: number, patternId: string) {
  const palette = COLOR_MAP[el.color ?? 'primary'];
  let fill = 'none';
  if (el.fill === 'solid') fill = palette.fill;
  else if (el.fill === 'tinted') fill = palette.tint;
  else if (el.fill === 'striped') fill = `url(#${patternId})`;

  const stroke = palette.stroke;
  const strokeWidth = el.size === 'sm' ? 2 : 2.5;
  const transform = `rotate(${el.rotation} ${cx} ${cy})`;

  switch (el.shape) {
    case 'circle':
      return (
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
          transform={transform}
        />
      );
    case 'square':
      return (
        <rect
          x={cx - r * 0.85}
          y={cy - r * 0.85}
          width={r * 1.7}
          height={r * 1.7}
          rx={2}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
          transform={transform}
        />
      );
    case 'diamond': {
      const pts = `${cx},${cy - r} ${cx + r * 0.85},${cy} ${cx},${cy + r} ${cx - r * 0.85},${cy}`;
      return (
        <polygon
          points={pts}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
          transform={transform}
        />
      );
    }
    case 'triangle': {
      const pts = `${cx},${cy - r} ${cx + r * 0.92},${cy + r * 0.78} ${cx - r * 0.92},${cy + r * 0.78}`;
      return (
        <polygon
          points={pts}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
          transform={transform}
        />
      );
    }
    case 'pentagon': {
      const pts = Array.from({ length: 5 }, (_, i) => {
        const angle = ((i * 72 - 90) * Math.PI) / 180;
        return `${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`;
      }).join(' ');
      return (
        <polygon
          points={pts}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
          transform={transform}
        />
      );
    }
    case 'hexagon': {
      const pts = Array.from({ length: 6 }, (_, i) => {
        const angle = ((i * 60 - 90) * Math.PI) / 180;
        return `${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`;
      }).join(' ');
      return (
        <polygon
          points={pts}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
          transform={transform}
        />
      );
    }
    case 'star': {
      const pts = Array.from({ length: 10 }, (_, i) => {
        const rad = i % 2 === 0 ? r : r * 0.46;
        const angle = ((i * 36 - 90) * Math.PI) / 180;
        return `${(cx + rad * Math.cos(angle)).toFixed(1)},${(cy + rad * Math.sin(angle)).toFixed(1)}`;
      }).join(' ');
      return (
        <polygon
          points={pts}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
          transform={transform}
        />
      );
    }
    case 'cross': {
      const t = r * 0.34;
      const d = [
        `M ${cx - t} ${cy - r}`,
        `H ${cx + t} V ${cy - t} H ${cx + r}`,
        `V ${cy + t} H ${cx + t} V ${cy + r}`,
        `H ${cx - t} V ${cy + t} H ${cx - r}`,
        `V ${cy - t} H ${cx - t} Z`,
      ].join(' ');
      return (
        <path
          d={d}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
          transform={transform}
        />
      );
    }
    case 'arrow': {
      // Up-pointing arrow at rotation=0
      const d = [
        `M ${cx} ${cy - r}`,
        `L ${cx + r * 0.85} ${cy - r * 0.05}`,
        `H ${cx + r * 0.32}`,
        `V ${cy + r * 0.92}`,
        `H ${cx - r * 0.32}`,
        `V ${cy - r * 0.05}`,
        `H ${cx - r * 0.85} Z`,
      ].join(' ');
      return (
        <path
          d={d}
          fill={fill}
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
          transform={transform}
        />
      );
    }
  }
}

export const CellSvg: React.FC<{ cell: VisualCell; size?: number; uid: string }> = ({
  cell,
  size = 96,
  uid,
}) => {
  const patternId = `stripe_${uid}`;
  const cornerCoords = [
    [16, 16],
    [84, 16],
    [84, 84],
    [16, 84],
  ];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className="block select-none"
      aria-hidden="true"
    >
      <defs>
        <pattern
          id={patternId}
          width="6"
          height="6"
          patternTransform="rotate(45 0 0)"
          patternUnits="userSpaceOnUse"
        >
          <line x1="0" y1="0" x2="0" y2="6" stroke="#4f46e5" strokeWidth="2.4" />
        </pattern>
      </defs>

      {cell.showSubGrid && (
        <g stroke="#cbd5e1" strokeWidth="1.2" className="dark:stroke-slate-700">
          <rect x="8" y="8" width="84" height="84" fill="none" rx="4" />
          <line x1="36" y1="8" x2="36" y2="92" />
          <line x1="64" y1="8" x2="64" y2="92" />
          <line x1="8" y1="36" x2="92" y2="36" />
          <line x1="8" y1="64" x2="92" y2="64" />
        </g>
      )}

      {/* Optional 3x3 XOR / Superposition Boolean Grid (Raven's & SHL Hard Matrix) */}
      {cell.xorGrid && cell.xorGrid.length === 9 && (
        <g>
          {cell.xorGrid.map((filled, idx) => {
            const row = Math.floor(idx / 3);
            const col = idx % 3;
            const x = 13 + col * 26;
            const y = 13 + row * 26;
            return (
              <rect
                key={idx}
                x={x}
                y={y}
                width={22}
                height={22}
                rx={4}
                fill={filled ? '#13051E' : '#F4F0F7'}
                stroke="#13051E"
                strokeWidth="2"
              />
            );
          })}
        </g>
      )}

      {cell.elements.map((el, idx) => {
        let cx = 50;
        let cy = 50;
        let r = el.size === 'sm' ? 10 : el.size === 'md' ? 21 : 27;

        if (typeof el.position === 'number') {
          const row = Math.floor(el.position / 3);
          const col = el.position % 3;
          cx = 22 + col * 28;
          cy = 22 + row * 28;
          r = 9.5;
        }
        return <g key={idx}>{renderShapePath(el, cx, cy, r, patternId)}</g>;
      })}

      {/* Dual clock / dial hands */}
      {cell.handAngle !== undefined && (
        <g transform={`rotate(${cell.handAngle} 50 50)`}>
          <line
            x1="50"
            y1="50"
            x2="50"
            y2="18"
            stroke="#4f46e5"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <polygon points="50,13 45,22 55,22" fill="#4f46e5" />
        </g>
      )}
      {cell.secondHandAngle !== undefined && (
        <g transform={`rotate(${cell.secondHandAngle} 50 50)`}>
          <line
            x1="50"
            y1="50"
            x2="50"
            y2="29"
            stroke="#f59e0b"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx="50" cy="27" r="3.5" fill="#f59e0b" />
        </g>
      )}
      {(cell.handAngle !== undefined || cell.secondHandAngle !== undefined) && (
        <circle cx="50" cy="50" r="4" fill="#0f172a" className="dark:fill-slate-100" />
      )}

      {/* Corner dot marker */}
      {cell.cornerDot !== undefined && (
        <circle
          cx={cornerCoords[cell.cornerDot][0]}
          cy={cornerCoords[cell.cornerDot][1]}
          r="5.5"
          fill="#0f172a"
          className="dark:fill-amber-400"
        />
      )}

      {/* Small bottom dots count */}
      {cell.dots !== undefined && cell.dots > 0 && (
        <g>
          {Array.from({ length: cell.dots }, (_, i) => {
            const totalW = (cell.dots! - 1) * 12;
            const x = 50 - totalW / 2 + i * 12;
            return (
              <circle
                key={i}
                cx={x}
                cy={88}
                r="3.5"
                fill="#0f172a"
                className="dark:fill-slate-200"
              />
            );
          })}
        </g>
      )}
    </svg>
  );
};

interface MatrixVisualProps {
  visual: VisualQuestionData;
  questionId: string;
}

export const MatrixVisual: React.FC<MatrixVisualProps> = ({ visual, questionId }) => {
  if (visual.kind === 'oddOneOut') {
    return (
      <div className="rounded-xl bg-slate-100/70 dark:bg-slate-800/40 p-4 border border-slate-200 dark:border-slate-700 text-center text-sm text-slate-600 dark:text-slate-300">
        Quan sát kỹ 4 phương án A, B, C, D bên dưới để chọn ra 1 hình duy nhất phá vỡ quy luật chung.
      </div>
    );
  }

  if (visual.kind === 'matrix3x3') {
    return (
      <div className="flex justify-center py-2">
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3 p-3.5 sm:p-4 rounded-2xl bg-[#F4F0F7] dark:bg-[#13051E] border-2 border-[#13051E] shadow-[3px_3px_0px_#13051E]">
          {visual.cells.map((cell, i) => (
            <div
              key={i}
              className="w-22 h-22 sm:w-26 sm:h-26 rounded-xl bg-white dark:bg-[#1D0A2E] border-2 border-[#13051E] flex items-center justify-center"
            >
              <CellSvg cell={cell} size={86} uid={`${questionId}_m_${i}`} />
            </div>
          ))}
          <div className="w-22 h-22 sm:w-26 sm:h-26 rounded-xl bg-[#F5FB3D] border-2 border-dashed border-[#13051E] flex items-center justify-center">
            <span className="text-3xl font-extrabold text-[#13051E] font-mono">
              ?
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Sequence
  return (
    <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 py-3 px-3 rounded-2xl bg-[#F4F0F7] dark:bg-[#13051E] border-2 border-[#13051E] shadow-[3px_3px_0px_#13051E]">
      {visual.cells.map((cell, i) => (
        <React.Fragment key={i}>
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-white dark:bg-[#1D0A2E] border-2 border-[#13051E] flex items-center justify-center">
            <span className="absolute top-1 left-1.5 text-[10px] font-mono font-bold text-[#55505C]">
              {i + 1}
            </span>
            <CellSvg cell={cell} size={80} uid={`${questionId}_s_${i}`} />
          </div>
          <span className="text-[#13051E] dark:text-[#F5FB3D] font-black text-sm">→</span>
        </React.Fragment>
      ))}
      <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-[#F5FB3D] border-2 border-dashed border-[#13051E] flex items-center justify-center">
        <span className="text-2xl font-extrabold text-[#13051E] font-mono">
          ?
        </span>
      </div>
    </div>
  );
};
