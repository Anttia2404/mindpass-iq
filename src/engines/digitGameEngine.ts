export type DigitTemplateKind =
  | 'mul_add' // [0] × [1] + [2] = target
  | 'mul_sub' // [0] × [1] - [2] = target
  | 'paren_add_mul' // ([0] + [1]) × [2] = target
  | 'mul_add_sub' // [0] × [1] + [2] - [3] = target
  | 'two_mul_add'; // [0] × [1] + [2] × [3] = target

export interface DigitPuzzle {
  id: string;
  level: number;
  kind: DigitTemplateKind;
  slotCount: number;
  target: number;
  sampleSolution: number[];
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function evaluateDigitSlots(kind: DigitTemplateKind, slots: (number | null)[]): number | null {
  if (slots.some((s) => s === null)) return null;
  const v = slots as number[];
  switch (kind) {
    case 'mul_add':
      return v[0] * v[1] + v[2];
    case 'mul_sub':
      return v[0] * v[1] - v[2];
    case 'paren_add_mul':
      return (v[0] + v[1]) * v[2];
    case 'mul_add_sub':
      return v[0] * v[1] + v[2] - v[3];
    case 'two_mul_add':
      return v[0] * v[1] + v[2] * v[3];
  }
}

export function formatDigitFormula(kind: DigitTemplateKind, sample: number[]): string {
  switch (kind) {
    case 'mul_add':
      return `${sample[0]} × ${sample[1]} + ${sample[2]}`;
    case 'mul_sub':
      return `${sample[0]} × ${sample[1]} − ${sample[2]}`;
    case 'paren_add_mul':
      return `(${sample[0]} + ${sample[1]}) × ${sample[2]}`;
    case 'mul_add_sub':
      return `${sample[0]} × ${sample[1]} + ${sample[2]} − ${sample[3]}`;
    case 'two_mul_add':
      return `${sample[0]} × ${sample[1]} + ${sample[2]} × ${sample[3]}`;
  }
}

export function generateDigitPuzzle(level: number): DigitPuzzle {
  const easyKinds: DigitTemplateKind[] = ['mul_add', 'mul_sub'];
  const midKinds: DigitTemplateKind[] = ['paren_add_mul', 'mul_add', 'mul_sub', 'mul_add_sub'];
  const hardKinds: DigitTemplateKind[] = ['mul_add_sub', 'two_mul_add', 'paren_add_mul'];

  const pool = level <= 2 ? easyKinds : level <= 5 ? midKinds : hardKinds;
  const kind = pool[Math.floor(Math.random() * pool.length)];
  const slotCount = kind === 'mul_add_sub' || kind === 'two_mul_add' ? 4 : 3;

  // Pick unique digits from 1..9 (avoid 1 in multiplication too often for better challenge)
  let chosen: number[] = [];
  let target = 0;
  for (let tries = 0; tries < 25; tries++) {
    const digits = shuffle([2, 3, 4, 5, 6, 7, 8, 9, 1]);
    chosen = digits.slice(0, slotCount);
    const val = evaluateDigitSlots(kind, chosen);
    if (val !== null && val >= 10 && val <= 95) {
      target = val;
      break;
    }
  }

  return {
    id: `dig_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    level,
    kind,
    slotCount,
    target,
    sampleSolution: chosen,
  };
}
