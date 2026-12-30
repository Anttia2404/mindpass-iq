import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Trash2 } from 'lucide-react';
import type { MistakeEntry, Question } from '../types';
import { CellSvg } from './MatrixVisual';

interface MistakeBankProps {
  mistakes: MistakeEntry[];
  onToggleMastered: (id: string) => void;
  onRemove: (id: string) => void;
  onRetryMistakes: (questions: Question[]) => void;
}

export const MistakeBank: React.FC<MistakeBankProps> = ({
  mistakes,
  onToggleMastered,
  onRemove,
  onRetryMistakes,
}) => {
  const [filter, setFilter] = useState<'pending' | 'all' | 'mastered'>('pending');

  const pendingList = mistakes.filter((m) => !m.mastered);
  const shown =
    filter === 'all'
      ? mistakes
      : filter === 'pending'
        ? pendingList
        : mistakes.filter((m) => m.mastered);

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-[#FF5400] text-white neo-card p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <span className="inline-block px-3 py-0.5 rounded-full bg-[#13051E] text-[#F5FB3D] text-xs font-extrabold">
            SMART REVIEW BANK
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-black uppercase">
            SỔ LỖI SAI & ÔN TẬP
          </h1>
          <p className="text-sm text-white/90 font-medium">
            Mọi câu làm sai trong quá trình luyện và thi thử đều tự động lưu tại đây kèm phân tích chi tiết.
          </p>
        </div>

        {pendingList.length > 0 && (
          <button
            onClick={() => onRetryMistakes(pendingList.slice(0, 12).map((m) => m.question))}
            className="px-5 py-3 rounded-full bg-[#13051E] text-white font-extrabold text-sm flex items-center gap-1.5 shrink-0 neo-btn"
          >
            Luyện lại {Math.min(12, pendingList.length)} câu <ArrowUpRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Filter Pills */}
      <div className="inline-flex items-center p-1 rounded-full bg-white dark:bg-[#1D0A2E] neo-card-sm">
        {(
          [
            ['pending', `Cần ôn (${pendingList.length})`],
            ['mastered', `Đã thuộc (${mistakes.length - pendingList.length})`],
            ['all', `Tất cả (${mistakes.length})`],
          ] as const
        ).map(([k, lbl]) => (
          <button
            key={k}
            onClick={() => setFilter(k)}
            className={`px-4 py-1.5 rounded-full text-xs font-extrabold transition-all ${
              filter === k
                ? 'bg-[#13051E] text-white dark:bg-[#AF4FFD]'
                : 'text-[#55505C] dark:text-slate-300'
            }`}
          >
            {lbl}
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <div className="rounded-3xl bg-white dark:bg-[#1D0A2E] neo-card p-10 text-center text-sm font-semibold text-[#55505C] dark:text-slate-400">
          {mistakes.length === 0
            ? 'Sổ lỗi sai đang trống! Khi bạn làm sai câu nào, câu đó sẽ tự động lưu vào đây để bạn ôn lại.'
            : 'Không có câu nào trong mục lọc này.'}
        </div>
      ) : (
        <div className="space-y-4">
          {shown.map((m) => (
            <div
              key={m.id}
              className={`rounded-3xl bg-white dark:bg-[#1D0A2E] neo-card p-5 sm:p-6 space-y-3.5 ${
                m.mastered ? 'opacity-75' : ''
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-0.5 rounded-full bg-[#AF4FFD] text-white border-2 border-[#13051E] text-xs font-extrabold">
                    {m.question.subType}
                  </span>
                  <span className="text-xs font-mono text-[#55505C] dark:text-slate-400">
                    {new Date(m.savedAt).toLocaleDateString('vi-VN')}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onToggleMastered(m.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold border-2 border-[#13051E] flex items-center gap-1 transition-colors ${
                      m.mastered
                        ? 'bg-[#66F055] text-[#13051E]'
                        : 'bg-[#F4F0F7] dark:bg-[#2B1242] hover:bg-[#66F055] hover:text-[#13051E]'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {m.mastered ? 'Đã thuộc' : 'Đánh dấu đã thuộc'}
                  </button>
                  <button
                    onClick={() => onRemove(m.id)}
                    className="p-2 rounded-full border-2 border-[#13051E] hover:bg-[#FF5400] hover:text-white transition-colors"
                    title="Xóa khỏi sổ"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <p className="text-sm sm:text-[15px] font-bold whitespace-pre-line">{m.question.prompt}</p>

              {m.question.visual && (
                <div className="flex items-center gap-3">
                  <span className="text-xs font-bold text-[#55505C]">Hình đúng:</span>
                  <div className="w-18 h-18 rounded-2xl border-2 border-[#13051E] bg-[#66F055]/30 flex items-center justify-center">
                    <CellSvg
                      cell={m.question.visual.optionCells[m.question.correctIndex]}
                      size={64}
                      uid={`mb_${m.id}`}
                    />
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-2.5 text-xs font-bold">
                <span className="px-3 py-1 rounded-full bg-[#FF5400]/15 text-[#FF5400] border border-[#FF5400]/40">
                  Lần trước chọn:{' '}
                  <strong>
                    {m.selectedIndex !== null ? m.question.options[m.selectedIndex] : 'Chưa chọn'}
                  </strong>
                </span>
                <span className="px-3 py-1 rounded-full bg-[#66F055] text-[#13051E] border-2 border-[#13051E]">
                  Đáp án đúng: <strong>{m.question.options[m.question.correctIndex]}</strong>
                </span>
              </div>

              <div className="rounded-2xl bg-[#F4F0F7] dark:bg-[#2B1242] border-2 border-[#13051E]/20 p-4 text-xs sm:text-sm whitespace-pre-line leading-relaxed">
                {m.question.explanation.replace(/\*\*/g, '')}
                <div className="mt-2.5 pt-2.5 border-t border-[#13051E]/15 font-bold text-[#AF4FFD] text-xs">
                  ⚡ Mẹo phòng thi: {m.question.proTip}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
