import type { Difficulty, Question } from '../types';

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

function buildNumberOptions(answer: number, offsets: number[]): { options: string[]; correctIndex: number } {
  const set = new Set<number>([answer]);
  for (const off of offsets) {
    const candidate = answer + off;
    if (candidate !== answer && candidate > 0) set.add(candidate);
    if (set.size === 4) break;
  }
  let step = 1;
  while (set.size < 4) {
    set.add(answer + step * 2);
    step++;
  }
  const arr = shuffle(Array.from(set).slice(0, 4));
  return {
    options: arr.map((n) => n.toLocaleString('en-US')),
    correctIndex: arr.indexOf(answer),
  };
}

/** 1. Second-order arithmetic (Hiệu bậc 2 không đổi) */
function genSecondOrder(difficulty: Difficulty, idx: number): Question {
  const a0 = randInt(2, 15);
  const d0 = randInt(2, 7);
  const dd = difficulty === 'easy' ? randInt(2, 3) : randInt(3, 6);
  const seq = [a0];
  let diff = d0;
  for (let i = 0; i < 5; i++) {
    seq.push(seq[seq.length - 1] + diff);
    diff += dd;
  }
  const answer = seq[5];
  const shown = seq.slice(0, 5);
  const diffs1 = shown.slice(1).map((v, i) => v - shown[i]);
  const { options, correctIndex } = buildNumberOptions(answer, [-dd, dd, -2, 3, -4]);

  return {
    id: `ser_2nd_${Date.now()}_${idx}`,
    category: 'series',
    subType: 'Dãy số bậc 2 (Hiệu tăng đều)',
    subTypeEn: 'Second-Order Number Series',
    difficulty,
    companyTags: ['Shopee', 'Techcombank', 'Accenture'],
    recommendedSeconds: 40,
    prompt: `Tìm số thích hợp điền vào dấu (?):\n\n${shown.join(' ,  ')} ,  ?`,
    promptEn: `What number logically replaces the question mark (?) in the series?\n\n${shown.join(' ,  ')} ,  ?`,
    options,
    optionsEn: options,
    correctIndex,
    hint: 'Tính hiệu giữa hai số liên tiếp (hiệu bậc 1), rồi quan sát xem các hiệu này tăng thêm bao nhiêu mỗi bước.',
    explanation: [
      `• Hiệu bậc 1 giữa các số liên tiếp: ${diffs1.map((d) => `+${d}`).join(' , ')}`,
      `• Hiệu bậc 2: mỗi hiệu tăng đều thêm **+${dd}**.`,
      `• Do đó hiệu tiếp theo là ${diffs1[diffs1.length - 1]} + ${dd} = **+${diffs1[diffs1.length - 1] + dd}**.`,
      `• Số cần tìm: ${shown[4]} + ${diffs1[diffs1.length - 1] + dd} = **${answer}**.`,
    ].join('\n'),
    proTip:
      'Bước đầu tiên khi gặp mọi dãy số tăng chậm: luôn trừ nhẩm 2 số liên tiếp. 40% câu dãy số phỏng vấn lộ quy luật ngay ở hiệu bậc 1 hoặc bậc 2!',
  };
}

