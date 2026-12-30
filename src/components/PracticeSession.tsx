import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  Calculator,
  CheckCircle2,
  Clock,
  Flag,
  HelpCircle,
  Lightbulb,
  Lock,
  Sparkles,
  XCircle,
} from 'lucide-react';
import type { CategoryId, Question, QuestionResult, SessionRecord } from '../types';
import { CATEGORY_META, estimatePercentile } from '../engines/scoring';
import { CellSvg, MatrixVisual } from './MatrixVisual';
import { DataChartView, DataTableView } from './ChartVisual';
import { CalculatorModal } from './CalculatorModal';

export interface ActiveSessionConfig {
  title: string;
  mode: 'practice' | 'exam' | 'mock';
  category: CategoryId | 'mixed';
  questions: Question[];
  durationSeconds?: number;
  lockBackNavigation?: boolean;
  passPercentile?: number;
  companyBenchmark?: string;
}

interface PracticeSessionProps {
  config: ActiveSessionConfig;
  onExit: () => void;
  onComplete: (
    session: SessionRecord,
    mistakes: { question: Question; selectedIndex: number | null; timeSpentSeconds: number }[]
  ) => void;
}

function renderRichText(text: string) {
  return text.split('\n').map((line, i) => {
    const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
    return (
      <p key={i} className={i > 0 ? 'mt-1.5' : ''}>
        {parts.map((part, j) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return (
              <strong key={j} className="font-extrabold text-[#13051E] dark:text-white">
                {part.slice(2, -2)}
              </strong>
            );
          }
          if (part.startsWith('`') && part.endsWith('`')) {
            return (
              <code
                key={j}
                className="px-1.5 py-0.5 rounded-md bg-[#F4F0F7] dark:bg-[#2B1242] border border-[#13051E]/20 font-mono text-xs text-[#AF4FFD] font-bold"
              >
                {part.slice(1, -1)}
              </code>
            );
          }
          return <React.Fragment key={j}>{part}</React.Fragment>;
        })}
      </p>
    );
  });
}

