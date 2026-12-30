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
  // Safety fallback if somehow fewer than 3 unique distractors
  const fallbackShapes: ShapeType[] = ['circle', 'square', 'triangle', 'diamond', 'hexagon', 'star'];
  const fallbackFills: FillType[] = ['outline', 'striped', 'solid', 'tinted'];
  let guard = 0;
  while (distractors.length < 3 && guard < 30) {
    guard++;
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

/**
 * Pattern 1: 3x3 Latin Square (Shape + Fill + Corner/Dots)
 * Classic Raven's Progressive Matrices / SHL Verify G+
 */
function genLatinMatrix(difficulty: Difficulty, seedIdx: number): Question {
  const shapePool: ShapeType[] = shuffle<ShapeType>(['circle', 'square', 'triangle', 'diamond', 'pentagon', 'hexagon', 'star']).slice(0, 3);
  const fillPool: FillType[] = shuffle<FillType>(['outline', 'striped', 'solid']);
  const useCornerDot = difficulty !== 'easy';
  const dotShift = pick([1, 3]); // +1 CW or -1 CCW per column

  const cells: VisualCell[] = [];
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const shape = shapePool[(r + c) % 3];
      const fill = fillPool[(r * 2 + c) % 3];
      const cell: VisualCell = {
        elements: [{ shape, fill, rotation: 0, size: 'lg', color: 'primary' }],
      };
      if (useCornerDot) {
        cell.cornerDot = (r + c * dotShift) % 4;
      }
      if (difficulty === 'hard') {
        cell.dots = ((r + c) % 3) + 1;
      }
      cells.push(cell);
    }
  }

  const correct = cells[8];
  const wrongShape = shapePool[0];
  const wrongFill = fillPool[1];

  const distractors: VisualCell[] = [
    {
      ...correct,
      elements: [{ ...correct.elements[0], shape: wrongShape }],
    },
    {
      ...correct,
      elements: [{ ...correct.elements[0], fill: wrongFill }],
    },
    {
      ...correct,
      cornerDot: useCornerDot ? ((correct.cornerDot ?? 0) + 1) % 4 : undefined,
      elements: [{ ...correct.elements[0], fill: fillPool[0], shape: shapePool[1] }],
      dots: difficulty === 'hard' ? (((correct.dots ?? 1) % 3) + 1) : undefined,
    },
    {
      ...correct,
      cornerDot: useCornerDot ? ((correct.cornerDot ?? 0) + 2) % 4 : undefined,
      dots: difficulty === 'hard' ? ((((correct.dots ?? 1) + 1) % 3) + 1) : undefined,
    },
  ];

  const { optionCells, correctIndex } = makeUniqueOptions(correct, distractors);
  const s = correct.elements[0];

  const rules: string[] = [
    `• Quy luật Hình dạng (Ma trận Latin): Mỗi hàng ngang và cột dọc đều chứa đủ 3 hình (${shapePool.map((x) => SHAPE_LABELS[x]).join(', ')}) không trùng lặp → Ô '?' phải là **${SHAPE_LABELS[s.shape]}**.`,
    `• Quy luật Tô màu: Mỗi hàng đều có đủ 3 trạng thái (${fillPool.map((x) => FILL_LABELS[x]).join(', ')}) → Ô '?' phải **${FILL_LABELS[s.fill]}**.`,
  ];
  if (useCornerDot) {
    const cornerNames = ['trên-trái', 'trên-phải', 'dưới-phải', 'dưới-trái'];
    rules.push(
      `• Quy luật Chấm góc: Đi sang phải mỗi ô, chấm đen xoay ${dotShift === 1 ? '90° theo chiều kim đồng hồ' : '90° ngược chiều kim đồng hồ'} → Ở ô '?', chấm nằm ở góc **${cornerNames[correct.cornerDot!]}**.`
    );
  }
  if (difficulty === 'hard') {
    rules.push(
      `• Quy luật Số chấm nhỏ: Mỗi hàng chứa đủ bộ 1, 2, 3 chấm → Hàng 3 thiếu **${correct.dots} chấm**.`
    );
  }

  return {
    id: `ind_latin_${Date.now()}_${seedIdx}`,
    category: 'inductive',
    subType: 'Ma trận 3×3 (Phân bố hình & thuộc tính)',
    difficulty,
    companyTags: ['SHL Verify G+', 'Big 4', 'Shopee'],
    recommendedSeconds: difficulty === 'hard' ? 75 : 55,
    prompt: 'Quan sát quy luật theo hàng ngang và cột dọc của ma trận 3×3 dưới đây. Hình nào thích hợp điền vào ô dấu chấm hỏi (?)?',
    visual: {
      kind: 'matrix3x3',
      cells: cells.slice(0, 8),
      optionCells,
    },
    options: ['Hình A', 'Hình B', 'Hình C', 'Hình D'],
    correctIndex,
    hint: 'Tách riêng từng thuộc tính (hình dạng, kiểu tô màu, vị trí chấm góc) và kiểm tra xem hàng thứ 3 đang thiếu yếu tố nào.',
    explanation: rules.join('\n'),
    proTip:
      'Mẹo SHL thực chiến: Đừng cố nhìn tổng thể một lúc! Hãy tìm 1 thuộc tính dễ nhất (ví dụ: hình dạng đang thiếu ở hàng 3) để loại ngay 2 đáp án sai, sau đó mới kiểm tra kiểu tô màu hoặc chấm góc.',
  };
}