/** 2. Multiply + Constant Offset (a_n = k * a_{n-1} + c) */
function genMultOffset(difficulty: Difficulty, idx: number): Question {
  const k = difficulty === 'easy' ? 2 : pick([2, 3]);
  const c = pick([-3, -2, -1, 1, 2, 3, 4]);
  const a0 = randInt(2, 6);
  const seq = [a0];
  for (let i = 0; i < 5; i++) {
    seq.push(seq[seq.length - 1] * k + c);
  }
  const answer = seq[5];
  const shown = seq.slice(0, 5);
  const { options, correctIndex } = buildNumberOptions(answer, [c === 0 ? 2 : -c, k, -k, 4, -3]);
  const sign = c >= 0 ? `+ ${c}` : `- ${Math.abs(c)}`;

  return {
    id: `ser_mul_${Date.now()}_${idx}`,
    category: 'series',
    subType: 'Dãy số nhân kèm cộng/trừ',
    subTypeEn: 'Multiplicative Offset Series',
    difficulty,
    companyTags: ['SHL', 'Grab', 'FPT', 'Viettel'],
    recommendedSeconds: 45,
    prompt: `Tìm số tiếp theo trong dãy:\n\n${shown.join(' ,  ')} ,  ?`,
    promptEn: `Which number comes next in the following sequence?\n\n${shown.join(' ,  ')} ,  ?`,
    options,
    optionsEn: options,
    correctIndex,
    hint: `Dãy tăng khá nhanh — thử lấy mỗi số nhân với ${k} rồi so sánh với số liền sau.`,
    explanation: [
      `• Quy luật: Số sau = Số trước **× ${k} ${sign}**.`,
      `• Kiểm chứng: ${shown[0]}×${k}${sign} = ${shown[1]}; ${shown[1]}×${k}${sign} = ${shown[2]}; ${shown[3]}×${k}${sign} = ${shown[4]}.`,
      `• Số cần tìm: ${shown[4]} × ${k} ${sign} = **${answer}**.`,
    ].join('\n'),
    proTip:
      'Khi thấy số cuối gấp đôi hoặc gấp ba số liền trước (tăng tốc nhanh), đừng tính hiệu — hãy kiểm tra ngay công thức ×2 ± c hoặc ×3 ± c!',
  };
}

/** 3. Interleaved Dual Series (2 dãy xen kẽ — cực phổ biến ở Big 4 & Ngân hàng) */
function genInterleaved(difficulty: Difficulty, idx: number): Question {
  const a0 = randInt(5, 25);
  const dA = pick([3, 4, 5, 6, -3]);
  const b0 = randInt(30, 70);
  const dB = difficulty === 'hard' ? pick([-4, -5, -6, 7]) : pick([-2, -3, 4]);

  const seq: number[] = [];
  for (let i = 0; i < 4; i++) {
    seq.push(a0 + i * dA);
    seq.push(b0 + i * dB);
  }
  // Ask for index 6 (7th term, part of series A) or index 7 (8th term, part of series B)
  const askOddIndex = pick([true, false]);
  const shown = askOddIndex ? seq.slice(0, 7) : seq.slice(0, 6);
  const answer = askOddIndex ? seq[7] : seq[6];
  const { options, correctIndex } = buildNumberOptions(answer, [dA, dB, -2, 3, -5]);

  return {
    id: `ser_int_${Date.now()}_${idx}`,
    category: 'series',
    subType: 'Dãy xen kẽ 2 quy luật',
    subTypeEn: 'Interleaved Dual Series',
    difficulty,
    companyTags: ['Big 4', 'VPBank', 'Shopee', 'MB'],
    recommendedSeconds: 45,
    prompt: `Tìm số thích hợp điền vào dấu (?):\n\n${shown.join(' ,  ')} ,  ?`,
    promptEn: `Identify the next number in the interleaved sequence:\n\n${shown.join(' ,  ')} ,  ?`,
    options,
    optionsEn: options,
    correctIndex,
    hint: 'Các số lên xuống bất thường? Hãy tách riêng các vị trí lẻ (1, 3, 5, 7) và các vị trí chẵn (2, 4, 6, 8).',
    explanation: [
      `• Dãy gồm **2 dãy con xen kẽ nhau**:`,
      `  - Vị trí lẻ (1, 3, 5, 7): ${seq[0]}, ${seq[2]}, ${seq[4]}, ${seq[6]} (mỗi bước ${dA >= 0 ? `+${dA}` : dA}).`,
      `  - Vị trí chẵn (2, 4, 6, 8): ${seq[1]}, ${seq[3]}, ${seq[5]}, ${seq[7]} (mỗi bước ${dB >= 0 ? `+${dB}` : dB}).`,
      `• Vị trí (?) là vị trí thứ ${shown.length + 1} (${askOddIndex ? 'chẵn' : 'lẻ'}) → Đáp án là **${answer}**.`,
    ].join('\n'),
    proTip:
      'Dấu hiệu nhận biết dãy xen kẽ trong 3 giây: có từ 6–7 số trở lên và giá trị tăng-giảm đan xen (hoặc chênh lệch nhảy cóc thất thường).',
  };
}

