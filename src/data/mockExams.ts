import type { MockExamConfig } from '../types';

export const MOCK_EXAMS: MockExamConfig[] = [
  {
    id: 'mock_shl_verify_g_full',
    name: 'SHL Verify G+ Full (30 câu • 36 phút • CAT Adaptive)',
    company: 'SHL Official Standard • PwC • KPMG • HSBC',
    badge: 'CAT Adaptive • Chuẩn 100%',
    description:
      'Bám sát 100% thông số thật của SHL Verify G+: đúng 30 câu (10 Numerical + 10 Inductive + 10 Deductive) trong 36 phút (~72s/câu), độ khó tự động thích ứng (CAT) và khóa quay lại câu trước.',
    durationMinutes: 36,
    passPercentile: 70,
    lockBackNavigation: true,
    adaptive: true,
    allowCalculator: true,
    sections: [
      { category: 'numerical', count: 10, difficulty: 'mixed' },
      { category: 'inductive', count: 10, difficulty: 'mixed' },
      { category: 'deductive', count: 10, difficulty: 'mixed' },
    ],
    realWorldNotes: [
      'Cơ chế Adaptive CAT: trả lời đúng → câu kế tự nhảy lên độ khó cao hơn (trọng số điểm cao hơn); trả lời sai → hạ độ khó.',
      'Khóa quay lại câu trước (Forward-only navigation) giống 100% SHL Verify G+ thật.',
      'Khuyến nghị bật chế độ đề Tiếng Anh (EN) trên thanh menu để luyện đúng áp lực đọc thuật ngữ tài chính.',
    ],
  },
  {
    id: 'mock_big4',
    name: 'Big 4 Graduate & Advisory (Caselet Numerical + Verbal)',
    company: 'Deloitte • PwC • EY • KPMG',
    badge: 'Caselet Liên hoàn • T/F/CS',
    description:
      'Gồm các bộ Caselet Numerical đa bảng (1 bảng dữ liệu hỏi 3 câu liên tiếp) kết hợp Verbal True/False/Cannot Say và Ma trận hình chuẩn kỳ thi Big 4.',
    durationMinutes: 22,
    passPercentile: 72,
    lockBackNavigation: false,
    adaptive: false,
    allowCalculator: true,
    sections: [
      { category: 'numerical', count: 6, difficulty: 'mixed' },
      { category: 'verbal', count: 6, difficulty: 'mixed' },
      { category: 'inductive', count: 6, difficulty: 'mixed' },
    ],
    realWorldNotes: [
      'Mỗi bộ Numerical / Verbal Caselet gồm 3 câu hỏi xoay quanh cùng 1 bảng số liệu hoặc đoạn văn — giống hệt cấu trúc SHL & Kenexa.',
      'Mảng Advisory / Consulting của Big 4 thường yêu cầu phân vị ≥ 75th.',
    ],
  },
  {
    id: 'mock_shopee_grab',
    name: 'Tech & Super-App MT / Business Analyst Sprint',
    company: 'Shopee • Grab • VNG • TikTok',
    badge: 'Tốc độ cao • CAT Adaptive',
    description:
      'Áp lực tốc độ cao (~55s/câu) đánh giá dữ liệu thương mại điện tử, suy luận ràng buộc, dãy số và tư duy hình ảnh theo cơ chế thích ứng.',
    durationMinutes: 18,
    passPercentile: 75,
    lockBackNavigation: true,
    adaptive: true,
    allowCalculator: true,
    sections: [
      { category: 'numerical', count: 6, difficulty: 'mixed' },
      { category: 'deductive', count: 5, difficulty: 'mixed' },
      { category: 'series', count: 5, difficulty: 'mixed' },
      { category: 'inductive', count: 4, difficulty: 'mixed' },
    ],
    realWorldNotes: [
      'Vòng test MT & BA của Shopee / Grab nổi tiếng ít thời gian — hãy dùng phím tắt A/B/C/D và máy tính SHL.',
      'Kết hợp thuật toán Adaptive tăng độ khó liên tục nếu bạn đúng chuỗi liên tiếp.',
    ],
  },
  {
    id: 'mock_daily_sprint',
    name: 'Daily 10-Minute Warmup (Khởi động 5 kỹ năng)',
    company: 'Tất cả doanh nghiệp',
    badge: '10 câu • 10 phút',
    description:
      'Bài khởi động nhanh 10 phút trộn đều cả 5 nhóm tư duy giúp giữ nhịp độ đọc đề tiếng Anh và phản xạ tính nhẩm mỗi ngày.',
    durationMinutes: 10,
    passPercentile: 65,
    lockBackNavigation: false,
    adaptive: false,
    allowCalculator: true,
    sections: [
      { category: 'inductive', count: 2, difficulty: 'mixed' },
      { category: 'numerical', count: 2, difficulty: 'mixed' },
      { category: 'deductive', count: 2, difficulty: 'mixed' },
      { category: 'verbal', count: 2, difficulty: 'mixed' },
      { category: 'series', count: 2, difficulty: 'mixed' },
    ],
    realWorldNotes: [
      'Lý tưởng để làm 1–2 lần mỗi ngày trong 2 tuần trước ngày thi thật.',
    ],
  },
];