/**
 * Pattern 2: 3x3 Rotation + Subgrid Movement Matrix
 */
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
      if (difficulty === 'hard') {
        cell.cornerDot = (r * 2 + c) % 4;
      }
      cells.push(cell);
    }
  }

  const correct = cells[8];
  const baseEl = correct.elements[0];

  const distractors: VisualCell[] = [
    {
      ...correct,
      elements: [{ ...baseEl, rotation: (baseEl.rotation + 90) % 360 }],
    },
    {
      ...correct,
      elements: [{ ...baseEl, rotation: (baseEl.rotation + 180) % 360 }],
    },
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
    difficulty,
    companyTags: ['SHL Verify G+', 'Unilever', 'Grab'],
    recommendedSeconds: difficulty === 'hard' ? 70 : 50,
    prompt: 'Xác định quy luật biến đổi góc xoay và trạng thái của hình để chọn đáp án đúng cho ô (?)',
    visual: {
      kind: 'matrix3x3',
      cells: cells.slice(0, 8),
      optionCells,
    },
    options: ['Hình A', 'Hình B', 'Hình C', 'Hình D'],
    correctIndex,
    hint: 'Theo dõi đỉnh nhọn của hình đi từ trái sang phải trên từng hàng để tìm góc xoay cố định.',
    explanation: [
      `• Quy luật góc xoay ngang: Từ trái sang phải mỗi ô, ${SHAPE_LABELS[shape]} xoay **${dirCol}**.`,
      `• Quy luật góc xoay dọc: Từ trên xuống dưới mỗi hàng, hình xoay thêm **${rotStepRow}°**.`,
      `• Áp dụng cho hàng 3: Ô (3,2) đang ở góc ${cells[7].elements[0].rotation}°, xoay tiếp ${dirCol} → thu được góc **${baseEl.rotation}°**.`,
      difficulty !== 'easy'
        ? `• Quy luật tô màu: Luân phiên đều (rỗng → nhạt → đặc) → Ô '?' có trạng thái **${FILL_LABELS[baseEl.fill]}**.`
        : '',
    ]
      .filter(Boolean)
      .join('\n'),
    proTip:
      'Với câu xoay góc, chỉ cần nhìn ô ngay bên trái ô (?) và áp dụng đúng 1 bước xoay của hàng trên là tìm ra góc xoay trong 5 giây!',
  };
}

/**
 * Pattern 3: Dual-Hand Clock / Dial Sequence (Signature SHL Verify G+!)
 */
