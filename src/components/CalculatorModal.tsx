import React, { useState } from 'react';
import { Calculator, StickyNote, X, Trash2 } from 'lucide-react';

interface CalculatorModalProps {
  open: boolean;
  onClose: () => void;
  scratchpad: string;
  onScratchpadChange: (val: string) => void;
}

export const CalculatorModal: React.FC<CalculatorModalProps> = ({
  open,
  onClose,
  scratchpad,
  onScratchpadChange,
}) => {
  const [tab, setTab] = useState<'calc' | 'notes'>('calc');
  const [expr, setExpr] = useState('');
  const [result, setResult] = useState('0');

  if (!open) return null;

  const append = (ch: string) => setExpr((prev) => prev + ch);

  const evaluate = () => {
    if (!expr.trim()) return;
    try {
      const sanitized = expr.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
      if (!/^[0-9+\-*/().%\s]+$/.test(sanitized)) {
        setResult('Lỗi');
        return;
      }
      const processed = sanitized.replace(/(\d+(?:\.\d+)?)%/g, '($1/100)');
      // eslint-disable-next-line no-new-func
      const val = Function(`"use strict"; return (${processed})`)();
      if (typeof val === 'number' && Number.isFinite(val)) {
        const formatted = Number(val.toFixed(6)).toString();
        setResult(formatted);
        setExpr(formatted);
      } else {
        setResult('Lỗi');
      }
    } catch {
      setResult('Lỗi');
    }
  };

  const clear = () => {
    setExpr('');
    setResult('0');
  };

  const backspace = () => setExpr((prev) => prev.slice(0, -1));

  const buttons = [
    ['C', '(', ')', '÷'],
    ['7', '8', '9', '×'],
    ['4', '5', '6', '−'],
    ['1', '2', '3', '+'],
    ['0', '.', '%', '='],
  ];

  return (
    <div className="fixed bottom-4 right-4 z-50 w-80 sm:w-88 rounded-3xl bg-white dark:bg-[#1D0A2E] neo-card overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2.5 bg-[#13051E] text-white border-b-2 border-[#13051E]">
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setTab('calc')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold transition-colors ${
              tab === 'calc'
                ? 'bg-[#F5FB3D] text-[#13051E]'
                : 'text-white/80 hover:bg-white/10'
            }`}
          >
            <Calculator className="w-3.5 h-3.5" />
            Máy tính SHL
          </button>
          <button
            onClick={() => setTab('notes')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold transition-colors ${
              tab === 'notes'
                ? 'bg-[#E741F6] text-white'
                : 'text-white/80 hover:bg-white/10'
            }`}
          >
            <StickyNote className="w-3.5 h-3.5" />
            Giấy nháp
          </button>
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded-full text-white/80 hover:bg-white/20"
          aria-label="Đóng công cụ"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {tab === 'calc' ? (
        <div className="p-3.5 space-y-2.5">
          <div className="rounded-2xl bg-[#F4F0F7] dark:bg-[#13051E] border-2 border-[#13051E] px-3 py-2 text-right">
            <input
              type="text"
              value={expr}
              onChange={(e) => setExpr(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  evaluate();
                }
              }}
              placeholder="vd: 483/420 - 1"
              className="w-full bg-transparent text-right text-xs font-mono text-[#55505C] dark:text-slate-400 focus:outline-none"
            />
            <div className="text-2xl font-extrabold font-mono text-[#13051E] dark:text-white truncate mt-0.5">
              {result}
            </div>
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            {buttons.flat().map((b) => {
              const isOp = ['÷', '×', '−', '+'].includes(b);
              const isEq = b === '=';
              const isClear = b === 'C';
              return (
                <button
                  key={b}
                  onClick={() => {
                    if (isClear) clear();
                    else if (isEq) evaluate();
                    else append(b);
                  }}
                  className={`py-2.5 rounded-xl text-sm font-mono font-extrabold border-2 border-[#13051E] transition-all active:translate-y-0.5 ${
                    isEq
                      ? 'bg-[#AF4FFD] text-white'
                      : isOp
                        ? 'bg-[#F5FB3D] text-[#13051E]'
                        : isClear
                          ? 'bg-[#FF5400] text-white'
                          : 'bg-[#F4F0F7] dark:bg-[#2B1242] hover:bg-white'
                  }`}
                >
                  {b}
                </button>
              );
            })}
          </div>
          <div className="flex justify-between items-center text-[11px] font-bold text-[#55505C] dark:text-slate-400 px-0.5">
            <span>Nhấn Enter để tính</span>
            <button onClick={backspace} className="hover:text-[#FF5400]">
              ← Xóa ký tự
            </button>
          </div>
        </div>
      ) : (
        <div className="p-3.5 space-y-2">
          <textarea
            value={scratchpad}
            onChange={(e) => onScratchpadChange(e.target.value)}
            rows={8}
            placeholder="Ghi nháp nhanh ràng buộc lịch trình, công thức... (VD: 9h=Chi, 10h=Dũng, 11h=Bình)"
            className="w-full rounded-2xl bg-[#F5FB3D]/25 dark:bg-[#13051E] border-2 border-[#13051E] p-3 text-sm font-mono focus:outline-none resize-none"
          />
          <div className="flex justify-end">
            <button
              onClick={() => onScratchpadChange('')}
              className="flex items-center gap-1 text-xs font-extrabold hover:text-[#FF5400]"
            >
              <Trash2 className="w-3.5 h-3.5" /> Xóa nháp
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
