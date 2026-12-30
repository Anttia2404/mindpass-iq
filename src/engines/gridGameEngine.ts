export interface SymmetryCheckItem {
  leftGrid: boolean[]; // 9 cells (3x3)
  rightGrid: boolean[]; // 9 cells (3x3)
  isSymmetric: boolean;
}

export interface GridMemoryRound {
  id: string;
  level: number;
  gridSize: number; // 4 for 4x4, 5 for 5x5
  targetDots: number[]; // indices 0..(gridSize*gridSize - 1)
  distractors: SymmetryCheckItem[];
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function mirrorHorizontal3x3(grid: boolean[]): boolean[] {
  const out = new Array<boolean>(9).fill(false);
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      out[r * 3 + (2 - c)] = grid[r * 3 + c];
    }
  }
  return out;
}

function generateSymmetryCheck(): SymmetryCheckItem {
  // Generate asymmetric 3x3 pattern with 4 filled cells
  let left = new Array<boolean>(9).fill(false);
  const picks = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, 4);
  for (const p of picks) left[p] = true;

  const isSymmetric = Math.random() > 0.5;
  let right = mirrorHorizontal3x3(left);

  if (!isSymmetric) {
    // Flip 1 cell on right so it's definitely NOT a mirror
    const onIndices = right.map((v, i) => (v ? i : -1)).filter((i) => i >= 0);
    const offIndices = right.map((v, i) => (!v ? i : -1)).filter((i) => i >= 0);
    const removeIdx = onIndices[Math.floor(Math.random() * onIndices.length)];
    const addIdx = offIndices[Math.floor(Math.random() * offIndices.length)];
    right[removeIdx] = false;
    right[addIdx] = true;
    // Double check not accidentally equal to mirror
    const mirror = mirrorHorizontal3x3(left);
    if (right.every((v, i) => v === mirror[i])) {
      right[0] = !right[0];
    }
  }

  return { leftGrid: left, rightGrid: right, isSymmetric };
}

export function generateGridRound(level: number): GridMemoryRound {
  const gridSize = level >= 4 ? 5 : 4;
  const totalCells = gridSize * gridSize;
  const dotCount = Math.min(6, 2 + level); // L1: 3 dots, L2: 4, L3: 5, L4+: 6
  const indices = Array.from({ length: totalCells }, (_, i) => i);
  const targetDots = shuffle(indices).slice(0, dotCount).sort((a, b) => a - b);

  const distractorCount = level <= 2 ? 2 : 3;
  const distractors: SymmetryCheckItem[] = [];
  for (let i = 0; i < distractorCount; i++) {
    distractors.push(generateSymmetryCheck());
  }

  return {
    id: `grd_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    level,
    gridSize,
    targetDots,
    distractors,
  };
}
