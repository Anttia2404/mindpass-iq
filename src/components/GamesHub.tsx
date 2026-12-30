import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Brain,
  CheckCircle2,
  Clock,
  Grid3X3,
  Hash,
  RotateCcw,
  Shuffle,
  Star,
  Trophy,
  XCircle,
} from 'lucide-react';
import type { GameHighScores, SessionRecord } from '../types';
import {
  generateSwitchPuzzle,
  type SwitchPuzzle,
  type SwitchSymbol,
} from '../engines/switchGameEngine';
import {
  evaluateDigitSlots,
  formatDigitFormula,
  generateDigitPuzzle,
  type DigitPuzzle,
} from '../engines/digitGameEngine';
import { generateGridRound, type GridMemoryRound } from '../engines/gridGameEngine';
import { estimatePercentile } from '../engines/scoring';
import { MascotSticker } from './Mascot';

interface GamesHubProps {
  highScores: GameHighScores;
  onSaveGameResult: (
    gameKey: keyof GameHighScores,
    score: number,
    accuracy: number,
    maxLevel: number,
    session: SessionRecord
  ) => void;
}

type ActiveGame = 'menu' | 'switch' | 'digit' | 'grid';

const SymbolIcon: React.FC<{ sym: SwitchSymbol; index?: number }> = ({ sym, index }) => {
  const styles: Record<SwitchSymbol, { bg: string; color: string }> = {
    circle: { bg: '#1E96FC', color: '#FFFFFF' },
    triangle: { bg: '#F5FB3D', color: '#13051E' },
    square: { bg: '#66F055', color: '#13051E' },
    diamond: { bg: '#E741F6', color: '#FFFFFF' },
  };
  const st = styles[sym];

  return (
    <div
      style={{ backgroundColor: st.bg }}
      className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-2 border-[#13051E] shadow-[3px_3px_0px_#13051E] flex items-center justify-center"
    >
      {index !== undefined && (
        <span className="absolute -top-2.5 -left-2.5 w-6 h-6 rounded-full bg-[#13051E] text-white text-[11px] font-mono font-extrabold flex items-center justify-center border-2 border-white">
          {index}
        </span>
      )}
      <svg width="32" height="32" viewBox="0 0 40 40">
        {sym === 'circle' && (
          <circle cx="20" cy="20" r="12" fill={st.color} stroke="#13051E" strokeWidth="2.5" />
        )}
        {sym === 'square' && (
          <rect x="8" y="8" width="24" height="24" rx="3" fill={st.color} stroke="#13051E" strokeWidth="2.5" />
        )}
        {sym === 'triangle' && (
          <polygon points="20,6 34,32 6,32" fill={st.color} stroke="#13051E" strokeWidth="2.5" strokeLinejoin="round" />
        )}
        {sym === 'diamond' && (
          <polygon points="20,5 34,20 20,35 6,20" fill={st.color} stroke="#13051E" strokeWidth="2.5" strokeLinejoin="round" />
        )}
      </svg>
    </div>
  );
};

/* ==================== 1. P&G SWITCH CHALLENGE ==================== */
const SwitchChallengeGame: React.FC<{
  durationSeconds: number;
  onBack: () => void;
  onFinish: (score: number, accuracy: number, maxLevel: number, total: number, durationSec: number) => void;
}> = ({ durationSeconds, onBack, onFinish }) => {
  const DURATION = durationSeconds;
  const [timeLeft, setTimeLeft] = useState(DURATION);
  const [level, setLevel] = useState(1);
  const [maxLevel, setMaxLevel] = useState(1);
  const [puzzle, setPuzzle] = useState<SwitchPuzzle>(() => generateSwitchPuzzle(1));
  const [correct, setCorrect] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (finished) return;
    if (timeLeft <= 0) {
      setFinished(true);
      const acc = attempts > 0 ? Math.round((correct / attempts) * 100) : 0;
      onFinish(correct, acc, maxLevel, Math.max(1, attempts), DURATION);
      return;
    }
    const t = setInterval(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [timeLeft, finished, correct, attempts, maxLevel, onFinish]);

  const handleSelect = (code: string) => {
    if (feedback || finished) return;
    const isOk = code === puzzle.correctCode;
    const nextAttempts = attempts + 1;
    const nextCorrect = isOk ? correct + 1 : correct;
    const nextLevel = isOk ? Math.min(12, level + 1) : Math.max(1, level - 1);
    setAttempts(nextAttempts);
    setCorrect(nextCorrect);
    setMaxLevel((m) => Math.max(m, nextLevel));
    setFeedback(isOk ? 'correct' : 'wrong');

    setTimeout(() => {
      setLevel(nextLevel);
      setPuzzle(generateSwitchPuzzle(nextLevel));
      setFeedback(null);
      setShowHint(false);
    }, 550);
  };

  const endEarly = () => {
    setFinished(true);
    const acc = attempts > 0 ? Math.round((correct / attempts) * 100) : 0;
    onFinish(correct, acc, maxLevel, Math.max(1, attempts), Math.max(1, DURATION - timeLeft));
  };

  if (finished) {
    const acc = attempts > 0 ? Math.round((correct / attempts) * 100) : 0;
    return (
      <div className="max-w-xl mx-auto rounded-3xl bg-white dark:bg-[#1D0A2E] neo-card p-8 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-[#F5FB3D] border-2 border-[#13051E] text-[#13051E] flex items-center justify-center mx-auto shadow-[3px_3px_0px_#13051E]">
          <Trophy className="w-8 h-8" />
        </div>
        <div>
          <h3 className="font-display text-3xl font-black uppercase">HOÀN THÀNH SWITCH CHALLENGE!</h3>
          <p className="text-[#55505C] dark:text-slate-300 text-sm mt-1">
            Mốc cạnh tranh P&G / Aon: đúng từ 18+ câu trong 3 phút với độ chính xác ≥ 80%
          </p>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="p-3.5 rounded-2xl bg-[#E741F6] text-white border-2 border-[#13051E]">
            <div className="text-xs font-bold">Số câu đúng</div>
            <div className="font-display text-3xl font-black">{correct}</div>
          </div>
          <div className="p-3.5 rounded-2xl bg-[#66F055] text-[#13051E] border-2 border-[#13051E]">
            <div className="text-xs font-bold">Độ chính xác</div>
            <div className="font-display text-3xl font-black">{acc}%</div>
          </div>
          <div className="p-3.5 rounded-2xl bg-[#F5FB3D] text-[#13051E] border-2 border-[#13051E]">
            <div className="text-xs font-bold">Max Level</div>
            <div className="font-display text-3xl font-black">LV.{maxLevel}</div>
          </div>
        </div>
        <div className="flex justify-center gap-3 pt-2">
          <button
            onClick={onBack}
            className="px-5 py-2.5 rounded-full bg-white dark:bg-[#2B1242] font-extrabold text-sm neo-btn"
          >
            Về Đấu trường
          </button>
          <button
            onClick={() => {
              setTimeLeft(DURATION);
              setLevel(1);
              setMaxLevel(1);
              setCorrect(0);
              setAttempts(0);
              setPuzzle(generateSwitchPuzzle(1));
              setFinished(false);
            }}
            className="px-6 py-2.5 rounded-full bg-[#13051E] text-white font-extrabold text-sm neo-btn flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" /> Chơi lại ngay
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white dark:bg-[#1D0A2E] neo-card-sm px-5 py-3.5">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="text-xs font-extrabold hover:text-[#AF4FFD]">
            ← Thoát
          </button>
          <span className="font-display text-xl font-black uppercase">P&G SWITCH CHALLENGE</span>
          <span className="px-2.5 py-0.5 rounded-full bg-[#AF4FFD] text-white border-2 border-[#13051E] text-xs font-mono font-extrabold">
            Lv.{level} ({puzzle.layers.length} tầng)
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono font-extrabold px-2.5 py-1 rounded-full bg-[#66F055] text-[#13051E] border-2 border-[#13051E]">
            {correct}/{attempts}
          </span>
          <span
            className={`flex items-center gap-1 font-mono font-extrabold text-xs px-3 py-1 rounded-full border-2 border-[#13051E] ${
              timeLeft <= 30 ? 'bg-[#FF5400] text-white' : 'bg-[#F5FB3D] text-[#13051E]'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
          </span>
          <button
            onClick={endEarly}
            className="text-xs font-extrabold text-[#13051E] dark:text-[#F5FB3D] underline"
          >
            Nộp bài
          </button>
        </div>
      </div>

      <div className="rounded-2xl bg-[#F5FB3D] text-[#13051E] border-2 border-[#13051E] px-4 py-2.5 text-xs font-semibold flex items-center justify-between gap-2">
        <span>
          <strong>Quy ước:</strong> Mã <code className="font-mono font-extrabold">3142</code> = vị trí #1 mới lấy hình từ vị trí #3 cũ, #2 lấy từ #1 cũ...
        </span>
        <button onClick={() => setShowHint((h) => !h)} className="shrink-0 font-extrabold underline">
          {showHint ? 'Ẩn gợi ý' : 'Gợi ý'}
        </button>
      </div>

      {showHint && (
        <div className="rounded-2xl bg-white dark:bg-[#1D0A2E] border-2 border-[#13051E] px-4 py-2.5 text-xs font-bold">
          💡 {puzzle.hint}
        </div>
      )}

      <div className="rounded-3xl bg-white dark:bg-[#1D0A2E] neo-card p-6 flex flex-col items-center space-y-4">
        <div className="text-xs uppercase tracking-wider font-extrabold text-[#55505C] dark:text-slate-400">
          Đầu vào (1 → 4)
        </div>
        <div className="flex items-center gap-3 sm:gap-5">
          {puzzle.input.map((sym, i) => (
            <SymbolIcon key={i} sym={sym} index={i + 1} />
          ))}
        </div>

        {puzzle.layers.map((layer, idx) => (
          <React.Fragment key={idx}>
            <ArrowDown className="w-5 h-5 text-[#13051E] dark:text-white" />
            <div
              className={`px-6 py-2.5 rounded-2xl font-mono text-xl font-extrabold tracking-[0.35em] border-2 border-[#13051E] ${
                layer.hidden
                  ? 'bg-[#AF4FFD] text-white shadow-[3px_3px_0px_#13051E]'
                  : 'bg-[#F4F0F7] dark:bg-[#2B1242] text-[#13051E] dark:text-white'
              }`}
            >
              {layer.hidden ? '????' : layer.code.join('')}
            </div>
          </React.Fragment>
        ))}

        <ArrowDown className="w-5 h-5 text-[#13051E] dark:text-white" />
        <div className="flex items-center gap-3 sm:gap-5">
          {puzzle.output.map((sym, i) => (
            <SymbolIcon key={i} sym={sym} index={i + 1} />
          ))}
        </div>
        <div className="text-xs uppercase tracking-wider font-extrabold text-[#55505C] dark:text-slate-400">
          Đầu ra
        </div>

        <div className="w-full pt-4 border-t-2 border-[#13051E]/10 dark:border-white/10">
          <p className="text-center text-xs font-bold text-[#55505C] dark:text-slate-300 mb-3">
            Chọn mã 4 chữ số chính xác cho tầng dấu hỏi (????):
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {puzzle.options.map((opt) => {
              let btnClass = 'bg-[#F4F0F7] dark:bg-[#2B1242] hover:bg-[#F5FB3D] hover:text-[#13051E]';
              if (feedback) {
                if (opt === puzzle.correctCode) {
                  btnClass = 'bg-[#66F055] text-[#13051E]';
                } else if (feedback === 'wrong') {
                  btnClass = 'bg-slate-200 opacity-45';
                }
              }
              return (
                <button
                  key={opt}
                  onClick={() => handleSelect(opt)}
                  className={`py-3.5 rounded-2xl font-mono text-xl font-extrabold tracking-[0.25em] neo-btn ${btnClass}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ==================== 2. P&G DIGIT CHALLENGE ==================== */
const DigitChallengeGame: React.FC<{
  durationSeconds: number;
  onBack: () => void;
  onFinish: (score: number, accuracy: number, maxLevel: number, total: number, durationSec: number) => void;
}> = ({ durationSeconds, onBack, onFinish }) => {
  const DURATION = durationSeconds;
  const [timeLeft, setTimeLeft] = useState(DURATION);
  const [level, setLevel] = useState(1);
  const [maxLevel, setMaxLevel] = useState(1);
  const [puzzle, setPuzzle] = useState<DigitPuzzle>(() => generateDigitPuzzle(1));
  const [slots, setSlots] = useState<(number | null)[]>([null, null, null]);
  const [activeSlot, setActiveSlot] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [attempts, setAttempts] = useState(0);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [finished, setFinished] = useState(false);

  const loadNewPuzzle = (nextLv: number) => {
    const p = generateDigitPuzzle(nextLv);
    setPuzzle(p);
    setSlots(new Array(p.slotCount).fill(null));
    setActiveSlot(0);
    setStatusMsg(null);
  };

  useEffect(() => {
    if (finished) return;
    if (timeLeft <= 0) {
      setFinished(true);
      const acc = attempts > 0 ? Math.round((correct / attempts) * 100) : 0;
      onFinish(correct, acc, maxLevel, Math.max(1, attempts), DURATION);
      return;
    }
    const t = setInterval(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [timeLeft, finished, correct, attempts, maxLevel, onFinish]);

  const pickDigit = (d: number) => {
    if (statusMsg?.type === 'ok' || finished || slots.includes(d)) return;
    const next = [...slots];
    next[activeSlot] = d;
    setSlots(next);
    setStatusMsg(null);
    const nextEmpty = next.findIndex((v) => v === null);
    if (nextEmpty >= 0) setActiveSlot(nextEmpty);
  };

  const clearSlot = (idx: number) => {
    const next = [...slots];
    next[idx] = null;
    setSlots(next);
    setActiveSlot(idx);
    setStatusMsg(null);
  };

  const submitAnswer = () => {
    if (slots.some((s) => s === null)) return;
    const val = evaluateDigitSlots(puzzle.kind, slots);
    setAttempts((a) => a + 1);
    if (val === puzzle.target) {
      const nextLv = Math.min(10, level + 1);
      setCorrect((c) => c + 1);
      setLevel(nextLv);
      setMaxLevel((m) => Math.max(m, nextLv));
      setStatusMsg({ type: 'ok', text: `CHÍNH XÁC! = ${puzzle.target}` });
      setTimeout(() => loadNewPuzzle(nextLv), 600);
    } else {
      setStatusMsg({
        type: 'err',
        text: `Kết quả hiện tại = ${val} (cần ${puzzle.target}). Thử đổi số!`,
      });
    }
  };

  const skipPuzzle = () => {
    setAttempts((a) => a + 1);
    const nextLv = Math.max(1, level - 1);
    setLevel(nextLv);
    setStatusMsg({
      type: 'err',
      text: `Gợi ý nghiệm: ${formatDigitFormula(puzzle.kind, puzzle.sampleSolution)} = ${puzzle.target}`,
    });
    setTimeout(() => loadNewPuzzle(nextLv), 1200);
  };

  if (finished) {
    const acc = attempts > 0 ? Math.round((correct / attempts) * 100) : 0;
    return (
      <div className="max-w-xl mx-auto rounded-3xl bg-white dark:bg-[#1D0A2E] neo-card p-8 text-center space-y-5">
        <Trophy className="w-12 h-12 text-[#FF5400] mx-auto" />
        <h3 className="font-display text-3xl font-black uppercase">HOÀN THÀNH DIGIT CHALLENGE!</h3>
        <div className="grid grid-cols-3 gap-3">
          <div className="p-3.5 rounded-2xl bg-[#FF5400] text-white border-2 border-[#13051E]">
            <div className="text-xs font-bold">Đúng</div>
            <div className="font-display text-3xl font-black">{correct}</div>
          </div>
          <div className="p-3.5 rounded-2xl bg-[#66F055] text-[#13051E] border-2 border-[#13051E]">
            <div className="text-xs font-bold">Chính xác</div>
            <div className="font-display text-3xl font-black">{acc}%</div>
          </div>
          <div className="p-3.5 rounded-2xl bg-[#F5FB3D] text-[#13051E] border-2 border-[#13051E]">
            <div className="text-xs font-bold">Max Level</div>
            <div className="font-display text-3xl font-black">LV.{maxLevel}</div>
          </div>
        </div>
        <div className="flex justify-center gap-3">
          <button onClick={onBack} className="px-5 py-2.5 rounded-full bg-white dark:bg-[#2B1242] font-extrabold text-sm neo-btn">
            Về Đấu trường
          </button>
          <button
            onClick={() => {
              setTimeLeft(DURATION);
              setLevel(1);
              setMaxLevel(1);
              setCorrect(0);
              setAttempts(0);
              setFinished(false);
              loadNewPuzzle(1);
            }}
            className="px-6 py-2.5 rounded-full bg-[#13051E] text-white font-extrabold text-sm neo-btn"
          >
            Chơi lại
          </button>
        </div>
      </div>
    );
  }

  const renderSlotBox = (idx: number) => (
    <button
      key={idx}
      onClick={() => (slots[idx] !== null ? clearSlot(idx) : setActiveSlot(idx))}
      className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-2 border-[#13051E] font-mono text-2xl font-extrabold flex items-center justify-center transition-all ${
        activeSlot === idx
          ? 'bg-[#F5FB3D] text-[#13051E] shadow-[3px_3px_0px_#13051E] -translate-y-0.5'
          : slots[idx] !== null
            ? 'bg-white dark:bg-[#2B1242] text-[#13051E] dark:text-white'
            : 'bg-[#F4F0F7] dark:bg-[#13051E] border-dashed text-[#55505C]'
      }`}
    >
      {slots[idx] ?? '?'}
    </button>
  );

  const renderEquation = () => {
    const op = (t: string) => (
      <span className="text-2xl font-black text-[#13051E] dark:text-white px-1">{t}</span>
    );
    switch (puzzle.kind) {
      case 'mul_add':
        return <>{renderSlotBox(0)}{op('×')}{renderSlotBox(1)}{op('+')}{renderSlotBox(2)}</>;
      case 'mul_sub':
        return <>{renderSlotBox(0)}{op('×')}{renderSlotBox(1)}{op('−')}{renderSlotBox(2)}</>;
      case 'paren_add_mul':
        return <>{op('(')}{renderSlotBox(0)}{op('+')}{renderSlotBox(1)}{op(')')}{op('×')}{renderSlotBox(2)}</>;
      case 'mul_add_sub':
        return <>{renderSlotBox(0)}{op('×')}{renderSlotBox(1)}{op('+')}{renderSlotBox(2)}{op('−')}{renderSlotBox(3)}</>;
      case 'two_mul_add':
        return <>{renderSlotBox(0)}{op('×')}{renderSlotBox(1)}{op('+')}{renderSlotBox(2)}{op('×')}{renderSlotBox(3)}</>;
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white dark:bg-[#1D0A2E] neo-card-sm px-5 py-3.5">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="text-xs font-extrabold hover:text-[#AF4FFD]">← Thoát</button>
          <span className="font-display text-xl font-black uppercase">P&G DIGIT CHALLENGE</span>
          <span className="px-2.5 py-0.5 rounded-full bg-[#FF5400] text-white border-2 border-[#13051E] text-xs font-mono font-extrabold">
            Lv.{level}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono font-extrabold px-2.5 py-1 rounded-full bg-[#66F055] text-[#13051E] border-2 border-[#13051E]">
            Đúng: {correct}
          </span>
          <span className="flex items-center gap-1 font-mono font-extrabold text-xs px-3 py-1 rounded-full bg-[#F5FB3D] text-[#13051E] border-2 border-[#13051E]">
            <Clock className="w-3.5 h-3.5" />
            {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
          </span>
          <button
            onClick={() => {
              setFinished(true);
              const acc = attempts > 0 ? Math.round((correct / attempts) * 100) : 0;
              onFinish(correct, acc, maxLevel, Math.max(1, attempts), Math.max(1, DURATION - timeLeft));
            }}
            className="text-xs font-extrabold underline"
          >
            Nộp bài
          </button>
        </div>
      </div>

      <div className="rounded-2xl bg-[#F5FB3D] text-[#13051E] border-2 border-[#13051E] px-4 py-2.5 text-xs font-semibold">
        <strong>Luật P&G chuẩn:</strong> Điền các chữ số <strong>khác nhau từ 1 đến 9</strong> (không lặp) để phương trình đúng. Mọi nghiệm hợp lệ đều tính điểm!
      </div>

      <div className="rounded-3xl bg-white dark:bg-[#1D0A2E] neo-card p-6 space-y-6">
        <div className="flex flex-wrap items-center justify-center gap-2 py-4">
          {renderEquation()}
          <span className="text-2xl font-black px-2">=</span>
          <span className="px-5 py-2.5 rounded-2xl bg-[#AF4FFD] text-white border-2 border-[#13051E] shadow-[3px_3px_0px_#13051E] font-mono text-2xl font-extrabold">
            {puzzle.target}
          </span>
        </div>

        {statusMsg && (
          <div
            className={`text-center text-sm font-extrabold py-2.5 px-4 rounded-2xl border-2 border-[#13051E] ${
              statusMsg.type === 'ok'
                ? 'bg-[#66F055] text-[#13051E]'
                : 'bg-[#FF5400] text-white'
            }`}
          >
            {statusMsg.text}
          </div>
        )}

        <div className="grid grid-cols-9 gap-2 max-w-md mx-auto">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => {
            const used = slots.includes(d);
            return (
              <button
                key={d}
                disabled={used}
                onClick={() => pickDigit(d)}
                className={`py-3 rounded-xl font-mono text-lg font-extrabold border-2 border-[#13051E] transition-all ${
                  used
                    ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 opacity-45 cursor-not-allowed'
                    : 'bg-white dark:bg-[#2B1242] hover:bg-[#F5FB3D] hover:text-[#13051E] shadow-[2px_2px_0px_#13051E] active:translate-y-0.5'
                }`}
              >
                {d}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            onClick={() => {
              setSlots(new Array(puzzle.slotCount).fill(null));
              setActiveSlot(0);
              setStatusMsg(null);
            }}
            className="px-4 py-2.5 rounded-full bg-[#F4F0F7] dark:bg-[#2B1242] text-xs font-extrabold neo-btn"
          >
            Xóa hết
          </button>
          <button
            onClick={skipPuzzle}
            className="px-4 py-2.5 rounded-full bg-[#F4F0F7] dark:bg-[#2B1242] text-xs font-extrabold neo-btn"
          >
            Xem đáp án & Bỏ qua
          </button>
          <button
            disabled={slots.some((s) => s === null)}
            onClick={submitAnswer}
            className="px-7 py-2.5 rounded-full bg-[#13051E] text-white text-sm font-extrabold neo-btn disabled:opacity-40"
          >
            Kiểm tra
          </button>
        </div>
      </div>
    </div>
  );
};

/* ==================== 3. P&G GRID WORKING MEMORY ==================== */
const GridMemoryGame: React.FC<{
  onBack: () => void;
  onFinish: (score: number, accuracy: number, maxLevel: number, total: number, durationSec: number) => void;
}> = ({ onBack, onFinish }) => {
  const TOTAL_ROUNDS = 5;
  const [roundNum, setRoundNum] = useState(1);
  const [level, setLevel] = useState(1);
  const [maxLevel, setMaxLevel] = useState(1);
  const [round, setRound] = useState<GridMemoryRound>(() => generateGridRound(1));
  const [phase, setPhase] = useState<'memorize' | 'distractor' | 'recall' | 'feedback' | 'done'>('memorize');
  const [countdown, setCountdown] = useState(3);
  const [distractorIdx, setDistractorIdx] = useState(0);
  const [distractorHits, setDistractorHits] = useState(0);
  const [selectedCells, setSelectedCells] = useState<number[]>([]);
  const [roundsWon, setRoundsWon] = useState(0);
  const [startTs] = useState(() => Date.now());
  const [lastRoundOk, setLastRoundOk] = useState(false);

  useEffect(() => {
    if (phase !== 'memorize') return;
    if (countdown <= 0) {
      setPhase('distractor');
      setDistractorIdx(0);
      return;
    }
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, countdown]);

  const answerDistractor = (userSaysSym: boolean) => {
    const item = round.distractors[distractorIdx];
    if (userSaysSym === item.isSymmetric) setDistractorHits((h) => h + 1);
    if (distractorIdx + 1 < round.distractors.length) {
      setDistractorIdx((i) => i + 1);
    } else {
      setSelectedCells([]);
      setPhase('recall');
    }
  };

  const toggleRecallCell = (idx: number) => {
    setSelectedCells((prev) =>
      prev.includes(idx)
        ? prev.filter((x) => x !== idx)
        : prev.length < round.targetDots.length
          ? [...prev, idx]
          : prev
    );
  };

  const submitRecall = () => {
    const sortedSel = [...selectedCells].sort((a, b) => a - b);
    const isPerfect =
      sortedSel.length === round.targetDots.length &&
      sortedSel.every((v, i) => v === round.targetDots[i]);
    const nextWon = isPerfect ? roundsWon + 1 : roundsWon;
    setLastRoundOk(isPerfect);
    setRoundsWon(nextWon);
    setPhase('feedback');

    setTimeout(() => {
      if (roundNum >= TOTAL_ROUNDS) {
        setPhase('done');
        const elapsed = Math.max(10, Math.round((Date.now() - startTs) / 1000));
        const acc = Math.round((nextWon / TOTAL_ROUNDS) * 100);
        onFinish(nextWon, acc, maxLevel, TOTAL_ROUNDS, elapsed);
      } else {
        const nextLv = isPerfect ? Math.min(5, level + 1) : Math.max(1, level - 1);
        setLevel(nextLv);
        setMaxLevel((m) => Math.max(m, nextLv));
        setRoundNum((r) => r + 1);
        setRound(generateGridRound(nextLv));
        setCountdown(3);
        setPhase('memorize');
      }
    }, 1500);
  };

  if (phase === 'done') {
    const acc = Math.round((roundsWon / TOTAL_ROUNDS) * 100);
    return (
      <div className="max-w-xl mx-auto rounded-3xl bg-white dark:bg-[#1D0A2E] neo-card p-8 text-center space-y-5">
        <Brain className="w-12 h-12 text-[#1E96FC] mx-auto" />
        <h3 className="font-display text-3xl font-black uppercase">HOÀN THÀNH GRID MEMORY!</h3>
        <div className="grid grid-cols-3 gap-3">
          <div className="p-3.5 rounded-2xl bg-[#1E96FC] text-white border-2 border-[#13051E]">
            <div className="text-xs font-bold">Vòng đúng</div>
            <div className="font-display text-3xl font-black">{roundsWon}/{TOTAL_ROUNDS}</div>
          </div>
          <div className="p-3.5 rounded-2xl bg-[#66F055] text-[#13051E] border-2 border-[#13051E]">
            <div className="text-xs font-bold">Tỷ lệ đạt</div>
            <div className="font-display text-3xl font-black">{acc}%</div>
          </div>
          <div className="p-3.5 rounded-2xl bg-[#F5FB3D] text-[#13051E] border-2 border-[#13051E]">
            <div className="text-xs font-bold">Đối xứng đúng</div>
            <div className="font-display text-3xl font-black">{distractorHits}</div>
          </div>
        </div>
        <div className="flex justify-center gap-3">
          <button onClick={onBack} className="px-5 py-2.5 rounded-full bg-white dark:bg-[#2B1242] font-extrabold text-sm neo-btn">
            Về Đấu trường
          </button>
          <button
            onClick={() => {
              setRoundNum(1);
              setLevel(1);
              setMaxLevel(1);
              setRoundsWon(0);
              setDistractorHits(0);
              setRound(generateGridRound(1));
              setCountdown(3);
              setPhase('memorize');
            }}
            className="px-6 py-2.5 rounded-full bg-[#13051E] text-white font-extrabold text-sm neo-btn"
          >
            Chơi lại
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex items-center justify-between rounded-2xl bg-white dark:bg-[#1D0A2E] neo-card-sm px-5 py-3.5">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="text-xs font-extrabold hover:text-[#AF4FFD]">← Thoát</button>
          <span className="font-display text-xl font-black uppercase">P&G GRID CHALLENGE</span>
          <span className="px-2.5 py-0.5 rounded-full bg-[#1E96FC] text-white border-2 border-[#13051E] text-xs font-mono font-extrabold">
            Vòng {roundNum}/{TOTAL_ROUNDS} • {round.targetDots.length} chấm
          </span>
        </div>
        <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-[#F5FB3D] text-[#13051E] border-2 border-[#13051E]">
          {phase === 'memorize'
            ? `Ghi nhớ (${countdown}s)`
            : phase === 'distractor'
              ? `Nhiễu (${distractorIdx + 1}/${round.distractors.length})`
              : 'Tái hiện'}
        </span>
      </div>

      <div className="rounded-3xl bg-white dark:bg-[#1D0A2E] neo-card p-6 text-center space-y-5">
        {phase === 'memorize' && (
          <>
            <p className="text-sm font-extrabold text-[#AF4FFD]">
              Ghi nhớ nhanh vị trí {round.targetDots.length} chấm phát sáng! ({countdown}s)
            </p>
            <div
              className="grid gap-2.5 mx-auto w-fit p-3.5 rounded-2xl bg-[#F4F0F7] dark:bg-[#13051E] border-2 border-[#13051E]"
              style={{ gridTemplateColumns: `repeat(${round.gridSize}, minmax(0, 1fr))` }}
            >
              {Array.from({ length: round.gridSize * round.gridSize }, (_, idx) => {
                const isTarget = round.targetDots.includes(idx);
                return (
                  <div
                    key={idx}
                    className={`w-13 h-13 sm:w-15 sm:h-15 rounded-xl flex items-center justify-center border-2 border-[#13051E] ${
                      isTarget ? 'bg-[#E741F6] shadow-[2px_2px_0px_#13051E]' : 'bg-white dark:bg-[#2B1242]'
                    }`}
                  >
                    {isTarget && <span className="w-4 h-4 rounded-full bg-[#F5FB3D] border-2 border-[#13051E]" />}
                  </div>
                );
              })}
            </div>
          </>
        )}

        {phase === 'distractor' && (
          <>
            <p className="text-sm font-extrabold text-[#FF5400]">
              Nhiệm vụ gây nhiễu: Hai hình dưới đây có ĐỐI XỨNG GƯƠNG qua trục dọc không?
            </p>
            <div className="flex items-center justify-center gap-5 py-3">
              {[round.distractors[distractorIdx].leftGrid, round.distractors[distractorIdx].rightGrid].map(
                (g, gIdx) => (
                  <React.Fragment key={gIdx}>
                    {gIdx === 1 && <div className="h-32 border-l-4 border-dashed border-[#AF4FFD]" />}
                    <div className="grid grid-cols-3 gap-1.5 p-2.5 rounded-2xl bg-[#F4F0F7] dark:bg-[#13051E] border-2 border-[#13051E]">
                      {g.map((filled, idx) => (
                        <div
                          key={idx}
                          className={`w-9 h-9 rounded-lg border-2 border-[#13051E] ${
                            filled ? 'bg-[#13051E] dark:bg-[#F5FB3D]' : 'bg-white dark:bg-[#2B1242]'
                          }`}
                        />
                      ))}
                    </div>
                  </React.Fragment>
                )
              )}
            </div>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => answerDistractor(true)}
                className="px-6 py-2.5 rounded-full bg-[#66F055] text-[#13051E] font-extrabold text-sm neo-btn flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" /> Có, đối xứng
              </button>
              <button
                onClick={() => answerDistractor(false)}
                className="px-6 py-2.5 rounded-full bg-[#FF5400] text-white font-extrabold text-sm neo-btn flex items-center gap-1.5"
              >
                <XCircle className="w-4 h-4" /> Không đối xứng
              </button>
            </div>
          </>
        )}

        {(phase === 'recall' || phase === 'feedback') && (
          <>
            <p className="text-sm font-extrabold">
              {phase === 'recall'
                ? `Chạm đúng ${round.targetDots.length} ô đã sáng lúc đầu (${selectedCells.length}/${round.targetDots.length})`
                : lastRoundOk
                  ? 'TUYỆT VỜI! Tái hiện chính xác 100%!'
                  : 'Chưa chuẩn hết — xem đối chiếu ô xanh lá.'}
            </p>
            <div
              className="grid gap-2.5 mx-auto w-fit p-3.5 rounded-2xl bg-[#F4F0F7] dark:bg-[#13051E] border-2 border-[#13051E]"
              style={{ gridTemplateColumns: `repeat(${round.gridSize}, minmax(0, 1fr))` }}
            >
              {Array.from({ length: round.gridSize * round.gridSize }, (_, idx) => {
                const isSel = selectedCells.includes(idx);
                const isTarget = round.targetDots.includes(idx);
                let style = 'bg-white dark:bg-[#2B1242] hover:bg-[#F5FB3D]/40';
                if (phase === 'recall' && isSel) style = 'bg-[#AF4FFD]';
                else if (phase === 'feedback') {
                  if (isTarget && isSel) style = 'bg-[#66F055]';
                  else if (isTarget && !isSel) style = 'bg-[#F5FB3D]';
                  else if (!isTarget && isSel) style = 'bg-[#FF5400]';
                }
                return (
                  <button
                    key={idx}
                    disabled={phase !== 'recall'}
                    onClick={() => toggleRecallCell(idx)}
                    className={`w-13 h-13 sm:w-15 sm:h-15 rounded-xl border-2 border-[#13051E] flex items-center justify-center transition-all ${style}`}
                  >
                    {(isSel || (phase === 'feedback' && isTarget)) && (
                      <span className="w-4 h-4 rounded-full bg-white border-2 border-[#13051E]" />
                    )}
                  </button>
                );
              })}
            </div>
            {phase === 'recall' && (
              <button
                disabled={selectedCells.length !== round.targetDots.length}
                onClick={submitRecall}
                className="px-7 py-2.5 rounded-full bg-[#13051E] text-white font-extrabold text-sm neo-btn disabled:opacity-40"
              >
                Xác nhận vị trí
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
};

/* ==================== GAMES HUB ==================== */
export const GamesHub: React.FC<GamesHubProps> = ({ highScores, onSaveGameResult }) => {
  const [active, setActive] = useState<ActiveGame>('menu');
  const [pgDuration, setPgDuration] = useState<180 | 360>(360);

  const wrapSave =
    (gameKey: keyof GameHighScores, title: string, targetSec: number) =>
    (score: number, accuracy: number, maxLevel: number, total: number, durationSec: number) => {
      const avgSec = Math.round(durationSec / Math.max(1, total));
      const session: SessionRecord = {
        id: `game_${gameKey}_${Date.now()}`,
        timestamp: Date.now(),
        title,
        mode: 'game',
        category: 'games',
        totalQuestions: total,
        correctCount: score,
        accuracy,
        avgSecondsPerQuestion: avgSec,
        totalSeconds: durationSec,
        estimatedPercentile: estimatePercentile(accuracy, avgSec, targetSec),
        companyBenchmark: 'P&G / Aon / Unilever',
      };
      onSaveGameResult(gameKey, score, accuracy, maxLevel, session);
    };

  if (active === 'switch') {
    return (
      <SwitchChallengeGame
        durationSeconds={pgDuration}
        onBack={() => setActive('menu')}
        onFinish={wrapSave('switchChallenge', `P&G Switch Challenge (${pgDuration / 60}m)`, 12)}
      />
    );
  }
  if (active === 'digit') {
    return (
      <DigitChallengeGame
        durationSeconds={pgDuration}
        onBack={() => setActive('menu')}
        onFinish={wrapSave('digitChallenge', `P&G Digit Challenge (${pgDuration / 60}m)`, 20)}
      />
    );
  }
  if (active === 'grid') {
    return (
      <GridMemoryGame
        onBack={() => setActive('menu')}
        onFinish={wrapSave('gridMemory', 'P&G Grid Working Memory', 25)}
      />
    );
  }

  const cards = [
    {
      id: 'switch' as const,
      title: 'SWITCH CHALLENGE',
      subtitle: 'Đảo mã Ống dẫn • P&G / Aon',
      badge: 'HOT NHẤT',
      icon: Shuffle,
      bg: '#E741F6',
      darkText: false,
      desc: 'Bài test nổi tiếng nhất của P&G! Tìm mã hoán vị 4 số đưa chuỗi ký hiệu từ đầu vào sang đầu ra qua 1 → 3 tầng đảo mã thích ứng.',
      stats: highScores.switchChallenge,
      tip: `${pgDuration / 60} phút (${pgDuration === 360 ? 'chuẩn P&G thật' : 'sprint'}) • Theo dõi 1–2 ký hiệu neo.`,
    },
    {
      id: 'digit' as const,
      title: 'DIGIT CHALLENGE',
      subtitle: 'Phương trình Ràng buộc 1–9',
      badge: 'TỐC ĐỘ',
      icon: Hash,
      bg: '#F5FB3D',
      darkText: true,
      desc: 'Điền các chữ số 1–9 KHÔNG trùng lặp để hoàn thành phương trình đạt giá trị mục tiêu dưới áp lực thời gian cao.',
      stats: highScores.digitChallenge,
      tip: `${pgDuration / 60} phút (${pgDuration === 360 ? 'chuẩn P&G thật' : 'sprint'}) • Giải từ phép nhân trước.`,
    },
    {
      id: 'grid' as const,
      title: 'GRID CHALLENGE',
      subtitle: 'Trí nhớ Làm việc Kép',
      badge: 'DUAL-TASK',
      icon: Grid3X3,
      bg: '#1E96FC',
      darkText: false,
      desc: 'Ghi nhớ chấm sáng trên lưới 4×4 / 5×5, xử lý bài đối xứng gây nhiễu ở giữa, rồi tái hiện chính xác vị trí ban đầu.',
      stats: highScores.gridMemory,
      tip: '5 vòng thích ứng • Gom chấm thành hình học.',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-[#13051E] text-white p-6 sm:p-8 neo-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <span className="inline-block px-3 py-0.5 rounded-full bg-[#66F055] text-[#13051E] text-xs font-extrabold">
            GAMIFIED COGNITIVE ARENA
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-black uppercase">
            ĐẤU TRƯỜNG <span className="neo-pill-highlight">GAME P&G</span> / AON
          </h1>
          <p className="text-slate-300 text-sm max-w-2xl font-medium">
            P&G, Unilever, Nestlé, McKinsey đều dùng game tương tác để lọc tới 70% ứng viên vòng đầu. Chơi thuần thục cả 3 game này trước ngày thi thật!
          </p>
          <div className="inline-flex items-center p-1 rounded-full bg-white/10 border border-white/25 pt-1">
            <button
              onClick={() => setPgDuration(360)}
              className={`px-3.5 py-1 rounded-full text-xs font-extrabold transition-all ${
                pgDuration === 360 ? 'bg-[#F5FB3D] text-[#13051E]' : 'text-white/80 hover:text-white'
              }`}
            >
              ⏱ Chuẩn P&G thật (6 phút)
            </button>
            <button
              onClick={() => setPgDuration(180)}
              className={`px-3.5 py-1 rounded-full text-xs font-extrabold transition-all ${
                pgDuration === 180 ? 'bg-[#F5FB3D] text-[#13051E]' : 'text-white/80 hover:text-white'
              }`}
            >
              ⚡ Sprint nhanh (3 phút)
            </button>
          </div>
        </div>
        <MascotSticker bubble="PLAY!" bg="#F5FB3D" className="w-24 h-24 shrink-0 hidden sm:flex" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <div
              key={c.id}
              style={{ backgroundColor: c.bg }}
              className={`rounded-3xl p-6 flex flex-col justify-between neo-card ${
                c.darkText ? 'text-[#13051E]' : 'text-white'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-white text-[#13051E] border-2 border-[#13051E] shadow-[2px_2px_0px_#13051E] flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono font-extrabold px-2.5 py-1 rounded-full bg-[#13051E] text-[#F5FB3D]">
                    <Star className="w-3 h-3 fill-current" /> {c.badge}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-3xl font-black uppercase leading-[1.18]">
                    {c.title}
                  </h3>
                  <div className="text-xs font-extrabold opacity-85 mt-1">{c.subtitle}</div>
                  <p className="text-sm font-medium mt-2.5 leading-relaxed opacity-95">{c.desc}</p>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center pt-1">
                  <div className="rounded-xl bg-white text-[#13051E] border-2 border-[#13051E] p-2">
                    <div className="text-[10px] font-bold text-[#55505C]">Kỷ lục</div>
                    <div className="font-mono font-extrabold text-sm">{c.stats.bestScore}</div>
                  </div>
                  <div className="rounded-xl bg-white text-[#13051E] border-2 border-[#13051E] p-2">
                    <div className="text-[10px] font-bold text-[#55505C]">Chính xác</div>
                    <div className="font-mono font-extrabold text-sm">{c.stats.bestAccuracy}%</div>
                  </div>
                  <div className="rounded-xl bg-white text-[#13051E] border-2 border-[#13051E] p-2">
                    <div className="text-[10px] font-bold text-[#55505C]">Max Lv</div>
                    <div className="font-mono font-extrabold text-sm">{c.stats.maxLevel || '-'}</div>
                  </div>
                </div>
              </div>

              <div className="pt-5 space-y-2.5">
                <p className="text-[11px] font-bold opacity-85">{c.tip}</p>
                <button
                  onClick={() => setActive(c.id)}
                  className="w-full py-3 rounded-full bg-[#13051E] text-white font-extrabold text-sm flex items-center justify-center gap-1.5 neo-btn"
                >
                  Bắt đầu thử thách <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
