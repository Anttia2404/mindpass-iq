import type {
  Difficulty,
  FillType,
  Question,
  ShapeType,
  VisualCell,
} from '../types';

const SHAPE_LABELS: Record<ShapeType, string> = {
  circle: 'Hình tròn',
  square: 'Hình vuông',
  triangle: 'Tam giác',
  diamond: 'Hình thoi',
  pentagon: 'Ngũ giác',
  hexagon: 'Lục giác',
  cross: 'Chữ thập',
  arrow: 'Mũi tên',
  star: 'Ngôi sao',
};

const FILL_LABELS: Record<FillType, string> = {
  outline: 'rỗng (viền)',
  tinted: 'tô nhạt',
  striped: 'kẻ sọc',
  solid: 'tô đặc',
};

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function cellSignature(cell: VisualCell): string {
  return JSON.stringify({
    e: cell.elements.map((el) => ({
      s: el.shape,
      f: el.fill,
      r: ((el.rotation % 360) + 360) % 360,
      p: el.position ?? 'center',
      c: el.color ?? 'primary',
      sz: el.size ?? 'md',
    })),
    d: cell.dots ?? 0,
    cd: cell.cornerDot ?? -1,
    ha: cell.handAngle !== undefined ? ((cell.handAngle % 360) + 360) % 360 : -1,
    sha: cell.secondHandAngle !== undefined ? ((cell.secondHandAngle % 360) + 360) % 360 : -1,
    xg: cell.xorGrid ?? null,
  });
}

function makeUniqueOptions(
  correct: VisualCell,
  candidates: VisualCell[]
): { optionCells: VisualCell[]; correctIndex: number } {
  const seen = new Set<string>([cellSignature(correct)]);
  const distractors: VisualCell[] = [];
  for (const c of candidates) {
    const sig = cellSignature(c);
    if (!seen.has(sig)) {
      seen.add(sig);
      distractors.push(c);
      if (distractors.length === 3) break;
    }
  }

  const fallbackShapes: ShapeType[] = ['circle', 'square', 'triangle', 'diamond', 'hexagon', 'star'];
  const fallbackFills: FillType[] = ['outline', 'striped', 'solid', 'tinted'];
  let guard = 0;
  while (distractors.length < 3 && guard < 30) {
    guard++;
    if (correct.xorGrid) {
      const flipped = [...correct.xorGrid];
      flipped[guard % 9] = !flipped[guard % 9];
      const mutated: VisualCell = { elements: [], xorGrid: flipped };
      const sig = cellSignature(mutated);
      if (!seen.has(sig)) {
        seen.add(sig);
        distractors.push(mutated);
      }
      continue;
    }
    const mutated: VisualCell = {
      ...correct,
      elements: correct.elements.map((el, idx) =>
        idx === 0
          ? {
              ...el,
              shape: fallbackShapes[(guard + idx) % fallbackShapes.length],
              fill: fallbackFills[guard % fallbackFills.length],
              rotation: (el.rotation + 90 * guard) % 360,
            }
          : el
      ),
      cornerDot: correct.cornerDot !== undefined ? (correct.cornerDot + guard) % 4 : undefined,
      handAngle: correct.handAngle !== undefined ? (correct.handAngle + 45 * guard) % 360 : undefined,
    };
    const sig = cellSignature(mutated);
    if (!seen.has(sig)) {
      seen.add(sig);
      distractors.push(mutated);
    }
  }

  const all = shuffle([
    { cell: correct, isCorrect: true },
    ...distractors.slice(0, 3).map((cell) => ({ cell, isCorrect: false })),
  ]);

  return {
    optionCells: all.map((x) => x.cell),
    correctIndex: all.findIndex((x) => x.isCorrect),
  };
}

