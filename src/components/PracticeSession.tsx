import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Calculator,
  CheckCircle2,
  Clock,
  Flag,
  HelpCircle,
  Keyboard,
  Languages,
  Lightbulb,
  Lock,
  Sparkles,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import type {
  CategoryId,
  Difficulty,
  ExamLanguage,
  Question,
  QuestionResult,
  SessionRecord,
} from '../types';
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
  adaptive?: boolean;
  /** Optional CAT Adaptive callback to fetch the next question at targetDifficulty */
  adaptivePlan?: Exclude<CategoryId, 'games'>[];
  adaptiveFetcher?: (
    category: Exclude<CategoryId, 'games'>,
    difficulty: Difficulty,
    seenIds: Set<string>,
    stepIdx: number
  ) => Question;
  passPercentile?: number;
  companyBenchmark?: string;
}

interface PracticeSessionProps {
  config: ActiveSessionConfig;
  examLanguage: ExamLanguage;
  onToggleLanguage: () => void;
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

function stepDifficulty(curr: Difficulty, correct: boolean): Difficulty {
  if (correct) {
    if (curr === 'easy') return 'medium';
    return 'hard';
  } else {
    if (curr === 'hard') return 'medium';
    return 'easy';
  }
}

export const PracticeSession: React.FC<PracticeSessionProps> = ({
  config,
  examLanguage,
  onToggleLanguage,
  onExit,
  onComplete,
}) => {
  const isAdaptive = Boolean(config.adaptive && config.adaptivePlan && config.adaptiveFetcher);
  const totalCount = isAdaptive ? config.adaptivePlan!.length : config.questions.length;
  const lockBackNavigation = Boolean(config.lockBackNavigation || isAdaptive);
  const isPractice = config.mode === 'practice';

  const [questions, setQuestions] = useState<Question[]>(() => {
    if (isAdaptive && config.adaptivePlan && config.adaptiveFetcher) {
      const seen = new Set<string>();
      const first = config.adaptiveFetcher(config.adaptivePlan[0], 'medium', seen, 0);
      return [first];
    }
    return config.questions;
  });
  const [catDifficulty, setCatDifficulty] = useState<Difficulty>('medium');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() =>
    new Array(totalCount).fill(null)
  );
  const [revealed, setRevealed] = useState<boolean[]>(() => new Array(totalCount).fill(false));
  const [flagged, setFlagged] = useState<boolean[]>(() => new Array(totalCount).fill(false));
  const [timePerQ, setTimePerQ] = useState<number[]>(() => new Array(totalCount).fill(0));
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

  // Global timer + per-question timer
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

