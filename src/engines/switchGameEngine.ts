export type SwitchSymbol = 'circle' | 'triangle' | 'square' | 'diamond';

export interface SwitchLayer {
  code: number[]; // 1-indexed permutation of [1,2,3,4], e.g. [3,1,4,2]
  hidden: boolean;
}

export interface SwitchPuzzle {
  id: string;
  level: number;
  input: SwitchSymbol[];
  layers: SwitchLayer[];
  output: SwitchSymbol[];
  correctCode: string; // e.g. "3142"
  options: string[];
  hint: string;
}

const SYMBOLS: SwitchSymbol[] = ['circle', 'triangle', 'square', 'diamond'];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Applies permutation code (1-indexed) to a 4-item sequence.
 * Convention (authentic P&G / Aon):
 * code = [3, 1, 4, 2] means new[0] = old[2], new[1] = old[0], new[2] = old[3], new[3] = old[1].
 */
export function applySwitch<T>(seq: T[], code: number[]): T[] {
  return code.map((pos1Based) => seq[pos1Based - 1]);
}

function randomNonIdentityCode(): number[] {
  let perm = shuffle([1, 2, 3, 4]);
  while (perm.every((v, i) => v === i + 1)) {
    perm = shuffle([1, 2, 3, 4]);
  }
  return perm;
}

function codeToString(code: number[]): string {
  return code.join('');
}

function buildCloseDistractors(correct: number[]): string[] {
  const correctStr = codeToString(correct);
  const set = new Set<string>([correctStr]);

  // Swap 2 adjacent or non-adjacent digits for realistic close distractors
  const swapPairs: [number, number][] = [
    [0, 1],
    [1, 2],
    [2, 3],
    [0, 2],
    [1, 3],
    [0, 3],
  ];
  for (const [a, b] of shuffle(swapPairs)) {
    const copy = [...correct];
    [copy[a], copy[b]] = [copy[b], copy[a]];
    const s = codeToString(copy);
    if (s !== correctStr) set.add(s);
    if (set.size === 4) break;
  }

  // Also include inverse permutation as classic trap if space
  while (set.size < 4) {
    set.add(codeToString(randomNonIdentityCode()));
  }

  return shuffle(Array.from(set).slice(0, 4));
}

export function generateSwitchPuzzle(level: number): SwitchPuzzle {
  const input = shuffle(SYMBOLS);
  const numLayers = level <= 3 ? 1 : level <= 7 ? 2 : 3;

  const layers: SwitchLayer[] = [];
  for (let i = 0; i < numLayers; i++) {
    layers.push({ code: randomNonIdentityCode(), hidden: false });
  }

  // Pick which layer is hidden
  const hiddenIndex =
    numLayers === 1 ? 0 : numLayers === 2 ? (level % 2 === 0 ? 1 : 0) : 1;
  layers[hiddenIndex].hidden = true;

  let current = [...input];
  for (const layer of layers) {
    current = applySwitch(current, layer.code);
  }
  const output = current;
  const hiddenCode = layers[hiddenIndex].code;
  const correctCode = codeToString(hiddenCode);
  const options = buildCloseDistractors(hiddenCode);

  const hint =
    numLayers === 1
      ? `Vị trí 1 ở đầu ra đến từ vị trí #${hiddenCode[0]} ở đầu vào → mã bắt đầu bằng chữ số ${hiddenCode[0]}.`
      : `Theo dõi từng ký hiệu đi qua tầng đã biết trước, sau đó kiểm tra vị trí 1 ở đầu ra tầng dấu (?) đến từ vị trí #${hiddenCode[0]}.`;

  return {
    id: `sw_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    level,
    input,
    layers,
    output,
    correctCode,
    options,
    hint,
  };
}