/** Pattern 1: 3x3 Latin Square (Shape + Fill + Corner/Dots) */
function genLatinMatrix(difficulty: Difficulty, seedIdx: number): Question {
  const shapePool: ShapeType[] = shuffle<ShapeType>([
    'circle',
    'square',
    'triangle',
    'diamond',
    'pentagon',
    'hexagon',
    'star',
  ]).slice(0, 3);
  const fillPool: FillType[] = shuffle<FillType>(['outline', 'striped', 'solid']);
  const useCornerDot = difficulty !== 'easy';
  const dotShift = pick([1, 3]);

  const cells: VisualCell[] = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const shape = shapePool[(r + c) % 3];
      const fill = fillPool[(r * 2 + c) % 3];
      const cell: VisualCell = {
        elements: [{ shape, fill, rotation: 0, size: 'lg', color: 'primary' }],
      };
      if (useCornerDot) cell.cornerDot = (r + c * dotShift) % 4;
      if (difficulty === 'hard') cell.dots = ((r + c) % 3) + 1;
      cells.push(cell);
    }
  }

  const correct = cells[8];
  const distractors: VisualCell[] = [
    { ...correct, elements: [{ ...correct.elements[0], shape: shapePool[0] }] },
    { ...correct, elements: [{ ...correct.elements[0], fill: fillPool[1] }] },
    {
      ...correct,
      cornerDot: useCornerDot ? ((correct.cornerDot ?? 0) + 1) % 4 : undefined,
      elements: [{ ...correct.elements[0], fill: fillPool[0], shape: shapePool[1] }],
      dots: difficulty === 'hard' ? ((correct.dots ?? 1) % 3) + 1 : undefined,
    },
    {
      ...correct,
      cornerDot: useCornerDot ? ((correct.cornerDot ?? 0) + 2) % 4 : undefined,
      dots: difficulty === 'hard' ? (((correct.dots ?? 1) + 1) % 3) + 1 : undefined,
    },
  ];

  const { optionCells, correctIndex } = makeUniqueOptions(correct, distractors);
  const s = correct.elements[0];
  const cornerNames = ['trên-trái', 'trên-phải', 'dưới-phải', 'dưới-trái'];

  const rules: string[] = [
    `• Quy luật Hình dạng (Ma trận Latin): Mỗi hàng và cột chứa đủ 3 hình (${shapePool.map((x) => SHAPE_LABELS[x]).join(', ')}) → Ô '?' là **${SHAPE_LABELS[s.shape]}**.`,
    `• Quy luật Tô màu: Mỗi hàng chứa đủ 3 trạng thái (${fillPool.map((x) => FILL_LABELS[x]).join(', ')}) → Ô '?' phải **${FILL_LABELS[s.fill]}**.`,
  ];
  if (useCornerDot) {
    rules.push(
      `• Quy luật Chấm góc: Đi sang phải mỗi ô, chấm đen xoay ${dotShift === 1 ? '90° cùng chiều kim đồng hồ' : '90° ngược chiều kim đồng hồ'} → góc **${cornerNames[correct.cornerDot!]}**.`
    );
  }
  if (difficulty === 'hard') {
    rules.push(`• Quy luật Số chấm nhỏ: Hàng 3 thiếu **${correct.dots} chấm**.`);
  }

  return {
    id: `ind_latin_${Date.now()}_${seedIdx}`,
    category: 'inductive',
    subType: 'Ma trận 3×3 (Phân bố hình & thuộc tính)',
    subTypeEn: '3×3 Pattern Matrix (Distribution)',
    difficulty,
    companyTags: ['SHL Verify G+', 'Big 4', 'Shopee'],
    recommendedSeconds: difficulty === 'hard' ? 75 : 55,
    prompt: 'Quan sát quy luật theo hàng ngang và cột dọc của ma trận 3×3. Hình nào thích hợp điền vào ô (?)?',
    promptEn: 'Identify the governing row and column rules in the 3×3 matrix below. Which option logically completes the missing tile (?)?',
    visual: { kind: 'matrix3x3', cells: cells.slice(0, 8), optionCells },
    options: ['Hình A', 'Hình B', 'Hình C', 'Hình D'],
    optionsEn: ['Option A', 'Option B', 'Option C', 'Option D'],
    correctIndex,
    hint: 'Tách riêng từng thuộc tính (hình dạng, kiểu tô màu, chấm góc) và kiểm tra hàng 3 đang thiếu gì.',
    explanation: rules.join('\n'),
    proTip: 'Mẹo SHL: Tìm 1 thuộc tính dễ nhất (ví dụ hình dạng thiếu ở hàng 3) để loại ngay 2 đáp án sai trước!',
  };
}

