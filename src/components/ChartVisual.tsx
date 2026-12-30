import React from 'react';
import type { ChartData, TableData } from '../types';

export const DataTableView: React.FC<{ table: TableData }> = ({ table }) => {
  return (
    <div className="rounded-2xl border-2 border-[#13051E] overflow-hidden bg-white dark:bg-[#1D0A2E] shadow-[3px_3px_0px_#13051E]">
      <div className="px-4 py-2.5 bg-[#F5FB3D] text-[#13051E] border-b-2 border-[#13051E] flex items-center justify-between gap-2">
        <span className="text-sm font-extrabold">
          {table.title}
        </span>
        {table.unit && (
          <span className="text-xs font-mono font-bold">
            ({table.unit})
          </span>
        )}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead>
            <tr className="bg-slate-50/60 dark:bg-slate-800/40 text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-700">
              {table.headers.map((h, i) => (
                <th
                  key={i}
                  className={`px-4 py-2.5 font-semibold whitespace-nowrap ${
                    i > 0 ? 'text-right' : 'text-left'
                  }`}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {table.rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
              >
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className={`px-4 py-2.5 whitespace-nowrap ${
                      cIdx === 0
                        ? 'font-medium text-slate-800 dark:text-slate-100'
                        : 'text-right font-mono text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.footnote && (
        <div className="px-4 py-2 bg-[#F4F0F7] dark:bg-[#2B1242] border-t border-[#13051E]/20 text-[11px] font-mono font-bold text-[#55505C] dark:text-slate-300">
          * {table.footnote}
        </div>
      )}
    </div>
  );
};

export const DataChartView: React.FC<{ chart: ChartData }> = ({ chart }) => {
  const width = 560;
  const height = 250;
  const padL = 48;
  const padR = 24;
  const padT = 26;
  const padB = 38;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;

  const allVals = chart.series.flatMap((s) => s.values);
  const rawMax = Math.max(...allVals, 1);
  const maxVal = Math.ceil((rawMax * 1.15) / 10) * 10;
  const gridTicks = 4;

  const yPos = (val: number) => padT + plotH - (val / maxVal) * plotH;

  return (
    <div className="rounded-2xl border-2 border-[#13051E] bg-white dark:bg-[#1D0A2E] p-4 shadow-[3px_3px_0px_#13051E]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-100">
            {chart.title}
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400">({chart.unit})</p>
        </div>
        <div className="flex items-center gap-4 text-xs">
          {chart.series.map((s, idx) => (
            <div key={idx} className="flex items-center gap-1.5">
              <span
                className="w-3 h-3 rounded-xs inline-block"
                style={{ backgroundColor: s.color }}
              />
              <span className="text-slate-600 dark:text-slate-300 font-medium">{s.name}</span>
            </div>
          ))}
        </div>
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible">
        {/* Horizontal Gridlines */}
        {Array.from({ length: gridTicks + 1 }, (_, i) => {
          const v = Math.round((maxVal / gridTicks) * i);
          const y = yPos(v);
          return (
            <g key={i}>
              <line
                x1={padL}
                y1={y}
                x2={width - padR}
                y2={y}
                stroke="currentColor"
                className="text-slate-200 dark:text-slate-800"
                strokeDasharray={i === 0 ? undefined : '4 4'}
              />
              <text
                x={padL - 8}
                y={y + 4}
                textAnchor="end"
                className="fill-slate-400 text-[11px] font-mono"
              >
                {v}
              </text>
            </g>
          );
        })}

        {/* Bar or Grouped Bar */}
        {(chart.type === 'bar' || chart.type === 'groupedBar') &&
          chart.labels.map((label, lIdx) => {
            const groupW = plotW / chart.labels.length;
            const seriesCount = chart.series.length;
            const barW = Math.min(44, (groupW * 0.62) / seriesCount);
            const totalBarsW = barW * seriesCount + (seriesCount - 1) * 6;
            const startX = padL + lIdx * groupW + (groupW - totalBarsW) / 2;

            return (
              <g key={lIdx}>
                {chart.series.map((s, sIdx) => {
                  const val = s.values[lIdx];
                  const x = startX + sIdx * (barW + 6);
                  const y = yPos(val);
                  const h = padT + plotH - y;
                  return (
                    <g key={sIdx}>
                      <rect x={x} y={y} width={barW} height={h} rx={4} fill={s.color} />
                      <text
                        x={x + barW / 2}
                        y={y - 6}
                        textAnchor="middle"
                        className="fill-slate-700 dark:fill-slate-200 text-[11px] font-mono font-semibold"
                      >
                        {val}
                      </text>
                    </g>
                  );
                })}
                <text
                  x={padL + lIdx * groupW + groupW / 2}
                  y={height - 12}
                  textAnchor="middle"
                  className="fill-slate-600 dark:fill-slate-300 text-[12px] font-medium"
                >
                  {label}
                </text>
              </g>
            );
          })}

        {/* Line Chart */}
        {chart.type === 'line' && (
          <>
            {chart.labels.map((label, lIdx) => {
              const x =
                padL +
                (chart.labels.length === 1
                  ? plotW / 2
                  : (lIdx / (chart.labels.length - 1)) * (plotW - 60) + 30);
              return (
                <text
                  key={lIdx}
                  x={x}
                  y={height - 12}
                  textAnchor="middle"
                  className="fill-slate-600 dark:fill-slate-300 text-[12px] font-medium"
                >
                  {label}
                </text>
              );
            })}
            {chart.series.map((s, sIdx) => {
              const coords = s.values.map((val, lIdx) => {
                const x =
                  padL +
                  (chart.labels.length === 1
                    ? plotW / 2
                    : (lIdx / (chart.labels.length - 1)) * (plotW - 60) + 30);
                return { x, y: yPos(val), val };
              });
              const pathD = coords
                .map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x} ${c.y}`)
                .join(' ');
              return (
                <g key={sIdx}>
                  <path
                    d={pathD}
                    fill="none"
                    stroke={s.color}
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {coords.map((c, i) => (
                    <g key={i}>
                      <circle
                        cx={c.x}
                        cy={c.y}
                        r="4.5"
                        fill="#fff"
                        stroke={s.color}
                        strokeWidth="2.5"
                      />
                      <text
                        x={c.x}
                        y={sIdx === 0 ? c.y - 10 : c.y + 18}
                        textAnchor="middle"
                        className="fill-slate-700 dark:fill-slate-200 text-[11px] font-mono font-semibold"
                      >
                        {c.val}
                      </text>
                    </g>
                  ))}
                </g>
              );
            })}
          </>
        )}
      </svg>
    </div>
  );
};
