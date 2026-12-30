import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  BookMarked,
  BookOpen,
  Gamepad2,
  Languages,
  Layers,
  Menu,
  Moon,
  RotateCcw,
  Sun,
  Trophy,
  X,
} from 'lucide-react';
import type {
  CategoryId,
  Difficulty,
  GameHighScores,
  MockExamConfig,
  Question,
  SessionRecord,
  UserProgress,
} from './types';
import {
  clearAllProgress,
  loadProgress,
  recordGameResult,
  recordSession,
  removeMistake,
  saveProgress,
  toggleMistakeMastered,
} from './store/storage';
import {
  generateInductiveQuestions,
  generateSingleInductive,
} from './engines/inductiveGenerator';
import { generateNumberSeriesQuestions } from './engines/numberSeriesGenerator';
import {
  generateDynamicNumerical,
  getNumericalQuestions,
  STATIC_NUMERICAL_QUESTIONS,
} from './data/numericalQuestions';
import { DEDUCTIVE_QUESTIONS, getDeductiveQuestions } from './data/deductiveQuestions';
import { getVerbalQuestions, VERBAL_QUESTIONS } from './data/verbalQuestions';
import { MOCK_EXAMS } from './data/mockExams';
import { CATEGORY_META } from './engines/scoring';
import { MindPassLogo } from './components/MindPassLogo';
import { Dashboard } from './components/Dashboard';
import { MockExamsHub, PracticeHub } from './components/MockExamsHub';
import { GamesHub } from './components/GamesHub';
import { MistakeBank } from './components/MistakeBank';
import { PlaybookView } from './components/PlaybookView';
import { PracticeSession, type ActiveSessionConfig } from './components/PracticeSession';

type NavTab = 'dashboard' | 'practice' | 'mocks' | 'games' | 'mistakes' | 'playbook';

function buildQuestionsForCategory(
  category: Exclude<CategoryId, 'games'>,
  count: number,
  difficulty: 'mixed' | Difficulty
): Question[] {
  switch (category) {
    case 'inductive':
      return generateInductiveQuestions(count, difficulty);
    case 'numerical':
      return getNumericalQuestions(count, difficulty);
    case 'deductive':
      return getDeductiveQuestions(count, difficulty);
    case 'verbal':
      return getVerbalQuestions(count, difficulty);
    case 'series':
      return generateNumberSeriesQuestions(count, difficulty);
  }
}