/** Pattern 2: 3x3 Rotation Matrix */
function genRotationMatrix(difficulty: Difficulty, seedIdx: number): Question {
  const shape = pick<ShapeType>(['arrow', 'triangle', 'pentagon']);
  const rotStepCol = pick([90, -90, 45]);
  const rotStepRow = pick([90, 180]);
  const baseRot = pick([0, 45, 90, 180]);
  const fills: FillType[] = ['outline', 'tinted', 'solid'];

  const cells: VisualCell[] = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const rotation = (((baseRot + c * rotStepCol + r * rotStepRow) % 360) + 360) % 360;
      const fill = difficulty === 'easy' ? 'solid' : fills[(r + c) % 3];
      const cell: VisualCell = {
        elements: [{ shape, fill, rotation, size: 'lg', color: 'primary' }],
      };
      if (difficulty === 'hard') cell.cornerDot = (r * 2 + c) % 4;
      cells.push(cell);
    }
  }

  const correct = cells[8];
  const baseEl = correct.elements[0];
  const distractors: VisualCell[] = [
    { ...correct, elements: [{ ...baseEl, rotation: (baseEl.rotation + 90) % 360 }] },
    { ...correct, elements: [{ ...baseEl, rotation: (baseEl.rotation + 180) % 360 }] },
    {
      ...correct,
      elements: [
        {
          ...baseEl,
          rotation: (baseEl.rotation + 270) % 360,
          fill: difficulty === 'easy' ? 'outline' : fills[(fills.indexOf(baseEl.fill) + 1) % 3],
        },
      ],
    },
    {
      ...correct,
      elements: [{ ...baseEl, fill: fills[(fills.indexOf(baseEl.fill) + 2) % 3] }],
      cornerDot: difficulty === 'hard' ? ((correct.cornerDot ?? 0) + 1) % 4 : undefined,
    },
  ];

  const { optionCells, correctIndex } = makeUniqueOptions(correct, distractors);
  const dirCol = rotStepCol > 0 ? `${rotStepCol}° cùng chiều kim đồng hồ` : `${Math.abs(rotStepCol)}° ngược chiều kim đồng hồ`;

  return {
    id: `ind_rot_${Date.now()}_${seedIdx}`,
    category: 'inductive',
    subType: 'Ma trận 3×3 (Quy luật góc xoay)',
    subTypeEn: '3×3 Rotation Matrix',
    difficulty,
    companyTags: ['SHL Verify G+', 'Unilever', 'Grab'],
    recommendedSeconds: difficulty === 'hard' ? 70 : 50,
    prompt: 'Xác định quy luật góc xoay và trạng thái tô màu để chọn đáp án đúng cho ô (?).',
    promptEn: 'Determine the rotation and shading rule across the matrix to select the missing figure (?).',
    visual: { kind: 'matrix3x3', cells: cells.slice(0, 8), optionCells },
    options: ['Hình A', 'Hình B', 'Hình C', 'Hình D'],
    optionsEn: ['Option A', 'Option B', 'Option C', 'Option D'],
    correctIndex,
    hint: 'Theo dõi hướng đỉnh nhọn đi từ trái sang phải trên từng hàng.',
    explanation: [
      `• Quy luật ngang: mỗi ô sang phải xoay **${dirCol}**.`,
      `• Quy luật dọc: mỗi hàng xuống dưới xoay thêm **${rotStepRow}°**.`,
      `• Từ ô (3,2) đang ở ${cells[7].elements[0].rotation}° xoay tiếp ${dirCol} → **${baseEl.rotation}°**.`,
      difficulty !== 'easy' ? `• Kiểu tô màu luân phiên → **${FILL_LABELS[baseEl.fill]}**.` : '',
    ]
      .filter(Boolean)
      .join('\n'),
    proTip: 'Chỉ cần áp dụng đúng 1 bước xoay ngang từ ô (3,2) sang ô (?) là tìm được góc đúng trong 5 giây!',
  };
}