/** 4. Squares / Cubes with offset (n^2 ± c) */
function genPowerOffset(difficulty: Difficulty, idx: number): Question {
  const startN = randInt(2, 5);
  const offset = pick([-2, -1, 1, 2, 3]);
  const isCube = difficulty === 'hard' && Math.random() > 0.5;
  const seq: number[] = [];
  for (let i = 0; i < 6; i++) {
    const n = startN + i;
    seq.push((isCube ? n * n * n : n * n) + offset);
  }
  const shown = seq.slice(0, 5);
  const answer = seq[5];
  const { options, correctIndex } = buildNumberOptions(answer, [-2, 2, -4, 5, 1]);
  const sign = offset >= 0 ? `+ ${offset}` : `- ${Math.abs(offset)}`;
  const expLabel = isCube ? 'n³' : 'n²';

  return {
    id: `ser_pow_${Date.now()}_${idx}`,
    category: 'series',
    subType: isCube ? 'Dãy lập phương lệch (n³ ± c)' : 'Dãy bình phương lệch (n² ± c)',
    subTypeEn: isCube ? 'Cubic Offset Series (n³ ± c)' : 'Square Offset Series (n² ± c)',
    difficulty,
    companyTags: ['Google', 'Amazon', 'VNG', 'Shopee'],
    recommendedSeconds: 50,
    prompt: `Tìm số tiếp theo trong dãy:\n\n${shown.join(' ,  ')} ,  ?`,
    promptEn: `Find the next number in this mathematical progression:\n\n${shown.join(' ,  ')} ,  ?`,
    options,
    optionsEn: options,
    correctIndex,
    hint: `So sánh từng số với bảng số chính phương (4, 9, 16, 25, 36, 49, 64, 81) hoặc lập phương (8, 27, 64, 125, 216).`,
    explanation: [
      `• Quy luật: Số thứ k có dạng **${expLabel} ${sign}** với n bắt đầu từ ${startN}.`,
      `• Chi tiết: ${shown.map((v, i) => `${startN + i}${isCube ? '³' : '²'} ${sign} = ${v}`).join(' ; ')}.`,
      `• Tiếp theo với n = ${startN + 5}: ${startN + 5}${isCube ? '³' : '²'} ${sign} = **${answer}**.`,
    ].join('\n'),
    proTip:
      'Học thuộc lòng bảng bình phương đến 20² và lập phương đến 10³ giúp bạn "nhìn phát ra ngay" dạng đề này trong chưa đầy 10 giây.',
  };
}

/** 5. Fibonacci / Running Sum Variant */
function genFibonacciVariant(difficulty: Difficulty, idx: number): Question {
  const a0 = randInt(2, 6);
  const a1 = randInt(a0 + 1, a0 + 6);
  const extra = difficulty === 'hard' ? pick([-1, 1, 2]) : 0;
  const seq = [a0, a1];
  for (let i = 0; i < 4; i++) {
    seq.push(seq[seq.length - 1] + seq[seq.length - 2] + extra);
  }
  const shown = seq.slice(0, 5);
  const answer = seq[5];
  const { options, correctIndex } = buildNumberOptions(answer, [-2, 2, -1, 3, -4]);

  return {
    id: `ser_fib_${Date.now()}_${idx}`,
    category: 'series',
    subType: 'Dãy tổng cộng dồn (Biến thể Fibonacci)',
    subTypeEn: 'Fibonacci-Style Sum Series',
    difficulty,
    companyTags: ['SHL', 'McKinsey', 'Grab'],
    recommendedSeconds: 45,
    prompt: `Tìm số thích hợp điền vào dấu (?):\n\n${shown.join(' ,  ')} ,  ?`,
    promptEn: `What number completes the sequence below?\n\n${shown.join(' ,  ')} ,  ?`,
    options,
    optionsEn: options,
    correctIndex,
    hint: 'Thử cộng 2 số liền trước nhau xem có ra (hoặc gần bằng) số thứ 3 không.',
    explanation: [
      `• Quy luật: Mỗi số bằng tổng 2 số ngay trước nó${extra !== 0 ? (extra > 0 ? ` cộng thêm ${extra}` : ` trừ đi ${Math.abs(extra)}`) : ''}.`,
      `• Kiểm chứng: ${shown[0]} + ${shown[1]}${extra ? (extra > 0 ? ` + ${extra}` : ` - ${Math.abs(extra)}`) : ''} = ${shown[2]} ; ${shown[2]} + ${shown[3]}${extra ? (extra > 0 ? ` + ${extra}` : ` - ${Math.abs(extra)}`) : ''} = ${shown[4]}.`,
      `• Đáp án: ${shown[3]} + ${shown[4]}${extra ? (extra > 0 ? ` + ${extra}` : ` - ${Math.abs(extra)}`) : ''} = **${answer}**.`,
    ].join('\n'),
    proTip:
      'Nếu dãy tăng theo tỷ lệ xấp xỉ 1.6 lần mỗi bước (không phải ×2), hãy nghĩ ngay đến Fibonacci hoặc tổng 2 số liền trước.',
  };
}