function fetchAdaptiveQuestion(
  category: Exclude<CategoryId, 'games'>,
  difficulty: Difficulty,
  seenIds: Set<string>,
  stepIdx: number
): Question {
  if (category === 'inductive') {
    return generateSingleInductive(difficulty, stepIdx);
  }
  if (category === 'series') {
    return generateNumberSeriesQuestions(1, difficulty)[0];
  }
  const pickFromPool = (pool: Question[]): Question | null => {
    const exact = pool.filter((q) => q.difficulty === difficulty && !seenIds.has(q.id));
    if (exact.length > 0) return exact[Math.floor(Math.random() * exact.length)];
    const anyUnseen = pool.filter((q) => !seenIds.has(q.id));
    if (anyUnseen.length > 0) return anyUnseen[Math.floor(Math.random() * anyUnseen.length)];
    return null;
  };
  if (category === 'numerical') {
    return pickFromPool(STATIC_NUMERICAL_QUESTIONS) ?? generateDynamicNumerical(difficulty, stepIdx);
  }
  if (category === 'deductive') {
    return pickFromPool(DEDUCTIVE_QUESTIONS) ?? getDeductiveQuestions(1, 'mixed')[0];
  }
  return pickFromPool(VERBAL_QUESTIONS) ?? getVerbalQuestions(1, 'mixed')[0];
}

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [tab, setTab] = useState<NavTab>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSession, setActiveSession] = useState<ActiveSessionConfig | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (progress.darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
  }, [progress.darkMode]);

  const toggleDark = () => {
    setProgress((prev) => {
      const next = { ...prev, darkMode: !prev.darkMode };
      saveProgress(next);
      return next;
    });
  };

  const toggleLanguage = () => {
    setProgress((prev) => {
      const next = { ...prev, examLanguage: prev.examLanguage === 'en' ? 'vi' : 'en' } as UserProgress;
      saveProgress(next);
      return next;
    });
  };

  const handleStartModule = (
    category: Exclude<CategoryId, 'games'>,
    mode: 'practice' | 'exam',
    count: number,
    difficulty: 'mixed' | Difficulty
  ) => {
    const qs = buildQuestionsForCategory(category, count, difficulty);
    const meta = CATEGORY_META[category];
    setActiveSession({
      title: `${mode === 'practice' ? 'Luyện tập' : 'Thi tính giờ'}: ${meta.label}`,
      mode,
      category,
      questions: qs,
      durationSeconds: mode === 'exam' ? qs.length * meta.targetSeconds : undefined,
      lockBackNavigation: false,
    });
  };

  const handleStartMock = (mock: MockExamConfig) => {
    if (mock.adaptive) {
      const plan: Exclude<CategoryId, 'games'>[] = [];
      for (const sec of mock.sections) {
        for (let i = 0; i < sec.count; i++) plan.push(sec.category);
      }
      setActiveSession({
        title: mock.name,
        mode: 'mock',
        category: 'mixed',
        questions: [],
        durationSeconds: mock.durationMinutes * 60,
        lockBackNavigation: true,
        adaptive: true,
        adaptivePlan: plan,
        adaptiveFetcher: fetchAdaptiveQuestion,
        passPercentile: mock.passPercentile,
        companyBenchmark: mock.company,
      });
      return;
    }

    const allQs: Question[] = [];
    for (const sec of mock.sections) {
      allQs.push(...buildQuestionsForCategory(sec.category, sec.count, sec.difficulty));
    }
    setActiveSession({
      title: mock.name,
      mode: 'mock',
      category: 'mixed',
      questions: allQs,
      durationSeconds: mock.durationMinutes * 60,
      lockBackNavigation: mock.lockBackNavigation,
      adaptive: false,
      passPercentile: mock.passPercentile,
      companyBenchmark: mock.company,
    });
  };

  const handleRetryMistakes = (questions: Question[]) => {
    setActiveSession({
      title: 'Ôn lại câu trong Sổ Lỗi Sai',
      mode: 'practice',
      category: 'mixed',
      questions,
    });
  };

  const handleSessionComplete = (
    session: SessionRecord,
    mistakes: { question: Question; selectedIndex: number | null; timeSpentSeconds: number }[]
  ) => {
    setProgress((prev) => recordSession(prev, session, mistakes));
  };

  const handleSaveGameResult = (
    gameKey: keyof GameHighScores,
    score: number,
    accuracy: number,
    maxLevel: number,
    session: SessionRecord
  ) => {
    setProgress((prev) => recordGameResult(prev, gameKey, score, accuracy, maxLevel, session));
  };

  const handleGoToCategory = (cat: CategoryId) => {
    if (cat === 'games') {
      setTab('games');
    } else {
      handleStartModule(cat, 'practice', 6, 'mixed');
    }
  };

  const navigateTo = (next: NavTab) => {
    setTab(next);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const unmasteredCount = progress.mistakes.filter((m) => !m.mastered).length;

  const leftNav: { id: NavTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'practice', label: 'Chuyên đề', icon: Layers },
    { id: 'mocks', label: 'Thi thử', icon: Trophy },
    { id: 'games', label: 'Game P&G', icon: Gamepad2 },
  ];

  const rightNav: {
    id: NavTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }[] = [
    { id: 'mistakes', label: 'Sổ lỗi sai', icon: BookMarked, badge: unmasteredCount },
    { id: 'playbook', label: 'Cẩm nang', icon: BookOpen },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F0F7] dark:bg-[#13051E] text-[#13051E] dark:text-[#F4F0F7]">
      {/* Stormlikes-Style Top Header Bar */}
      {!activeSession && (
        <header className="sticky top-0 z-40 px-3 sm:px-6 pt-3">
          <div className="max-w-6xl mx-auto rounded-2xl bg-white dark:bg-[#1D0A2E] neo-card-sm px-3 sm:px-5 py-2.5 flex items-center justify-between gap-3">
            {/* Left Navigation Links (Desktop) */}
            <nav className="hidden lg:flex items-center gap-1.5">
              {leftNav.map((item) => {
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => navigateTo(item.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all border-2 ${
                      active
                        ? 'bg-[#13051E] text-white border-[#13051E] dark:bg-[#AF4FFD] dark:border-[#AF4FFD]'
                        : 'bg-transparent border-transparent text-[#13051E] dark:text-[#F4F0F7] hover:bg-[#F4F0F7] dark:hover:bg-[#2B1242] hover:border-[#13051E]/20'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Centered Iconic Brand Wordmark */}
            <button
              onClick={() => navigateTo('dashboard')}
              className="flex items-center gap-2 group focus:outline-none"
            >
              <MindPassLogo
                size="md"
                showWordmark
                className="transition-transform group-hover:-rotate-2"
              />
            </button>

            {/* Right Controls */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <div className="hidden lg:flex items-center gap-1.5">
                {rightNav.map((item) => {
                  const active = tab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => navigateTo(item.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all border-2 flex items-center gap-1.5 ${
                        active
                          ? 'bg-[#13051E] text-white border-[#13051E] dark:bg-[#AF4FFD] dark:border-[#AF4FFD]'
                          : 'bg-transparent border-transparent text-[#13051E] dark:text-[#F4F0F7] hover:bg-[#F4F0F7] dark:hover:bg-[#2B1242]'
                      }`}
                    >
                      {item.label}
                      {item.badge !== undefined && item.badge > 0 && (
                        <span className="px-1.5 py-0.2 rounded-full bg-[#E741F6] text-white font-mono text-[10px] font-bold border border-[#13051E]">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={toggleLanguage}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full border-2 border-[#13051E] dark:border-[#F4F0F7]/30 bg-[#F5FB3D] text-[#13051E] text-xs font-extrabold hover:bg-[#AF4FFD] hover:text-white transition-colors"
                title="Đổi ngôn ngữ đề thi: EN (Chuẩn tập đoàn đa quốc gia) / VI (Tiếng Việt)"
              >
                <Languages className="w-3.5 h-3.5" />
                {progress.examLanguage === 'en' ? 'EN' : 'VI'}
              </button>

              <button
                onClick={toggleDark}
                className="p-2 rounded-full border-2 border-[#13051E] dark:border-[#F4F0F7]/30 bg-[#F4F0F7] dark:bg-[#2B1242] hover:bg-[#F5FB3D] hover:text-[#13051E] transition-colors"
                title={progress.darkMode ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối'}
              >
                {progress.darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <button
                onClick={() => handleStartMock(MOCK_EXAMS[3])}
                className="hidden sm:inline-flex items-center gap-1 px-4 py-2 rounded-full bg-[#13051E] dark:bg-[#F5FB3D] text-white dark:text-[#13051E] text-xs font-extrabold neo-btn"
              >
                Thi nhanh <ArrowUpRight className="w-3.5 h-3.5" />
              </button>

              {/* Mobile Menu Trigger */}
              <button
                onClick={() => setMobileMenuOpen((o) => !o)}
                className="lg:hidden inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#13051E] text-white text-xs font-extrabold"
                aria-label="Mở menu"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                <span>Menu</span>
              </button>
            </div>
          </div>

          {/* Stormlikes-Style Oversized Condensed Mobile Drawer */}
          {mobileMenuOpen && (
            <div className="lg:hidden max-w-6xl mx-auto mt-2 rounded-3xl bg-white dark:bg-[#1D0A2E] neo-card p-6 space-y-5">
              <div className="flex flex-col items-center space-y-2">
                {(
                  [
                    ['dashboard', 'TỔNG QUAN'],
                    ['practice', 'LUYỆN CHUYÊN ĐỀ'],
                    ['mocks', 'THI THỬ CÔNG TY'],
                    ['games', 'GAME P&G / AON'],
                    ['mistakes', `SỔ LỖI SAI (${unmasteredCount})`],
                    ['playbook', 'CẨM NANG PASS'],
                  ] as const
                ).map(([id, label]) => (
                  <button
                    key={id}
                    onClick={() => navigateTo(id)}
                    className={`font-display text-3xl font-black uppercase tracking-tight transition-colors ${
                      tab === id
                        ? 'text-[#AF4FFD]'
                        : 'text-[#13051E] dark:text-white hover:text-[#E741F6]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="flex justify-center gap-3 pt-3 border-t-2 border-[#13051E]/10 dark:border-white/10">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleStartMock(MOCK_EXAMS[3]);
                  }}
                  className="px-5 py-2.5 rounded-full bg-[#13051E] text-white font-extrabold text-xs neo-btn"
                >
                  Khởi động 10 phút ↗
                </button>
                <button
                  onClick={() => {
                    if (window.confirm('Xóa toàn bộ lịch sử luyện tập và đặt lại dữ liệu từ đầu?')) {
                      setProgress(clearAllProgress());
                      setMobileMenuOpen(false);
                    }
                  }}
                  className="px-4 py-2.5 rounded-full bg-[#F4F0F7] dark:bg-[#2B1242] border-2 border-[#13051E] text-xs font-bold flex items-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Đặt lại
                </button>
              </div>
            </div>
          )}
        </header>
      )}

      {/* Main Content */}
      <main className="flex-1 px-3 sm:px-6 py-5 sm:py-7">
        <div className="max-w-6xl mx-auto">
          {activeSession ? (
            <PracticeSession
              config={activeSession}
              examLanguage={progress.examLanguage}
              onToggleLanguage={toggleLanguage}
              onExit={() => setActiveSession(null)}
              onComplete={handleSessionComplete}
            />
          ) : (
            <>
              {tab === 'dashboard' && (
                <Dashboard
                  progress={progress}
                  onStartQuickWarmup={() => handleStartMock(MOCK_EXAMS[3])}
                  onStartSHLMock={() => handleStartMock(MOCK_EXAMS[0])}
                  onGoToCategory={handleGoToCategory}
                  onNavigate={navigateTo}
                />
              )}
              {tab === 'practice' && <PracticeHub onStartModule={handleStartModule} />}
              {tab === 'mocks' && <MockExamsHub onStartMock={handleStartMock} />}
              {tab === 'games' && (
                <GamesHub
                  highScores={progress.gameScores}
                  onSaveGameResult={handleSaveGameResult}
                />
              )}
              {tab === 'mistakes' && (
                <MistakeBank
                  mistakes={progress.mistakes}
                  onToggleMastered={(id) => setProgress((p) => toggleMistakeMastered(p, id))}
                  onRemove={(id) => setProgress((p) => removeMistake(p, id))}
                  onRetryMistakes={handleRetryMistakes}
                />
              )}
              {tab === 'playbook' && <PlaybookView />}
            </>
          )}
        </div>
      </main>

      {/* Compact Footer */}
      {!activeSession && (
        <footer className="px-4 py-6 mt-4">
          <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs text-[#55505C] dark:text-slate-400 border-t-2 border-[#13051E]/10 dark:border-white/10 pt-5">
            <div className="flex items-center gap-2 font-bold text-[#13051E] dark:text-white">
              <MindPassLogo size="sm" />
              <span>mindpass IQ</span>
              <span className="font-normal text-[#55505C] dark:text-slate-400">
                — Luyện thi tư duy chuẩn SHL • P&G Aon • Big 4 • Shopee & Grab
              </span>
            </div>
            <button
              onClick={() => {
                if (window.confirm('Xóa toàn bộ lịch sử luyện tập và đặt lại dữ liệu từ đầu?')) {
                  setProgress(clearAllProgress());
                }
              }}
              className="inline-flex items-center gap-1 font-semibold hover:text-[#FF5400]"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Đặt lại toàn bộ tiến độ
            </button>
          </div>
        </footer>
      )}
    </div>
  );
}