/** Pattern 3: Dual-Hand Dial Sequence (Signature SHL Verify G+) */
function genClockSequence(difficulty: Difficulty, seedIdx: number): Question {
  const startLong = pick([0, 45, 90, 135, 180]);
  const stepLong = pick([45, 90, 135]);
  const startShort = pick([0, 90, 180, 270]);
  const stepShort = difficulty === 'easy' ? 0 : pick([-45, -90, 90]);
  const outerShapes: ShapeType[] = ['circle', 'square', 'hexagon'];
  const alternateOuter = difficulty === 'hard';

  const cells: VisualCell[] = [];
  for (let i = 0; i < 6; i++) {
    cells.push({
      elements: [
        {
          shape: alternateOuter ? outerShapes[i % outerShapes.length] : 'circle',
          fill: 'outline',
          rotation: 0,
          size: 'lg',
          color: 'neutral',
        },
      ],
      handAngle: (((startLong + i * stepLong) % 360) + 360) % 360,
      secondHandAngle:
        difficulty === 'easy' ? undefined : (((startShort + i * stepShort) % 360) + 360) % 360,
    });
  }

  const correct = cells[5];
  const distractors: VisualCell[] = [
    { ...correct, handAngle: (correct.handAngle! + 45) % 360 },
    { ...correct, handAngle: (correct.handAngle! + 90) % 360 },
    {
      ...correct,
      secondHandAngle:
        correct.secondHandAngle !== undefined ? (correct.secondHandAngle + 90) % 360 : undefined,
      handAngle: correct.secondHandAngle !== undefined ? correct.handAngle : (correct.handAngle! + 180) % 360,
    },
    {
      ...correct,
      elements: [{ ...correct.elements[0], shape: alternateOuter ? outerShapes[0] : 'circle' }],
      handAngle: (correct.handAngle! + 315) % 360,
    },
  ];

  const { optionCells, correctIndex } = makeUniqueOptions(correct, distractors);

  return {
    id: `ind_clk_${Date.now()}_${seedIdx}`,
    category: 'inductive',
    subType: 'Chuỗi hình (Chuyển động kim đồng thời)',
    subTypeEn: 'Figure Series (Dual-Dial Rotation)',
    difficulty,
    companyTags: ['SHL Verify G+', 'PwC', 'KPMG', 'Grab'],
    recommendedSeconds: difficulty === 'hard' ? 65 : 45,
    prompt: 'Quan sát chuỗi 5 hình từ trái sang phải. Hình nào sẽ là hình tiếp theo (thứ 6)?',
    promptEn: 'Which of the figures logically completes the next step in the sequence below?',
    visual: { kind: 'sequence', cells: cells.slice(0, 5), optionCells },
    options: ['Hình A', 'Hình B', 'Hình C', 'Hình D'],
    optionsEn: ['Option A', 'Option B', 'Option C', 'Option D'],
    correctIndex,
    hint: 'Tách riêng kim dài (xanh) trước, sau đó mới xét kim ngắn (cam).',
    explanation: [
      `• **Kim dài (xanh)**: mỗi bước xoay **+${stepLong}° CW** → hình 6 ở **${correct.handAngle}°**.`,
      difficulty !== 'easy'
        ? `• **Kim ngắn (cam)**: mỗi bước xoay **${stepShort > 0 ? `+${stepShort}° CW` : `${Math.abs(stepShort)}° CCW`}** → hình 6 ở **${correct.secondHandAngle}°**.`
        : '',
      alternateOuter ? `• **Khung ngoài**: lặp chu kỳ 3 hình → **${SHAPE_LABELS[correct.elements[0].shape]}**.` : '',
    ]
      .filter(Boolean)
      .join('\n'),
    proTip: 'Luôn tách từng kim ra đếm bước nhảy 45° (1/8 vòng) hoặc 90° (1/4 vòng)!',
  };
}