function genClockSequence(difficulty: Difficulty, seedIdx: number): Question {
  const startLong = pick([0, 45, 90, 135, 180]);
  const stepLong = pick([45, 90, 135]); // CW
  const startShort = pick([0, 90, 180, 270]);
  const stepShort = difficulty === 'easy' ? 0 : pick([-45, -90, 90]);
  const outerShapes: ShapeType[] = ['circle', 'square', 'hexagon'];
  const alternateOuter = difficulty === 'hard';

  const cells: VisualCell[] = [];
  for (let i = 0; i < 6; i++) {
    const handAngle = (((startLong + i * stepLong) % 360) + 360) % 360;
    const secondHandAngle =
      difficulty === 'easy'
        ? undefined
        : (((startShort + i * stepShort) % 360) + 360) % 360;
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
      handAngle,
      secondHandAngle,
    });
  }

  const correct = cells[5];
  const distractors: VisualCell[] = [
    {
      ...correct,
      handAngle: (correct.handAngle! + 45) % 360,
    },
    {
      ...correct,
      handAngle: (correct.handAngle! + 90) % 360,
    },
    {
      ...correct,
      secondHandAngle:
        correct.secondHandAngle !== undefined ? (correct.secondHandAngle + 90) % 360 : undefined,
      handAngle: correct.secondHandAngle !== undefined ? correct.handAngle : (correct.handAngle! + 180) % 360,
    },
    {
      ...correct,
      elements: [
        {
          ...correct.elements[0],
          shape: alternateOuter ? outerShapes[0] : 'circle',
        },
      ],
      secondHandAngle:
        correct.secondHandAngle !== undefined ? (correct.secondHandAngle + 180) % 360 : undefined,
      handAngle: (correct.handAngle! + 315) % 360,
    },
  ];

  const { optionCells, correctIndex } = makeUniqueOptions(correct, distractors);

  return {
    id: `ind_clk_${Date.now()}_${seedIdx}`,
    category: 'inductive',
    subType: 'Chuỗi hình (Chuyển động kim đồng thời)',
    difficulty,
    companyTags: ['SHL Verify G+', 'PwC', 'KPMG', 'Grab'],
    recommendedSeconds: difficulty === 'hard' ? 65 : 45,
    prompt: 'Quan sát chuỗi 5 hình theo thứ tự từ trái sang phải. Hình nào sẽ là hình tiếp theo (thứ 6)?',
    visual: {
      kind: 'sequence',
      cells: cells.slice(0, 5),
      optionCells,
    },
    options: ['Hình A', 'Hình B', 'Hình C', 'Hình D'],
    correctIndex,
    hint: 'Theo dõi riêng kim dài (màu xanh đậm) trước, sau đó mới theo dõi kim ngắn (màu cam).',
    explanation: [
      `• **Kim dài (xanh Indigo)**: Mỗi bước xoay **+${stepLong}° cùng chiều kim đồng hồ**. Từ hình 5 (${cells[4].handAngle}°) → hình 6 ở góc **${correct.handAngle}°**.`,
      difficulty !== 'easy'
        ? `• **Kim ngắn (cam Amber)**: Mỗi bước xoay **${stepShort > 0 ? `+${stepShort}° cùng chiều` : `${Math.abs(stepShort)}° ngược chiều`} kim đồng hồ**. Từ hình 5 (${cells[4].secondHandAngle}°) → hình 6 ở góc **${correct.secondHandAngle}°**.`
        : '',
      alternateOuter
        ? `• **Khung ngoài**: Lặp theo chu kỳ 3 hình (Tròn → Vuông → Lục giác) → Hình thứ 6 là **${SHAPE_LABELS[correct.elements[0].shape]}**.`
        : '',
    ]
      .filter(Boolean)
      .join('\n'),
    proTip:
      'Đây là dạng tủ kinh điển của SHL & Big 4. Quy tắc vàng: Luôn tách từng kim ra đếm bước nhảy (45° = 1/8 vòng, 90° = 1/4 vòng), tuyệt đối không nhìn chung cả 2 kim cùng lúc.',
  };
}

/**
 * Pattern 4: 3x3 Sub-grid Movement Sequence
 */
