export type CategoryId =
  | 'inductive'
  | 'numerical'
  | 'deductive'
  | 'verbal'
  | 'series'
  | 'games';

export type Difficulty = 'easy' | 'medium' | 'hard';

export type ShapeType =
  | 'circle'
  | 'square'
  | 'triangle'
  | 'diamond'
  | 'pentagon'
  | 'hexagon'
  | 'cross'
  | 'arrow'
  | 'star';

export type FillType = 'outline' | 'striped' | 'solid' | 'tinted';

export interface CellElement {
  shape: ShapeType;
  fill: FillType;
  rotation: number; // degrees
  size?: 'sm' | 'md' | 'lg';
  color?: 'primary' | 'secondary' | 'accent' | 'neutral';
  /** 0..8 position in 3x3 subgrid, or 'center' */
  position?: number | 'center';
}

export interface VisualCell {
  elements: CellElement[];
  /** Optional dots arranged cleanly */
  dots?: number;
  /** Optional background grid lines for movement puzzles */
  showSubGrid?: boolean;
  /** Optional corner marker position 0..3 (TL, TR, BR, BL) */
  cornerDot?: number;
  /** Optional inner line / arrow angle */
  handAngle?: number;
  secondHandAngle?: number;
}

export interface VisualQuestionData {
  kind: 'matrix3x3' | 'sequence' | 'oddOneOut';
  /** For matrix3x3: 8 cells (index 8 is '?'); For sequence: 4-5 cells; For oddOneOut: empty (options ARE the figures) */
  cells: VisualCell[];
  optionCells: VisualCell[];
}

export interface TableData {
  title: string;
  unit?: string;
  headers: string[];
  rows: (string | number)[][];
}

export interface ChartSeries {
  name: string;
  color: string;
  values: number[];
}

export interface ChartData {
  type: 'bar' | 'groupedBar' | 'line';
  title: string;
  unit: string;
  labels: string[];
  series: ChartSeries[];
}

export interface Question {
  id: string;
  category: Exclude<CategoryId, 'games'>;
  subType: string;
  difficulty: Difficulty;
  companyTags: string[];
  recommendedSeconds: number;
  prompt: string;
  passage?: string;
  table?: TableData;
  chart?: ChartData;
  visual?: VisualQuestionData;
  options: string[];
  correctIndex: number;
  hint: string;
  explanation: string;
  proTip: string;
}

export interface QuestionResult {
  question: Question;
  selectedIndex: number | null;
  isCorrect: boolean;
  timeSpentSeconds: number;
}

export interface SessionRecord {
  id: string;
  timestamp: number;
  title: string;
  mode: 'practice' | 'exam' | 'mock' | 'game';
  category: CategoryId | 'mixed';
  totalQuestions: number;
  correctCount: number;
  accuracy: number; // 0-100
  avgSecondsPerQuestion: number;
  totalSeconds: number;
  estimatedPercentile: number;
  companyBenchmark?: string;
  /** Per-category breakdown if mixed */
  breakdown?: Partial<Record<CategoryId, { correct: number; total: number; avgSec: number }>>;
}

export interface MistakeEntry {
  id: string;
  question: Question;
  selectedIndex: number | null;
  savedAt: number;
  timeSpentSeconds: number;
  mastered: boolean;
}

export interface GameHighScores {
  switchChallenge: { bestScore: number; bestAccuracy: number; maxLevel: number; plays: number };
  digitChallenge: { bestScore: number; bestAccuracy: number; maxLevel: number; plays: number };
  gridMemory: { bestScore: number; bestAccuracy: number; maxLevel: number; plays: number };
}

export interface UserProgress {
  sessions: SessionRecord[];
  mistakes: MistakeEntry[];
  gameScores: GameHighScores;
  streakDays: number;
  lastActiveDate: string | null; // YYYY-MM-DD
  darkMode: boolean;
}

export interface MockExamConfig {
  id: string;
  name: string;
  company: string;
  badge: string;
  description: string;
  durationMinutes: number;
  passPercentile: number;
  lockBackNavigation: boolean;
  allowCalculator: boolean;
  sections: {
    category: Exclude<CategoryId, 'games'>;
    count: number;
    difficulty: 'mixed' | Difficulty;
  }[];
  realWorldNotes: string[];
}