/** Pattern 4: 3x3 Sub-grid Movement Sequence */
function genSubgridSequence(difficulty: Difficulty, seedIdx: number): Question {
  const perimeter = [0, 1, 2, 5, 8, 7, 6, 3];
  const startA = randInt(0, 7);
  const stepA = pick([1, 2, -1]);
  const startB = (startA + 4) % 8;
  const stepB = pick([-1, -2, 1]);
  const shapeA = pick<ShapeType>(['circle', 'square', 'triangle']);
  const shapeB = pick<ShapeType>(['diamond', 'star', 'cross']);

  const cells: VisualCell[] = [];
  for (let i = 0; i < 5; i++) {
    const posA = perimeter[((startA + i * stepA) % 8 + 8) % 8];
    const elements: VisualCell['elements'] = [
      { shape: shapeA, fill: 'solid', rotation: 0, size: 'sm', color: 'primary', position: posA },
    ];
    if (difficulty !== 'easy') {
      const posB = perimeter[((startB + i * stepB) % 8 + 8) % 8];
      elements.push({
        shape: shapeB,
        fill: difficulty === 'hard' && i % 2 === 1 ? 'outline' : 'solid',
        rotation: 0,
        size: 'sm',
        color: 'accent',
        position: posB,
      });
    }
    cells.push({ elements, showSubGrid: true });
  }

  const correct = cells[4];
  const idxA = perimeter.indexOf(correct.elements[0].position as number);
  const distractors: VisualCell[] = [
    { ...correct, elements: correct.elements.map((el, i) => (i === 0 ? { ...el, position: perimeter[(idxA + 1) % 8] } : el)) },
    { ...correct, elements: correct.elements.map((el, i) => (i === 0 ? { ...el, position: perimeter[(idxA + 7) % 8] } : el)) },
    {
      ...correct,
      elements: correct.elements.map((el, i) =>
        i === 1
          ? { ...el, position: perimeter[(perimeter.indexOf(el.position as number) + 2) % 8] }
          : i === 0 && correct.elements.length === 1
            ? { ...el, position: perimeter[(idxA + 2) % 8] }
            : el
      ),
    },
  ];

  const { optionCells, correctIndex } = makeUniqueOptions(correct, distractors);

  return {
    id: `ind_grid_${Date.now()}_${seedIdx}`,
    category: 'inductive',
    subType: 'Chuỗi hình (Di chuyển trên lưới 3×3)',
    subTypeEn: '3×3 Grid Tracking Sequence',
    difficulty,
    companyTags: ['SHL Verify G+', 'Deloitte', 'Shopee'],
    recommendedSeconds: difficulty === 'hard' ? 65 : 45,
    prompt: 'Các ký hiệu di chuyển dọc trên lưới 3×3 theo quy luật nhất định. Chọn hình thứ 5 tiếp nối chuỗi trên.',
    promptEn: 'Track how each symbol moves across the 3×3 grid. Which figure comes next (5th in the sequence)?',
    visual: { kind: 'sequence', cells: cells.slice(0, 4), optionCells },
    options: ['Hình A', 'Hình B', 'Hình C', 'Hình D'],
    optionsEn: ['Option A', 'Option B', 'Option C', 'Option D'],
    correctIndex,
    hint: 'Theo dõi riêng từng ký hiệu chạy dọc theo 8 ô viền ngoài của lưới 3×3.',
    explanation: [
      `• **Ký hiệu xanh (${SHAPE_LABELS[shapeA]})**: mỗi bước dịch ${stepA > 0 ? `+${stepA} ô CW` : `${Math.abs(stepA)} ô CCW`} dọc viền ngoài.`,
      difficulty !== 'easy'
        ? `• **Ký hiệu cam (${SHAPE_LABELS[shapeB]})**: mỗi bước dịch ${stepB > 0 ? `+${stepB} ô CW` : `${Math.abs(stepB)} ô CCW`}${difficulty === 'hard' ? ' và đảo trạng thái đặc ↔ rỗng' : ''}.`
        : '',
    ]
      .filter(Boolean)
      .join('\n'),
    proTip: 'Đếm bước dọc viền 8 ô giúp bạn theo dõi chuẩn ngay cả khi hai ký hiệu đi chồng lên nhau!',
  };
}