  // Real-exam Keyboard Shortcuts: A/B/C/D or 1/2/3/4, Enter for next, C for calculator
  useEffect(() => {
    if (finished) return;
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      const k = e.key.toLowerCase();
      if (k === 'c') {
        e.preventDefault();
        setCalcOpen((o) => !o);
        return;
      }
      const map: Record<string, number> = { '1': 0, '2': 1, '3': 2, '4': 3 };
      if (k in map && map[k] < currentQ.options.length) {
        handleSelectOption(map[k]);
        return;
      }
      if (k === 'enter' && answers[currentIdx] !== null) {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished, currentIdx, currentQ, answers, revealed, catDifficulty, questions]);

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

  const finalizeSession = (finalQuestions = questions) => {
    if (submittedRef.current) return;
    submittedRef.current = true;

    const resList: QuestionResult[] = finalQuestions.map((q, i) => {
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
    const rawAccuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    // CAT IRT-inspired difficulty weighting when adaptive
    let effectiveAcc = rawAccuracy;
    if (isAdaptive && total > 0) {
      const weights: Record<Difficulty, number> = { easy: 0.8, medium: 1.0, hard: 1.35 };
      const earned = resList.reduce(
        (acc, r) => acc + (r.isCorrect ? weights[r.question.difficulty] : 0),
        0
      );
      const maxBaseline = total * 1.05;
      effectiveAcc = Math.min(100, Math.round((earned / maxBaseline) * 100));
    }

    const totalTime = Math.max(1, elapsedSec);
    const avgSec = Math.round(totalTime / Math.max(1, total));
    const avgTarget =
      finalQuestions.reduce((acc, q) => acc + q.recommendedSeconds, 0) / Math.max(1, total);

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
      adaptive: isAdaptive,
      totalQuestions: total,
      correctCount,
      accuracy: rawAccuracy,
      avgSecondsPerQuestion: avgSec,
      totalSeconds: totalTime,
      estimatedPercentile: estimatePercentile(effectiveAcc, avgSec, avgTarget),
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
    if (currentIdx + 1 >= totalCount) {
      finalizeSession(questions);
      return;
    }

    if (isAdaptive && config.adaptivePlan && config.adaptiveFetcher) {
      const wasCorrect = answers[currentIdx] === currentQ.correctIndex;
      const nextDiff = stepDifficulty(catDifficulty, wasCorrect);
      setCatDifficulty(nextDiff);

      const nextStep = currentIdx + 1;
      if (nextStep >= questions.length) {
        const seen = new Set(questions.map((q) => q.id));
        const nextQ = config.adaptiveFetcher(
          config.adaptivePlan[nextStep],
          nextDiff,
          seen,
          nextStep
        );
        setQuestions((prev) => [...prev, nextQ]);
      }
      setCurrentIdx(nextStep);
    } else {
      setCurrentIdx((i) => i + 1);
    }
  };

  const goPrev = () => {
    if (lockBackNavigation || currentIdx === 0) return;
    setShowHint(false);
    setCurrentIdx((i) => i - 1);
  };

  const isEn = examLanguage === 'en';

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
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-extrabold border-2 border-[#13051E] ${
                    passed ? 'bg-[#66F055] text-[#13051E]' : 'bg-[#F5FB3D] text-[#13051E]'
                  }`}
                >
                  <Award className="w-3.5 h-3.5" />
                  {passed ? 'ĐẠT CHUẨN VÒNG TƯ DUY' : 'CẦN LUYỆN THÊM ĐỂ VƯỢT MỐC'}
                </span>
                {summaryRecord.adaptive && (
                  <span className="px-2.5 py-0.5 rounded-full bg-[#AF4FFD] text-white text-[11px] font-extrabold border-2 border-[#13051E]">
                    CAT ADAPTIVE SCORED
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
              <div className="text-xs font-bold">Phân vị ước tính</div>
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

          {results.map((r, idx) => {
            const promptText = isEn && r.question.promptEn ? r.question.promptEn : r.question.prompt;
            const opts = isEn && r.question.optionsEn ? r.question.optionsEn : r.question.options;
            return (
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
                      Câu {idx + 1} •{' '}
                      {isEn && r.question.subTypeEn ? r.question.subTypeEn : r.question.subType}
                    </span>
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-[#F4F0F7] dark:bg-[#2B1242] border border-[#13051E]/25 font-bold">
                      {r.question.difficulty}
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-[#55505C] dark:text-slate-400">
                    {r.timeSpentSeconds}s (chuẩn {r.question.recommendedSeconds}s)
                  </span>
                </div>

                <div className="text-sm font-medium">{renderRichText(promptText)}</div>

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
                    <strong>{r.selectedIndex !== null ? opts[r.selectedIndex] : 'Chưa chọn'}</strong>
                  </div>
                  <div className="px-3.5 py-2 rounded-xl bg-[#66F055] text-[#13051E] border-2 border-[#13051E]">
                    Đáp án đúng: <strong>{opts[r.question.correctIndex]}</strong>
                  </div>
                </div>

                <div className="rounded-2xl bg-[#F4F0F7] dark:bg-[#2B1242] border-2 border-[#13051E]/20 p-4 text-sm space-y-2">
                  <div className="font-extrabold text-xs uppercase tracking-wider text-[#AF4FFD]">
                    Phân tích đáp án
                  </div>
                  <div>{renderRichText(r.question.explanation)}</div>
                  {r.question.vocabNotes && r.question.vocabNotes.length > 0 && (
                    <div className="pt-2 border-t border-[#13051E]/10 text-xs text-[#1E96FC] font-bold">
                      📘 Thuật ngữ tiếng Anh: {r.question.vocabNotes.join('  •  ')}
                    </div>
                  )}
                  <div className="pt-2 border-t border-[#13051E]/15 text-xs font-bold flex items-start gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#AF4FFD] shrink-0 mt-0.5" />
                    <span>
                      <strong>Mẹo thực chiến:</strong> {r.question.proTip}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  /* ==================== ACTIVE QUESTION VIEW ==================== */
  const isRevealed = isPractice && revealed[currentIdx];
  const selectedOpt = answers[currentIdx];
  const formatTime = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  const displayPrompt = isEn && currentQ.promptEn ? currentQ.promptEn : currentQ.prompt;
  const displayPassage = isEn && currentQ.passageEn ? currentQ.passageEn : currentQ.passage;
  const displayTable = isEn && currentQ.tableEn ? currentQ.tableEn : currentQ.table;
  const displayChart = isEn && currentQ.chartEn ? currentQ.chartEn : currentQ.chart;
  const displayOptions = isEn && currentQ.optionsEn ? currentQ.optionsEn : currentQ.options;
  const displaySubType = isEn && currentQ.subTypeEn ? currentQ.subTypeEn : currentQ.subType;
  const displayCaselet = isEn && currentQ.caseletLabelEn ? currentQ.caseletLabelEn : currentQ.caseletLabel;

  const qSec = timePerQ[currentIdx] ?? 0;
  const overPace = qSec > currentQ.recommendedSeconds;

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
            <div className="text-[11px] font-bold text-[#55505C] dark:text-slate-400 flex flex-wrap items-center gap-2">
              <span>
                Câu {currentIdx + 1} / {totalCount}
              </span>
              {isAdaptive && (
                <span className="inline-flex items-center gap-1 text-[#AF4FFD]">
                  <TrendingUp className="w-3 h-3" /> CAT Adaptive
                </span>
              )}
              {lockBackNavigation && (
                <span className="inline-flex items-center gap-1 text-[#FF5400]">
                  <Lock className="w-3 h-3" /> Forward-Only
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={onToggleLanguage}
            className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-extrabold border-2 border-[#13051E] bg-[#F4F0F7] dark:bg-[#2B1242] hover:bg-[#1E96FC] hover:text-white transition-colors"
            title="Chuyển ngôn ngữ đề thi Anh / Việt"
          >
            <Languages className="w-3.5 h-3.5" />
            {isEn ? 'Đề: EN' : 'Đề: VI'}
          </button>

          <button
            onClick={() => setCalcOpen((o) => !o)}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold border-2 border-[#13051E] transition-colors ${
              calcOpen
                ? 'bg-[#AF4FFD] text-white'
                : 'bg-[#F5FB3D] text-[#13051E] hover:bg-[#13051E] hover:text-white'
            }`}
          >
            <Calculator className="w-3.5 h-3.5" /> Máy tính (C)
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
              onClick={() => finalizeSession(questions)}
              className="px-4 py-1.5 rounded-full bg-[#13051E] text-white text-xs font-extrabold neo-btn"
            >
              Nộp bài
            </button>
          )}
        </div>
      </div>