function genSubgridSequence(difficulty: Difficulty, seedIdx: number): Question {
  const perimeter = [0, 1, 2, 5, 8, 7, 6, 3]; // 8 outer cells CW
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
  const posACorrect = correct.elements[0].position as number;
  const idxA = perimeter.indexOf(posACorrect);

  const distractors: VisualCell[] = [
    {
      ...correct,
      elements: correct.elements.map((el, i) =>
        i === 0 ? { ...el, position: perimeter[(idxA + 1) % 8] } : el
      ),
    },
    {
      ...correct,
      elements: correct.elements.map((el, i) =>
        i === 0 ? { ...el, position: perimeter[(idxA + 7) % 8] } : el
      ),
    },
    {
      ...correct,
      elements: correct.elements.map((el, i) =>
        i === 1
          ? {
              ...el,
              position: perimeter[(perimeter.indexOf(el.position as number) + 2) % 8],
            }
          : i === 0 && correct.elements.length === 1
            ? { ...el, position: perimeter[(idxA + 2) % 8] }
            : el
      ),
    },
    {
      ...correct,
      elements: correct.elements.map((el, i) =>
        i === 1 ? { ...el, fill: el.fill === 'solid' ? 'outline' : 'solid' } : { ...el, fill: 'outline' }
      ),
    },
  ];

  const { optionCells, correctIndex } = makeUniqueOptions(correct, distractors);

  const describeStep = (step: number) =>
    step > 0 ? `đi ${step} ô theo chiều kim đồng hồ dọc viền ngoài` : `đi ${Math.abs(step)} ô ngược chiều kim đồng hồ dọc viền ngoài`;

  return {
    id: `ind_grid_${Date.now()}_${seedIdx}`,
    category: 'inductive',
    subType: 'Chuỗi hình (Di chuyển trên lưới 3×3)',
    difficulty,
    companyTags: ['SHL Verify G+', 'Deloitte', 'Shopee'],
    recommendedSeconds: difficulty === 'hard' ? 65 : 45,
    prompt: 'Các ký hiệu đang di chuyển trên lưới 3×3 theo quy luật nhất định. Chọn hình thứ 5 tiếp nối chuỗi trên.',
    visual: {
      kind: 'sequence',
      cells: cells.slice(0, 4),
      optionCells,
    },
    options: ['Hình A', 'Hình B', 'Hình C', 'Hình D'],
    correctIndex,
    hint: 'Theo dõi quỹ đạo dọc theo 8 ô viền ngoài của lưới 3×3 cho từng ký hiệu riêng lẻ.',
    explanation: [
      `• **Ký hiệu xanh (${SHAPE_LABELS[shapeA]})**: Mỗi bước ${describeStep(stepA)}.`,
      difficulty !== 'easy'
        ? `• **Ký hiệu cam (${SHAPE_LABELS[shapeB]})**: Mỗi bước ${describeStep(stepB)}${
            difficulty === 'hard' ? ' và luân phiên tô đặc ↔ rỗng' : ''
          }.`
        : '',
      '• Ghép vị trí dự đoán của từng ký hiệu ở bước 5 để chốt đáp án duy nhất.',
    ]
      .filter(Boolean)
      .join('\n'),
    proTip:
      'Đếm vị trí theo vòng viền 8 ô giúp bạn không bị rối mắt ngay cả khi 2 ký hiệu đi chồng lên nhau ở một bước trung gian.',
  };
}

/**
 * Pattern 5: Odd One Out (Spot the rule breaker)
 */
