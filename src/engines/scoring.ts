import type { CategoryId, UserProgress } from '../types';

export interface CompanyReadiness {
  name: string;
  role: string;
  requiredPercentile: number;
  currentPercentile: number;
  status: 'ready' | 'close' | 'needs_work';
  keyModules: CategoryId[];
}

export interface CategoryStat {
  category: CategoryId;
  label: string;
  shortLabel: string;
  accuracy: number;
  avgSeconds: number;
  totalAttempted: number;
  percentile: number;
}

export const CATEGORY_META: Record<
  CategoryId,
  { label: string; shortLabel: string; targetSeconds: number; description: string }
> = {
  inductive: {
    label: 'Tư duy Hình ảnh & Ma trận',
    shortLabel: 'Hình ảnh',
    targetSeconds: 55,
    description: 'Ma trận 3×3, chuỗi hình xoay, dịch chuyển lưới (SHL / Raven’s)',
  },
  numerical: {
    label: 'Số liệu & Biểu đồ Doanh nghiệp',
    shortLabel: 'Số liệu',
    targetSeconds: 70,
    description: 'Phân tích bảng tài chính, tỷ trọng, tăng trưởng YoY, tỷ giá',
  },
  deductive: {
    label: 'Logic Suy luận & Ràng buộc',
    shortLabel: 'Logic',
    targetSeconds: 65,
    description: 'Xếp lịch, ràng buộc điều kiện, tam đoạn luận, phản chứng',
  },
  verbal: {
    label: 'Đọc hiểu Phản biện (T/F/CS)',
    shortLabel: 'Đọc hiểu',
    targetSeconds: 55,
    description: 'Phân biệt Đúng / Sai / Không đủ dữ kiện chuẩn SHL & Big 4',
  },
  series: {
    label: 'Dãy số & Quy luật Tốc độ',
    shortLabel: 'Dãy số',
    targetSeconds: 45,
    description: 'Dãy bậc 2, xen kẽ, chính phương, Fibonacci, quy luật chữ cái',
  },
  games: {
    label: 'Game Tư duy (P&G / Aon)',
    shortLabel: 'Game P&G',
    targetSeconds: 20,
    description: 'Switch Challenge, Digit Challenge, Grid Working Memory',
  },
};

/**
 * Estimates a realistic corporate normative percentile (1..99)
 * combining accuracy AND speed relative to target benchmark time.
 */
export function estimatePercentile(
  accuracyPct: number,
  avgSeconds: number,
  targetSeconds: number
): number {
  if (accuracyPct <= 0) return 5;
  // Base score from accuracy (0..100 -> 10..94)
  const accFactor = Math.min(100, Math.max(0, accuracyPct));
  // Speed modifier: faster than target gives up to +7, slower penalizes up to -12
  const speedRatio = targetSeconds > 0 ? avgSeconds / targetSeconds : 1;
  let speedMod = 0;
  if (speedRatio <= 0.75) speedMod = 7;
  else if (speedRatio <= 1.0) speedMod = (1 - speedRatio) * 28;
  else if (speedRatio <= 1.5) speedMod = -(speedRatio - 1) * 18;
  else speedMod = -12;

  // S-curve mapping to resemble real SHL normative distribution
  const raw = accFactor * 0.92 + speedMod;
  return Math.max(5, Math.min(99, Math.round(raw)));
}

export function computeCategoryStats(progress: UserProgress): CategoryStat[] {
  const categories: CategoryId[] = [
    'inductive',
    'numerical',
    'deductive',
    'verbal',
    'series',
    'games',
  ];

  return categories.map((cat) => {
    const meta = CATEGORY_META[cat];
    let totalQ = 0;
    let totalCorrect = 0;
    let weightedTime = 0;

    for (const s of progress.sessions) {
      if (s.category === cat) {
        totalQ += s.totalQuestions;
        totalCorrect += s.correctCount;
        weightedTime += s.avgSecondsPerQuestion * s.totalQuestions;
      } else if (s.breakdown && s.breakdown[cat]) {
        const b = s.breakdown[cat]!;
        totalQ += b.total;
        totalCorrect += b.correct;
        weightedTime += b.avgSec * b.total;
      }
    }

    const accuracy = totalQ > 0 ? Math.round((totalCorrect / totalQ) * 100) : 0;
    const avgSeconds = totalQ > 0 ? Math.round(weightedTime / totalQ) : 0;
    const percentile =
      totalQ > 0 ? estimatePercentile(accuracy, avgSeconds, meta.targetSeconds) : 0;

    return {
      category: cat,
      label: meta.label,
      shortLabel: meta.shortLabel,
      accuracy,
      avgSeconds,
      totalAttempted: totalQ,
      percentile,
    };
  });
}

export function computeCompanyReadiness(stats: CategoryStat[]): CompanyReadiness[] {
  const byCat = Object.fromEntries(stats.map((s) => [s.category, s])) as Record<
    CategoryId,
    CategoryStat
  >;

  const avgFor = (cats: CategoryId[]): number => {
    const active = cats.map((c) => byCat[c]).filter((s) => s.totalAttempted > 0);
    if (active.length === 0) return 0;
    // Slight penalty if candidate hasn't practiced all required categories
    const raw = active.reduce((acc, s) => acc + s.percentile, 0) / active.length;
    const coverage = active.length / cats.length;
    return Math.round(raw * (0.65 + 0.35 * coverage));
  };

  const companies: {
    name: string;
    role: string;
    req: number;
    cats: CategoryId[];
  }[] = [
    {
      name: 'Big 4 (PwC, Deloitte, EY, KPMG)',
      role: 'Audit / Advisory / Graduate',
      req: 70,
      cats: ['numerical', 'verbal', 'inductive'],
    },
    {
      name: 'Shopee / Grab / VNG',
      role: 'MT / Business Analyst / Tech',
      req: 75,
      cats: ['numerical', 'deductive', 'series', 'inductive'],
    },
    {
      name: 'P&G / Unilever / FMCG',
      role: 'Management Trainee (Aon / SHL)',
      req: 78,
      cats: ['games', 'inductive', 'numerical'],
    },
    {
      name: 'McKinsey / BCG / Bain',
      role: 'Business Analyst / Associate',
      req: 85,
      cats: ['numerical', 'deductive', 'verbal', 'inductive'],
    },
  ];

  return companies.map((c) => {
    const current = avgFor(c.cats);
    const status =
      current >= c.req ? 'ready' : current >= c.req - 12 && current > 0 ? 'close' : 'needs_work';
    return {
      name: c.name,
      role: c.role,
      requiredPercentile: c.req,
      currentPercentile: current,
      status,
      keyModules: c.cats,
    };
  });
}

export function getSmartRecommendation(stats: CategoryStat[]): {
  category: CategoryId;
  reason: string;
} {
  const unpracticed = stats.find((s) => s.totalAttempted === 0);
  if (unpracticed) {
    return {
      category: unpracticed.category,
      reason: `Bạn chưa có dữ liệu ở mảng "${unpracticed.label}". Hãy làm nhanh 1 bài để hệ thống đo chuẩn phân vị!`,
    };
  }
  const weakest = [...stats].sort((a, b) => a.percentile - b.percentile)[0];
  return {
    category: weakest.category,
    reason: `"${weakest.label}" đang là điểm yếu nhất (phân vị ${weakest.percentile}%, chính xác ${weakest.accuracy}%). Cải thiện mảng này sẽ kéo tỷ lệ pass lên nhanh nhất.`,
  };
}