/** Pattern 5: HARD-TIER Raven's / SHL XOR & Union Superposition 3x3 Matrix */
function genXorMatrix(difficulty: Difficulty, seedIdx: number): Question {
  const mode: 'xor' | 'union' = difficulty === 'easy' ? 'union' : 'xor';

  const randomGrid = (ones: number): boolean[] => {
    const arr = new Array<boolean>(9).fill(false);
    const idxs = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, ones);
    for (const i of idxs) arr[i] = true;
    return arr;
  };

  const combine = (a: boolean[], b: boolean[]): boolean[] =>
    a.map((v, i) => (mode === 'xor' ? v !== b[i] : v || b[i]));

  const cells: VisualCell[] = [];
  for (let r = 0; r < 3; r++) {
    const c1 = randomGrid(mode === 'xor' ? 4 : 3);
    const c2 = randomGrid(mode === 'xor' ? 4 : 3);
    const c3 = combine(c1, c2);
    cells.push({ elements: [], xorGrid: c1 });
    cells.push({ elements: [], xorGrid: c2 });
    cells.push({ elements: [], xorGrid: c3 });
  }

  const correct = cells[8];
  const ansGrid = correct.xorGrid!;
  const flipIndices = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]);
  const distractors: VisualCell[] = [0, 1, 2].map((k) => {
    const copy = [...ansGrid];
    copy[flipIndices[k]] = !copy[flipIndices[k]];
    if (k === 2) copy[flipIndices[k + 3]] = !copy[flipIndices[k + 3]];
    return { elements: [], xorGrid: copy };
  });

  const { optionCells, correctIndex } = makeUniqueOptions(correct, distractors);

  return {
    id: `ind_xor_${Date.now()}_${seedIdx}`,
    category: 'inductive',
    subType:
      mode === 'xor'
        ? 'Ma trận 3×3 (Phép cộng Triệt tiêu XOR — Chuẩn Raven’s/SHL Khó)'
        : 'Ma trận 3×3 (Phép gộp hình — Superposition)',
    subTypeEn:
      mode === 'xor'
        ? '3×3 Matrix (XOR Superposition — Hard Tier)'
        : '3×3 Matrix (Union Superposition)',
    difficulty,
    companyTags: ['SHL Verify G+', 'Raven’s APM', 'McKinsey'],
    recommendedSeconds: 75,
    prompt:
      'Chồng hai ô đầu tiên trên mỗi hàng ngang theo quy luật logic để tạo ra ô thứ ba. Chọn ô thích hợp cho dấu (?)',
    promptEn:
      'In each row, the first two 3×3 grids combine by a logical rule to produce the third grid. Which option completes the bottom-right tile (?)?',
    visual: { kind: 'matrix3x3', cells: cells.slice(0, 8), optionCells },
    options: ['Hình A', 'Hình B', 'Hình C', 'Hình D'],
    optionsEn: ['Option A', 'Option B', 'Option C', 'Option D'],
    correctIndex,
    hint:
      mode === 'xor'
        ? 'Chồng cột 1 lên cột 2 trên từng hàng: ô nào xuất hiện ở CẢ HAI cột sẽ bị triệt tiêu (biến mất), ô nào chỉ có ở 1 cột sẽ được giữ lại!'
        : 'Chồng cột 1 lên cột 2 trên từng hàng: giữ lại tất cả các ô đen xuất hiện ở cột 1 HOẶC cột 2.',
    explanation:
      mode === 'xor'
        ? '• **Quy luật XOR (Cộng triệt tiêu)**: Trên mỗi hàng ngang, chồng Cột 1 lên Cột 2:\n  - Đen + Đen → **Trắng (triệt tiêu)**.\n  - Đen + Trắng (hoặc Trắng + Đen) → **Đen (giữ lại)**.\n  - Trắng + Trắng → **Trắng**.\n• Áp dụng cho hàng 3 ta thu được đáp án duy nhất!'
        : '• **Quy luật Union (Cộng gộp)**: Trên mỗi hàng ngang, ô thứ 3 là kết quả gộp tất cả các ô đen từ Cột 1 và Cột 2.',
    proTip:
      'Mẹo giải XOR trong 8 giây: Đừng kiểm tra cả 9 ô! Chỉ cần kiểm tra **2 ô góc** (góc trên-trái và góc dưới-phải) ở hàng 3 để loại sạch 3 đáp án nhiễu!',
  };
}