function genOddOneOut(difficulty: Difficulty, seedIdx: number): Question {
  const shapes: ShapeType[] = shuffle<ShapeType>(['triangle', 'square', 'pentagon', 'hexagon', 'diamond', 'star']);
  // Rule: 3 figures have identical (cornerDot matches rotation/dots count) or matching parity
  const ruleVariant = randInt(0, 1);

  if (ruleVariant === 0) {
    // Rule: 3 shapes have matching number of dots equal to their sides/index or fixed 2 dots + solid, 1 breaks
    const targetDots = pick([2, 3]);
    const oddDots = targetDots === 2 ? 3 : 2;
    const fill: FillType = difficulty === 'easy' ? 'solid' : 'striped';

    const normals: VisualCell[] = [0, 1, 2].map((i) => ({
      elements: [{ shape: shapes[i], fill, rotation: i * 90, size: 'md', color: 'primary' }],
      dots: targetDots,
    }));
    const odd: VisualCell = {
      elements: [{ shape: shapes[3], fill, rotation: 270, size: 'md', color: 'primary' }],
      dots: oddDots,
    };

    const all = shuffle([
      { cell: odd, isCorrect: true },
      ...normals.map((cell) => ({ cell, isCorrect: false })),
    ]);

    return {
      id: `ind_odd_${Date.now()}_${seedIdx}`,
      category: 'inductive',
      subType: 'Tìm hình khác biệt (Odd One Out)',
      difficulty,
      companyTags: ['Saville', 'EY', 'Tech Aptitude'],
      recommendedSeconds: 40,
      prompt: 'Trong 4 hình dưới đây, có 3 hình tuân theo cùng một quy luật chung. Tìm 1 hình KHÁC BIỆT so với 3 hình còn lại.',
      visual: {
        kind: 'oddOneOut',
        cells: [],
        optionCells: all.map((x) => x.cell),
      },
      options: ['Hình A', 'Hình B', 'Hình C', 'Hình D'],
      correctIndex: all.findIndex((x) => x.isCorrect),
      hint: 'Các hình dạng có thể khác nhau, hãy đếm số lượng yếu tố phụ hoặc kiểu tô màu.',
      explanation: `3 hình còn lại đều có đúng **${targetDots} chấm đen** đi kèm hình trung tâm (${FILL_LABELS[fill]}). Riêng đáp án đúng có **${oddDots} chấm đen** nên phá vỡ quy luật chung.`,
      proTip:
        'Trong dạng Odd One Out, đừng bị đánh lừa bởi góc xoay khác nhau — hãy kiểm tra số lượng chấm, số cạnh, kiểu tô và tính đối xứng.',
    };
  } else {
    // Rule: 3 figures have handAngle pointing to the cornerDot corner, 1 does not!
    // Corner angles: TL=315, TR=45, BR=135, BL=225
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
      id: `ind_odd2_${Date.now()}_${seedIdx}`,
      category: 'inductive',
      subType: 'Tìm hình khác biệt (Quan hệ hướng & vị trí)',
      difficulty,
      companyTags: ['SHL', 'Korn Ferry', 'Big 4'],
      recommendedSeconds: 45,
      prompt: 'Tìm 1 hình KHÁC BIỆT về mối quan hệ giữa mũi kim và chấm góc so với 3 hình còn lại.',
      visual: {
        kind: 'oddOneOut',
        cells: [],
        optionCells: all.map((x) => x.cell),
      },
      options: ['Hình A', 'Hình B', 'Hình C', 'Hình D'],
      correctIndex: all.findIndex((x) => x.isCorrect),
      hint: 'So sánh hướng mũi kim với vị trí của chấm đen ở góc ô.',
      explanation:
        'Ở 3 hình cùng quy luật, **kim luôn chỉ thẳng về phía góc có chấm đen**. Riêng ở hình khác biệt, kim lại chỉ **ngược hướng (đối diện 180°)** so với chấm đen.',
      proTip:
        'Mối quan hệ tương đối giữa 2 thành phần (chỉ vào nhau, vuông góc, đối diện) là quy luật rất phổ biến ở các bài thi tư duy cấp độ Management Trainee.',
    };
  }
}

export function generateInductiveQuestions(
  count: number,
  difficulty: 'mixed' | Difficulty = 'mixed'
): Question[] {
  const generators = [
    genLatinMatrix,
    genClockSequence,
    genRotationMatrix,
    genSubgridSequence,
    genOddOneOut,
  ];
  const diffs: Difficulty[] = ['easy', 'medium', 'hard'];
  const result: Question[] = [];

  for (let i = 0; i < count; i++) {
    const d = difficulty === 'mixed' ? diffs[i % 3] : difficulty;
    const gen = generators[i % generators.length];
    result.push(gen(d, i));
  }
  return shuffle(result);
}