/** 6. Letter Sequence (Alphabet index shift) */
function genLetterSeries(difficulty: Difficulty, idx: number): Question {
  const alpha = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const start = randInt(0, 5);
  const step1 = randInt(2, 4);
  const stepInc = difficulty === 'easy' ? 0 : 1;

  const chars: string[] = [];
  const positions: number[] = [];
  let curr = start;
  let curStep = step1;
  for (let i = 0; i < 6; i++) {
    positions.push(curr % 26);
    chars.push(alpha[curr % 26]);
    curr += curStep;
    curStep += stepInc;
  }

  const shown = chars.slice(0, 5);
  const answerChar = chars[5];
  const ansPos = positions[5];
  const distractorChars = [
    alpha[(ansPos + 1) % 26],
    alpha[(ansPos + 25) % 26],
    alpha[(ansPos + 2) % 26],
  ];
  const opts = shuffle([answerChar, ...distractorChars]);

  return {
    id: `ser_let_${Date.now()}_${idx}`,
    category: 'series',
    subType: 'Dãy chữ cái (Quy đổi thứ tự A–Z)',
    subTypeEn: 'Alphabetical Shift Series',
    difficulty,
    companyTags: ['Big 4', 'FPT', 'Ngân hàng'],
    recommendedSeconds: 40,
    prompt: `Tìm chữ cái tiếp theo trong dãy (theo bảng chữ cái tiếng Anh A–Z):\n\n${shown.join(' ,  ')} ,  ?`,
    promptEn: `Which letter logically comes next in the alphabetical sequence (A–Z)?\n\n${shown.join(' ,  ')} ,  ?`,
    options: opts,
    optionsEn: opts,
    correctIndex: opts.indexOf(answerChar),
    hint: 'Quy đổi từng chữ cái sang số thứ tự (A=1, E=5, J=10, O=15, T=20, Y=25) rồi tìm quy luật bước nhảy.',
    explanation: [
      `• Quy đổi sang vị trí A=1..Z=26: ${shown.map((c, i) => `${c}(${positions[i] + 1})`).join(' → ')}.`,
      stepInc === 0
        ? `• Mỗi bước tăng đều **+${step1}** vị trí.`
        : `• Bước nhảy tăng dần: +${step1}, +${step1 + 1}, +${step1 + 2}, +${step1 + 3}, tiếp theo là **+${step1 + 4}**.`,
      `• Vị trí tiếp theo là ${ansPos + 1} → Chữ cái **${answerChar}**.`,
    ].join('\n'),
    proTip:
      'Ghi nhớ thần chú **EJOTY** (E=5, J=10, O=15, T=20, Y=25) để đổi chữ cái sang số chỉ trong 1 giây, không cần đếm nhẩm từ A!',
  };
}

export function generateNumberSeriesQuestions(
  count: number,
  difficulty: 'mixed' | Difficulty = 'mixed'
): Question[] {
  const gens = [
    genSecondOrder,
    genMultOffset,
    genInterleaved,
    genPowerOffset,
    genFibonacciVariant,
    genLetterSeries,
  ];
  const diffs: Difficulty[] = ['easy', 'medium', 'hard'];
  const out: Question[] = [];
  for (let i = 0; i < count; i++) {
    const d = difficulty === 'mixed' ? diffs[i % 3] : difficulty;
    out.push(gens[i % gens.length](d, i));
  }
  return shuffle(out);
}
