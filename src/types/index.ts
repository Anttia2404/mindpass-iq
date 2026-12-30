export type CategoryId =
  | 'inductive'
  | 'numerical'
  | 'deductive'
  | 'verbal'
  | 'series'
  | 'games';

export type Difficulty = 'easy' | 'medium' | 'hard';
export type ExamLanguage = 'en' | 'vi';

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
  rotation: number;
  size?: 'sm' | 'md' | 'lg';
  color?: 'primary' | 'secondary' | 'accent' | 'neutral';
  position?: number | 'center';
}

export interface VisualCell {
  elements: CellElement[];
  dots?: number;
  showSubGrid?: boolean;
  cornerDot?: number;
  handAngle?: number;
  secondHandAngle?: number;
  /** Optional 3x3 boolean matrix for XOR / Superposition Raven's & SHL Hard matrices */
  xorGrid?: boolean[];
}

export interface VisualQuestionData {
  kind: 'matrix3x3' | 'sequence' | 'oddOneOut';
  cells: VisualCell[];
  optionCells: VisualCell[];
}

export interface TableData {
  title: string;
  unit?: string;
  footnote?: string;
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
  subTypeEn?: string;
  caseletId?: string;
  caseletLabel?: string;
  caseletLabelEn?: string;
  difficulty: Difficulty;
  companyTags: string[];
  recommendedSeconds: number;
  prompt: string;
  promptEn?: string;
  passage?: string;
  passageEn?: string;
  table?: TableData;
  tableEn?: TableData;
  chart?: ChartData;
  chartEn?: ChartData;
  visual?: VisualQuestionData;
  options: string[];
  optionsEn?: string[];
  correctIndex: number;
  hint: string;
  explanation: string;
  proTip: string;
  /** Optional English corporate vocabulary cheat notes shown in explanation */
  vocabNotes?: string[];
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
  adaptive?: boolean;
  totalQuestions: number;
  correctCount: number;
  accuracy: number;
  avgSecondsPerQuestion: number;
  totalSeconds: number;
  estimatedPercentile: number;
  companyBenchmark?: string;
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
  lastActiveDate: string | null;
  darkMode: boolean;
  examLanguage: ExamLanguage;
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
  adaptive: boolean;
  allowCalculator: boolean;
  sections: {
    category: Exclude<CategoryId, 'games'>;
    count: number;
    difficulty: 'mixed' | Difficulty;
  }[];
  realWorldNotes: string[];
}
