import type {
  GameHighScores,
  MistakeEntry,
  Question,
  SessionRecord,
  UserProgress,
} from '../types';

const STORAGE_KEY = 'mindpass_iq_progress_v1';

const DEFAULT_GAME_SCORES: GameHighScores = {
  switchChallenge: { bestScore: 0, bestAccuracy: 0, maxLevel: 0, plays: 0 },
  digitChallenge: { bestScore: 0, bestAccuracy: 0, maxLevel: 0, plays: 0 },
  gridMemory: { bestScore: 0, bestAccuracy: 0, maxLevel: 0, plays: 0 },
};

export function getDefaultProgress(): UserProgress {
  return {
    sessions: [],
    mistakes: [],
    gameScores: { ...DEFAULT_GAME_SCORES },
    streakDays: 0,
    lastActiveDate: null,
    darkMode: false,
    examLanguage: 'en',
  };
}

export function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      sessions: Array.isArray(parsed.sessions) ? parsed.sessions : [],
      mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : [],
      gameScores: {
        switchChallenge: {
          ...DEFAULT_GAME_SCORES.switchChallenge,
          ...(parsed.gameScores?.switchChallenge ?? {}),
        },
        digitChallenge: {
          ...DEFAULT_GAME_SCORES.digitChallenge,
          ...(parsed.gameScores?.digitChallenge ?? {}),
        },
        gridMemory: {
          ...DEFAULT_GAME_SCORES.gridMemory,
          ...(parsed.gameScores?.gridMemory ?? {}),
        },
      },
      streakDays: typeof parsed.streakDays === 'number' ? parsed.streakDays : 0,
      lastActiveDate: parsed.lastActiveDate ?? null,
      darkMode: Boolean(parsed.darkMode),
      examLanguage: parsed.examLanguage === 'vi' ? 'vi' : 'en',
    };
  } catch {
    return getDefaultProgress();
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore storage quota errors
  }
}

function getTodayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(
    d.getDate()
  ).padStart(2, '0')}`;
}

function updateStreak(progress: UserProgress): { streakDays: number; lastActiveDate: string } {
  const today = getTodayKey();
  if (progress.lastActiveDate === today) {
    return { streakDays: Math.max(1, progress.streakDays), lastActiveDate: today };
  }
  if (!progress.lastActiveDate) {
    return { streakDays: 1, lastActiveDate: today };
  }
  const prev = new Date(progress.lastActiveDate + 'T00:00:00');
  const curr = new Date(today + 'T00:00:00');
  const diffDays = Math.round((curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays === 1) {
    return { streakDays: progress.streakDays + 1, lastActiveDate: today };
  }
  return { streakDays: 1, lastActiveDate: today };
}

export function recordSession(
  progress: UserProgress,
  session: SessionRecord,
  newMistakes: { question: Question; selectedIndex: number | null; timeSpentSeconds: number }[]
): UserProgress {
  const streak = updateStreak(progress);

  const existingMap = new Map<string, MistakeEntry>();
  for (const m of progress.mistakes) {
    existingMap.set(m.question.id, m);
  }
  for (const item of newMistakes) {
    existingMap.set(item.question.id, {
      id: `${item.question.id}_${Date.now()}`,
      question: item.question,
      selectedIndex: item.selectedIndex,
      savedAt: Date.now(),
      timeSpentSeconds: item.timeSpentSeconds,
      mastered: false,
    });
  }

  const mergedMistakes = Array.from(existingMap.values())
    .sort((a, b) => b.savedAt - a.savedAt)
    .slice(0, 150);

  const updated: UserProgress = {
    ...progress,
    ...streak,
    sessions: [session, ...progress.sessions].slice(0, 100),
    mistakes: mergedMistakes,
  };
  saveProgress(updated);
  return updated;
}

export function recordGameResult(
  progress: UserProgress,
  gameKey: keyof GameHighScores,
  score: number,
  accuracy: number,
  maxLevel: number,
  session: SessionRecord
): UserProgress {
  const streak = updateStreak(progress);
  const current = progress.gameScores[gameKey];
  const updated: UserProgress = {
    ...progress,
    ...streak,
    sessions: [session, ...progress.sessions].slice(0, 100),
    gameScores: {
      ...progress.gameScores,
      [gameKey]: {
        bestScore: Math.max(current.bestScore, score),
        bestAccuracy: Math.max(current.bestAccuracy, accuracy),
        maxLevel: Math.max(current.maxLevel, maxLevel),
        plays: current.plays + 1,
      },
    },
  };
  saveProgress(updated);
  return updated;
}

export function toggleMistakeMastered(progress: UserProgress, mistakeId: string): UserProgress {
  const updated: UserProgress = {
    ...progress,
    mistakes: progress.mistakes.map((m) =>
      m.id === mistakeId ? { ...m, mastered: !m.mastered } : m
    ),
  };
  saveProgress(updated);
  return updated;
}

export function removeMistake(progress: UserProgress, mistakeId: string): UserProgress {
  const updated: UserProgress = {
    ...progress,
    mistakes: progress.mistakes.filter((m) => m.id !== mistakeId),
  };
  saveProgress(updated);
  return updated;
}

export function clearAllProgress(): UserProgress {
  const fresh = getDefaultProgress();
  saveProgress(fresh);
  return fresh;
}