export const PracticeSession: React.FC<PracticeSessionProps> = ({
  config,
  onExit,
  onComplete,
}) => {
  const { questions, mode, lockBackNavigation = false } = config;
  const isPractice = mode === 'practice';

  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() =>
    new Array(questions.length).fill(null)
  );
  const [revealed, setRevealed] = useState<boolean[]>(() =>
    new Array(questions.length).fill(false)
  );
  const [flagged, setFlagged] = useState<boolean[]>(() =>
    new Array(questions.length).fill(false)
  );
  const [timePerQ, setTimePerQ] = useState<number[]>(() =>
    new Array(questions.length).fill(0)
  );
  const [showHint, setShowHint] = useState(false);
  const [calcOpen, setCalcOpen] = useState(false);
  const [scratchpad, setScratchpad] = useState('');

  const [remainingSec, setRemainingSec] = useState<number | null>(
    config.durationSeconds ?? null
  );
  const [elapsedSec, setElapsedSec] = useState(0);
  const [finished, setFinished] = useState(false);
  const [results, setResults] = useState<QuestionResult[]>([]);
  const [summaryRecord, setSummaryRecord] = useState<SessionRecord | null>(null);

  const submittedRef = useRef(false);
  const currentQ = questions[currentIdx];

  useEffect(() => {
    if (finished) return;
    const timer = setInterval(() => {
      setElapsedSec((e) => e + 1);
      setTimePerQ((prev) => {
        const next = [...prev];
        next[currentIdx] = (next[currentIdx] ?? 0) + 1;
        return next;
      });
      if (remainingSec !== null) {
        setRemainingSec((r) => {
          if (r === null) return null;
          if (r <= 1) return 0;
          return r - 1;
        });
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [finished, currentIdx, remainingSec !== null]);

  useEffect(() => {
    if (remainingSec === 0 && !finished && !submittedRef.current) {
      finalizeSession();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [remainingSec, finished]);

  const handleSelectOption = (optIdx: number) => {
    if (finished) return;
    if (isPractice && revealed[currentIdx]) return;

    const nextAnswers = [...answers];
    nextAnswers[currentIdx] = optIdx;
    setAnswers(nextAnswers);

    if (isPractice) {
      const nextRev = [...revealed];
      nextRev[currentIdx] = true;
      setRevealed(nextRev);
    }
  };

  const finalizeSession = () => {
    if (submittedRef.current) return;
    submittedRef.current = true;

    const resList: QuestionResult[] = questions.map((q, i) => {
      const sel = answers[i];
      return {
        question: q,
        selectedIndex: sel,
        isCorrect: sel === q.correctIndex,
        timeSpentSeconds: Math.max(1, timePerQ[i] ?? 1),
      };
    });

    const correctCount = resList.filter((r) => r.isCorrect).length;
    const total = resList.length;
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const totalTime = Math.max(1, elapsedSec);
    const avgSec = Math.round(totalTime / Math.max(1, total));
    const avgTarget =
      questions.reduce((acc, q) => acc + q.recommendedSeconds, 0) / Math.max(1, total);

    const breakdown: SessionRecord['breakdown'] = {};
    for (const r of resList) {
      const cat = r.question.category;
      if (!breakdown[cat]) breakdown[cat] = { correct: 0, total: 0, avgSec: 0 };
      breakdown[cat]!.total += 1;
      if (r.isCorrect) breakdown[cat]!.correct += 1;
      breakdown[cat]!.avgSec += r.timeSpentSeconds;
    }
    for (const k of Object.keys(breakdown) as CategoryId[]) {
      const b = breakdown[k]!;
      b.avgSec = Math.round(b.avgSec / Math.max(1, b.total));
    }

    const record: SessionRecord = {
      id: `sess_${Date.now()}`,
      timestamp: Date.now(),
      title: config.title,
      mode: config.mode,
      category: config.category,
      totalQuestions: total,
      correctCount,
      accuracy,
      avgSecondsPerQuestion: avgSec,
      totalSeconds: totalTime,
      estimatedPercentile: estimatePercentile(accuracy, avgSec, avgTarget),
      companyBenchmark: config.companyBenchmark,
      breakdown,
    };

    const mistakes = resList
      .filter((r) => !r.isCorrect)
      .map((r) => ({
        question: r.question,
        selectedIndex: r.selectedIndex,
        timeSpentSeconds: r.timeSpentSeconds,
      }));

    setResults(resList);
    setSummaryRecord(record);
    setFinished(true);
    setCalcOpen(false);
    onComplete(record, mistakes);
  };

  const goNext = () => {
    setShowHint(false);
    if (currentIdx + 1 < questions.length) setCurrentIdx((i) => i + 1);
    else finalizeSession();
  };

  const goPrev = () => {
    if (lockBackNavigation || currentIdx === 0) return;
    setShowHint(false);
    setCurrentIdx((i) => i - 1);
  };

  /* ==================== SUMMARY VIEW ==================== */
  if (finished && summaryRecord) {
    const passed =
      config.passPercentile !== undefined
        ? summaryRecord.estimatedPercentile >= config.passPercentile
        : summaryRecord.accuracy >= 70;

    return (
      <div className="max-w-4xl mx-auto space-y-6 pb-10">
        <div className="rounded-3xl bg-white dark:bg-[#1D0A2E] neo-card p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-[#13051E]/10 dark:border-white/10 pb-5">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-extrabold border-2 border-[#13051E] ${
                    passed ? 'bg-[#66F055] text-[#13051E]' : 'bg-[#F5FB3D] text-[#13051E]'
                  }`}
                >
                  <Award className="w-3.5 h-3.5" />
                  {passed ? 'ĐẠT CHUẨN VÒNG TƯ DUY' : 'CẦN LUYỆN THÊM ĐỂ VƯỢT MỐC'}
                </span>
                {config.companyBenchmark && (
                  <span className="text-xs font-bold text-[#55505C] dark:text-slate-400">
                    {config.companyBenchmark}
                  </span>
                )}
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-black uppercase">
                KẾT QUẢ: {config.title}
              </h2>
            </div>
            <button
              onClick={onExit}
              className="px-6 py-2.5 rounded-full bg-[#13051E] dark:bg-[#AF4FFD] text-white font-extrabold text-sm neo-btn shrink-0"
            >
              Về trang chính
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            <div className="p-4 rounded-2xl bg-[#E741F6] text-white border-2 border-[#13051E] shadow-[3px_3px_0px_#13051E]">
              <div className="text-xs font-bold">Số câu đúng</div>
              <div className="font-display text-3xl font-black mt-1">
                {summaryRecord.correctCount}/{summaryRecord.totalQuestions}
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-[#66F055] text-[#13051E] border-2 border-[#13051E] shadow-[3px_3px_0px_#13051E]">
              <div className="text-xs font-bold">Độ chính xác</div>
              <div className="font-display text-3xl font-black mt-1">{summaryRecord.accuracy}%</div>
            </div>
            <div className="p-4 rounded-2xl bg-[#F5FB3D] text-[#13051E] border-2 border-[#13051E] shadow-[3px_3px_0px_#13051E]">
              <div className="text-xs font-bold">Phân vị</div>
              <div className="font-display text-3xl font-black mt-1">
                {summaryRecord.estimatedPercentile}TH
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-[#1E96FC] text-white border-2 border-[#13051E] shadow-[3px_3px_0px_#13051E]">
              <div className="text-xs font-bold">Tốc độ TB</div>
              <div className="font-display text-3xl font-black mt-1">
                {summaryRecord.avgSecondsPerQuestion}S/CÂU
              </div>
            </div>
          </div>

          {summaryRecord.breakdown && Object.keys(summaryRecord.breakdown).length > 1 && (
            <div className="space-y-2.5">
              <h3 className="font-display text-xl font-black uppercase">
                PHÂN TÍCH THEO TỪNG NHÓM TƯ DUY
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(Object.keys(summaryRecord.breakdown) as CategoryId[]).map((cat) => {
                  const b = summaryRecord.breakdown![cat]!;
                  const pct = Math.round((b.correct / b.total) * 100);
                  return (
                    <div
                      key={cat}
                      className="rounded-2xl bg-[#F4F0F7] dark:bg-[#2B1242] border-2 border-[#13051E] p-3.5 flex items-center justify-between"
                    >
                      <div>
                        <div className="text-sm font-extrabold">{CATEGORY_META[cat].label}</div>
                        <div className="text-xs text-[#55505C] dark:text-slate-400">
                          {b.correct}/{b.total} câu đúng • TB {b.avgSec}s/câu
                        </div>
                      </div>
                      <span
                        className={`font-mono font-extrabold text-xs px-3 py-1 rounded-full border-2 border-[#13051E] ${
                          pct >= 75
                            ? 'bg-[#66F055] text-[#13051E]'
                            : pct >= 50
                              ? 'bg-[#F5FB3D] text-[#13051E]'
                              : 'bg-[#FF5400] text-white'
                        }`}
                      >
                        {pct}%
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <h3 className="font-display text-2xl font-black uppercase">
            CHI TIẾT TỪNG CÂU HỎI & LỜI GIẢI THỰC CHIẾN
          </h3>

          {results.map((r, idx) => (
            <div
              key={r.question.id + idx}
              className="rounded-3xl bg-white dark:bg-[#1D0A2E] neo-card p-5 space-y-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {r.isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0" />
                  ) : (
                    <XCircle className="w-5 h-5 text-[#FF5400] shrink-0" />
                  )}
                  <span className="font-extrabold text-sm">
                    Câu {idx + 1} • {r.question.subType}
                  </span>
                </div>
                <span className="text-xs font-mono font-bold text-[#55505C] dark:text-slate-400">
                  {r.timeSpentSeconds}s (chuẩn {r.question.recommendedSeconds}s)
                </span>
              </div>

              <div className="text-sm font-medium">{renderRichText(r.question.prompt)}</div>

              {r.question.visual && (
                <div className="flex items-center gap-4 pt-1">
                  <span className="text-xs font-bold text-[#55505C]">Đáp án đúng:</span>
                  <div className="w-20 h-20 rounded-2xl border-2 border-[#13051E] bg-[#66F055]/30 flex items-center justify-center">
                    <CellSvg
                      cell={r.question.visual.optionCells[r.question.correctIndex]}
                      size={74}
                      uid={`rev_${idx}`}
                    />
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-bold">
                <div
                  className={`px-3.5 py-2 rounded-xl border-2 border-[#13051E] ${
                    r.isCorrect ? 'bg-[#66F055] text-[#13051E]' : 'bg-[#FF5400] text-white'
                  }`}
                >
                  Bạn chọn:{' '}
                  <strong>
                    {r.selectedIndex !== null ? r.question.options[r.selectedIndex] : 'Chưa chọn'}
                  </strong>
                </div>
                <div className="px-3.5 py-2 rounded-xl bg-[#66F055] text-[#13051E] border-2 border-[#13051E]">
                  Đáp án đúng: <strong>{r.question.options[r.question.correctIndex]}</strong>
                </div>
              </div>

              <div className="rounded-2xl bg-[#F4F0F7] dark:bg-[#2B1242] border-2 border-[#13051E]/20 p-4 text-sm space-y-2">
                <div className="font-extrabold text-xs uppercase tracking-wider text-[#AF4FFD]">
                  Phân tích đáp án
                </div>
                <div>{renderRichText(r.question.explanation)}</div>
                <div className="pt-2 border-t border-[#13051E]/15 text-xs font-bold flex items-start gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#AF4FFD] shrink-0 mt-0.5" />
                  <span>
                    <strong>Mẹo thực chiến:</strong> {r.question.proTip}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  /* ==================== ACTIVE QUESTION VIEW ==================== */
  const isRevealed = isPractice && revealed[currentIdx];
  const selectedOpt = answers[currentIdx];
  const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="max-w-4xl mx-auto space-y-5 pb-12">
      {/* Top Bar */}
      <div className="rounded-2xl bg-white dark:bg-[#1D0A2E] neo-card-sm px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            onClick={onExit}
            className="text-xs font-extrabold hover:text-[#AF4FFD] flex items-center gap-1"
          >
            <ArrowLeft className="w-4 h-4" /> Thoát
          </button>
          <div className="h-4 w-0.5 bg-[#13051E]/20 dark:bg-white/20" />
          <div>
            <div className="text-sm font-extrabold">{config.title}</div>
            <div className="text-[11px] font-bold text-[#55505C] dark:text-slate-400 flex items-center gap-2">
              <span>
                Câu {currentIdx + 1} / {questions.length}
              </span>
              {lockBackNavigation && (
                <span className="inline-flex items-center gap-1 text-[#FF5400]">
                  <Lock className="w-3 h-3" /> SHL Khóa quay lại
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setCalcOpen((o) => !o)}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold border-2 border-[#13051E] transition-colors ${
              calcOpen
                ? 'bg-[#AF4FFD] text-white'
                : 'bg-[#F5FB3D] text-[#13051E] hover:bg-[#13051E] hover:text-white'
            }`}
          >
            <Calculator className="w-3.5 h-3.5" /> Máy tính & Nháp
          </button>

          <div
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-xs font-extrabold border-2 border-[#13051E] ${
              remainingSec !== null && remainingSec <= 90
                ? 'bg-[#FF5400] text-white'
                : 'bg-[#F4F0F7] dark:bg-[#2B1242]'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            {remainingSec !== null ? formatTime(remainingSec) : formatTime(elapsedSec)}
          </div>

          {!isPractice && (
            <button
              onClick={finalizeSession}
              className="px-4 py-1.5 rounded-full bg-[#13051E] text-white text-xs font-extrabold neo-btn"
            >
              Nộp bài
            </button>
          )}
        </div>
      </div>

      {/* Progress Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {questions.map((_, i) => {
          const isCur = i === currentIdx;
          const isAns = answers[i] !== null;
          const isFlg = flagged[i];
          const canJump = !lockBackNavigation || i >= currentIdx;
          let pillStyle = 'bg-white dark:bg-[#1D0A2E] text-[#55505C]';
          if (isCur) pillStyle = 'bg-[#13051E] text-[#F5FB3D] scale-105';
          else if (isPractice && revealed[i]) {
            pillStyle =
              answers[i] === questions[i].correctIndex
                ? 'bg-[#66F055] text-[#13051E]'
                : 'bg-[#FF5400] text-white';
          } else if (isFlg) pillStyle = 'bg-[#F5FB3D] text-[#13051E]';
          else if (isAns) pillStyle = 'bg-[#AF4FFD] text-white';

          return (
            <button
              key={i}
              disabled={!canJump}
              onClick={() => {
                if (!canJump) return;
                setShowHint(false);
                setCurrentIdx(i);
              }}
              className={`min-w-8 h-8 rounded-xl border-2 border-[#13051E] font-mono text-xs font-extrabold transition-all ${pillStyle} ${
                !canJump ? 'opacity-45 cursor-not-allowed' : ''
              }`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>

      {/* Main Question Card (Clean Crisp White Surface for Max Exam Focus!) */}
      <div className="rounded-3xl bg-white dark:bg-[#1D0A2E] neo-card p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#AF4FFD] text-white border-2 border-[#13051E] text-xs font-extrabold">
              {currentQ.subType}
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-full border-2 border-[#13051E] text-[11px] font-extrabold uppercase ${
                currentQ.difficulty === 'easy'
                  ? 'bg-[#66F055] text-[#13051E]'
                  : currentQ.difficulty === 'medium'
                    ? 'bg-[#F5FB3D] text-[#13051E]'
                    : 'bg-[#FF5400] text-white'
              }`}
            >
              {currentQ.difficulty === 'easy'
                ? 'Cơ bản'
                : currentQ.difficulty === 'medium'
                  ? 'Chuẩn phỏng vấn'
                  : 'Nâng cao'}
            </span>
            {currentQ.companyTags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#F4F0F7] dark:bg-[#2B1242] border border-[#13051E]/25"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`text-xs font-mono font-bold ${
                (timePerQ[currentIdx] ?? 0) > currentQ.recommendedSeconds
                  ? 'text-[#FF5400]'
                  : 'text-[#55505C] dark:text-slate-400'
              }`}
            >
              {timePerQ[currentIdx] ?? 0}s / chuẩn {currentQ.recommendedSeconds}s
            </span>
            {!lockBackNavigation && (
              <button
                onClick={() =>
                  setFlagged((prev) => prev.map((v, idx) => (idx === currentIdx ? !v : v)))
                }
                className={`p-1.5 rounded-xl border-2 border-[#13051E] transition-colors ${
                  flagged[currentIdx]
                    ? 'bg-[#F5FB3D] text-[#13051E]'
                    : 'bg-[#F4F0F7] dark:bg-[#2B1242] hover:bg-[#F5FB3D]'
                }`}
                title="Đánh dấu xem lại"
              >
                <Flag className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {currentQ.passage && (
          <div className="rounded-2xl bg-[#F4F0F7] dark:bg-[#2B1242] border-2 border-[#13051E] border-l-8 border-l-[#AF4FFD] p-4 text-sm sm:text-[15px] leading-relaxed font-medium">
            {currentQ.passage}
          </div>
        )}

        {currentQ.table && <DataTableView table={currentQ.table} />}
        {currentQ.chart && <DataChartView chart={currentQ.chart} />}

        <div className="text-[15px] sm:text-base font-bold leading-relaxed whitespace-pre-line">
          {renderRichText(currentQ.prompt)}
        </div>

        {currentQ.visual && <MatrixVisual visual={currentQ.visual} questionId={currentQ.id} />}

        {isPractice && !isRevealed && (
          <div>
            <button
              onClick={() => setShowHint((h) => !h)}
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#AF4FFD] hover:underline"
            >
              <HelpCircle className="w-4 h-4" />
              {showHint ? 'Ẩn gợi ý tư duy' : 'Xem gợi ý cách tiếp cận'}
            </button>
            {showHint && (
              <div className="mt-2 rounded-2xl bg-[#F5FB3D] text-[#13051E] border-2 border-[#13051E] px-4 py-2.5 text-xs font-bold">
                💡 {currentQ.hint}
              </div>
            )}
          </div>
        )}

        {/* Options */}
        {currentQ.visual ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
            {currentQ.visual.optionCells.map((cell, idx) => {
              const letter = ['A', 'B', 'C', 'D'][idx];
              const isSel = selectedOpt === idx;
              const isRight = idx === currentQ.correctIndex;
              let cardClass = 'bg-white dark:bg-[#2B1242] hover:bg-[#F4F0F7]';
              if (isRevealed) {
                if (isRight) cardClass = 'bg-[#66F055] text-[#13051E]';
                else if (isSel && !isRight) cardClass = 'bg-[#FF5400]/25';
                else cardClass = 'bg-white dark:bg-[#2B1242] opacity-45';
              } else if (isSel) {
                cardClass = 'bg-[#F5FB3D] text-[#13051E]';
              }
              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  className={`rounded-2xl p-3 flex flex-col items-center gap-2 neo-btn ${cardClass}`}
                >
                  <span className="px-2.5 py-0.5 rounded-full bg-[#13051E] text-white text-xs font-mono font-extrabold">
                    {letter}
                  </span>
                  <CellSvg cell={cell} size={90} uid={`${currentQ.id}_opt_${idx}`} />
                </button>
              );
            })}
          </div>
        ) : (
          <div className="space-y-2.5 pt-1">
            {currentQ.options.map((opt, idx) => {
              const letter = ['A', 'B', 'C', 'D'][idx];
              const isSel = selectedOpt === idx;
              const isRight = idx === currentQ.correctIndex;
              let rowClass = 'bg-white dark:bg-[#2B1242] hover:bg-[#F4F0F7] dark:hover:bg-[#381A54]';
              if (isRevealed) {
                if (isRight) rowClass = 'bg-[#66F055] text-[#13051E]';
                else if (isSel && !isRight) rowClass = 'bg-[#FF5400] text-white';
                else rowClass = 'bg-white dark:bg-[#2B1242] opacity-50';
              } else if (isSel) {
                rowClass = 'bg-[#F5FB3D] text-[#13051E]';
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left rounded-2xl px-4 py-3.5 flex items-center gap-3.5 neo-btn ${rowClass}`}
                >
                  <span className="w-8 h-8 rounded-xl bg-[#13051E] text-white font-mono text-xs font-extrabold flex items-center justify-center shrink-0">
                    {letter}
                  </span>
                  <span className="text-sm sm:text-[15px] font-bold flex-1">{opt}</span>
                  {isRevealed && isRight && <CheckCircle2 className="w-5 h-5 shrink-0" />}
                  {isRevealed && isSel && !isRight && <XCircle className="w-5 h-5 shrink-0" />}
                </button>
              );
            })}
          </div>
        )}

        {/* Instant Explanation in Practice Mode */}
        {isRevealed && (
          <div className="rounded-2xl bg-[#F4F0F7] dark:bg-[#2B1242] border-2 border-[#13051E] p-4 sm:p-5 space-y-3">
            <div className="flex items-center gap-2">
              {selectedOpt === currentQ.correctIndex ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#66F055] text-[#13051E] border-2 border-[#13051E] text-xs font-extrabold">
                  <CheckCircle2 className="w-4 h-4" /> CHÍNH XÁC!
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF5400] text-white border-2 border-[#13051E] text-xs font-extrabold">
                  <AlertTriangle className="w-4 h-4" /> CHƯA ĐÚNG — ĐÁP ÁN LÀ{' '}
                  {['A', 'B', 'C', 'D'][currentQ.correctIndex]}
                </span>
              )}
            </div>
            <div className="text-sm leading-relaxed font-medium">
              {renderRichText(currentQ.explanation)}
            </div>
            <div className="rounded-xl bg-[#F5FB3D] text-[#13051E] border-2 border-[#13051E] p-3 text-xs font-bold flex items-start gap-2">
              <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <strong>Mẹo áp dụng phòng thi:</strong> {currentQ.proTip}
              </div>
            </div>
          </div>
        )}

        {/* Footer Navigation */}
        <div className="flex items-center justify-between pt-3 border-t-2 border-[#13051E]/10 dark:border-white/10">
          <button
            disabled={lockBackNavigation || currentIdx === 0}
            onClick={goPrev}
            className="px-5 py-2.5 rounded-full bg-[#F4F0F7] dark:bg-[#2B1242] text-sm font-extrabold flex items-center gap-1.5 disabled:opacity-40 neo-btn"
          >
            <ArrowLeft className="w-4 h-4" /> Câu trước
          </button>

          <button
            onClick={goNext}
            className="px-6 py-2.5 rounded-full bg-[#13051E] dark:bg-[#AF4FFD] text-white text-sm font-extrabold flex items-center gap-1.5 neo-btn"
          >
            {currentIdx + 1 === questions.length ? 'Hoàn thành & Xem điểm' : 'Câu tiếp theo'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <CalculatorModal
        open={calcOpen}
        onClose={() => setCalcOpen(false)}
        scratchpad={scratchpad}
        onScratchpadChange={setScratchpad}
      />
    </div>
  );
};