      {/* Progress Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {Array.from({ length: totalCount }, (_, i) => {
          const isCur = i === currentIdx;
          const isAns = answers[i] !== null;
          const isFlg = flagged[i];
          const canJump = !lockBackNavigation && i < questions.length;
          let pillStyle = 'bg-white dark:bg-[#1D0A2E] text-[#55505C]';
          if (isCur) pillStyle = 'bg-[#13051E] text-[#F5FB3D] scale-105';
          else if (isPractice && revealed[i] && questions[i]) {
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
                !canJump && !isCur ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>

      {/* Question Card */}
      <div className="rounded-3xl bg-white dark:bg-[#1D0A2E] neo-card p-5 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {displayCaselet && (
              <span className="px-3 py-1 rounded-full bg-[#13051E] text-[#F5FB3D] border-2 border-[#13051E] text-xs font-extrabold">
                {displayCaselet}
              </span>
            )}
            <span className="px-3 py-1 rounded-full bg-[#AF4FFD] text-white border-2 border-[#13051E] text-xs font-extrabold">
              {displaySubType}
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
                ? 'Level 1 • Easy'
                : currentQ.difficulty === 'medium'
                  ? 'Level 2 • Standard'
                  : 'Level 3 • Hard'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`text-xs font-mono font-extrabold px-2.5 py-0.5 rounded-full border ${
                overPace
                  ? 'bg-[#FF5400]/15 text-[#FF5400] border-[#FF5400]'
                  : 'bg-[#F4F0F7] dark:bg-[#2B1242] text-[#55505C] dark:text-slate-300 border-transparent'
              }`}
            >
              {qSec}s / {currentQ.recommendedSeconds}s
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

        {displayPassage && (
          <div className="rounded-2xl bg-[#F4F0F7] dark:bg-[#2B1242] border-2 border-[#13051E] border-l-8 border-l-[#AF4FFD] p-4 text-sm sm:text-[15px] leading-relaxed font-medium">
            {displayPassage}
          </div>
        )}

        {displayTable && <DataTableView table={displayTable} />}
        {displayChart && <DataChartView chart={displayChart} />}

        <div className="text-[15px] sm:text-base font-bold leading-relaxed whitespace-pre-line">
          {renderRichText(displayPrompt)}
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
            {displayOptions.map((opt, idx) => {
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
            {currentQ.vocabNotes && currentQ.vocabNotes.length > 0 && (
              <div className="rounded-xl bg-white dark:bg-[#1D0A2E] border-2 border-[#13051E]/25 px-3.5 py-2 text-xs font-bold flex items-start gap-2">
                <BookOpen className="w-4 h-4 text-[#1E96FC] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#1E96FC]">Thuật ngữ cần nhớ:</strong>{' '}
                  {currentQ.vocabNotes.join('  •  ')}
                </span>
              </div>
            )}
            <div className="rounded-xl bg-[#F5FB3D] text-[#13051E] border-2 border-[#13051E] p-3 text-xs font-bold flex items-start gap-2">
              <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <strong>Mẹo áp dụng phòng thi:</strong> {currentQ.proTip}
              </div>
            </div>
          </div>
        )}

        {/* Footer Navigation + Shortcut Hint */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t-2 border-[#13051E]/10 dark:border-white/10">
          <div className="flex items-center gap-3">
            <button
              disabled={lockBackNavigation || currentIdx === 0}
              onClick={goPrev}
              className="px-5 py-2.5 rounded-full bg-[#F4F0F7] dark:bg-[#2B1242] text-sm font-extrabold flex items-center gap-1.5 disabled:opacity-40 neo-btn"
            >
              <ArrowLeft className="w-4 h-4" /> Câu trước
            </button>
            <span className="hidden md:inline-flex items-center gap-1 text-[11px] font-mono text-[#55505C] dark:text-slate-400">
              <Keyboard className="w-3.5 h-3.5" /> Phím tắt: 1-4 chọn • Enter tiếp • C máy tính
            </span>
          </div>

          <button
            disabled={isAdaptive && answers[currentIdx] === null}
            onClick={goNext}
            className="px-6 py-2.5 rounded-full bg-[#13051E] dark:bg-[#AF4FFD] text-white text-sm font-extrabold flex items-center gap-1.5 neo-btn disabled:opacity-40"
          >
            {currentIdx + 1 === totalCount ? 'Hoàn thành & Xem điểm' : 'Câu tiếp theo'}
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