/** Pattern 6: Odd One Out */
function genOddOneOut(difficulty: Difficulty, seedIdx: number): Question {
  const cornerAngles = [315, 45, 135, 225];
  const corners = shuffle([0, 1, 2, 3]);
  const normals: VisualCell[] = [0, 1, 2].map((i) => ({
    elements: [{ shape: 'circle', fill: 'outline', rotation: 0, size: 'lg', color: 'neutral' }],
    cornerDot: corners[i],
    handAngle: cornerAngles[corners[i]],
  }));
  const oddCorner = corners[3];
  const odd: VisualCell = {
    elements: [{ shape: 'circle', fill: 'outline', rotation: 0, size: 'lg', color: 'neutral' }],
    cornerDot: oddCorner,
    handAngle: cornerAngles[(oddCorner + 2) % 4],
  };

  const all = shuffle([
    { cell: odd, isCorrect: true },
    ...normals.map((cell) => ({ cell, isCorrect: false })),
  ]);

  return {
    id: `ind_odd_${Date.now()}_${seedIdx}`,
    category: 'inductive',
    subType: 'Tìm hình khác biệt (Quan hệ hướng & vị trí)',
    subTypeEn: 'Odd One Out (Spatial Relation)',
    difficulty,
    companyTags: ['SHL', 'Korn Ferry', 'Big 4'],
    recommendedSeconds: 45,
    prompt: 'Tìm 1 hình KHÁC BIỆT về mối quan hệ giữa mũi kim và chấm góc so với 3 hình còn lại.',
    promptEn: 'Three of the four figures share the same spatial relationship between the pointer and the corner dot. Identify the odd one out.',
    visual: { kind: 'oddOneOut', cells: [], optionCells: all.map((x) => x.cell) },
    options: ['Hình A', 'Hình B', 'Hình C', 'Hình D'],
    optionsEn: ['Option A', 'Option B', 'Option C', 'Option D'],
    correctIndex: all.findIndex((x) => x.isCorrect),
    hint: 'So sánh hướng mũi kim với vị trí chấm đen ở góc ô.',
    explanation:
      'Ở 3 hình cùng quy luật, **kim luôn chỉ thẳng về phía góc có chấm đen**. Riêng hình khác biệt, kim chỉ **ngược hướng 180°** so với chấm đen.',
    proTip: 'Quan hệ tương đối giữa 2 phần tử (chỉ vào nhau / vuông góc / đối diện) là bẫy ưa thích ở bài thi SHL & Saville.',
  };
}

export function generateSingleInductive(difficulty: Difficulty, seedIdx: number): Question {
  const easyPool = [genLatinMatrix, genClockSequence, genRotationMatrix, genOddOneOut];
  const midPool = [genLatinMatrix, genClockSequence, genRotationMatrix, genSubgridSequence, genXorMatrix];
  const hardPool = [genXorMatrix, genLatinMatrix, genClockSequence, genSubgridSequence, genRotationMatrix];
  const pool = difficulty === 'easy' ? easyPool : difficulty === 'medium' ? midPool : hardPool;
  const gen = pool[seedIdx % pool.length];
  return gen(difficulty, seedIdx);
}

export function generateInductiveQuestions(
  count: number,
  difficulty: 'mixed' | Difficulty = 'mixed'
): Question[] {
  const diffs: Difficulty[] = ['easy', 'medium', 'hard'];
  const result: Question[] = [];
  for (let i = 0; i < count; i++) {
    const d = difficulty === 'mixed' ? diffs[i % 3] : difficulty;
    result.push(generateSingleInductive(d, i));
  }
  return shuffle(result);
}
