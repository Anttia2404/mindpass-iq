import type { MockExamConfig } from '../types';

export const MOCK_EXAMS: MockExamConfig[] = [
  {
    id: 'mock_shl_verify_g',
    name: 'SHL Verify G+ (Chuẩn Tập đoàn & Ngân hàng)',
    company: 'SHL / PwC / KPMG / HSBC',
    badge: 'Khóa quay lại giống thi thật',
    description:
      'Mô phỏng cấu trúc bài test năng lực tổng hợp Verify G+ nổi tiếng nhất thế giới: kết hợp Numerical, Inductive và Deductive dưới áp lực thời gian chặt.',
    durationMinutes: 18,
    passPercentile: 70,
    lockBackNavigation: true,
    allowCalculator: true,
    sections: [
      { category: 'numerical', count: 5, difficulty: 'mixed' },
      { category: 'inductive', count: 6, difficulty: 'mixed' },
      { category: 'deductive', count: 5, difficulty: 'mixed' },
    ],
    realWorldNotes: [
      'SHL Verify G+ thật không cho phép quay lại câu trước (đã bật chế độ khóa quay lại).',
      'Được sử dụng máy tính bỏ túi tích hợp và giấy nháp.',
      'Mốc cạnh tranh để vượt vòng sàng lọc thường từ phân vị 70% trở lên.',
    ],
  },
  {
    id: 'mock_big4',
    name: 'Big 4 Graduate & Advisory Assessment',
    company: 'Deloitte • PwC • EY • KPMG',
    badge: 'Numerical + Verbal T/F/CS',
    description:
      'Tập trung đúng 3 kỹ năng sàng lọc cốt lõi của kỳ tuyển dụng Fresh Graduate & Internship tại Big 4: Đọc hiểu T/F/Cannot Say, Số liệu tài chính và Ma trận hình.',
    durationMinutes: 16,
    passPercentile: 70,
    lockBackNavigation: false,
    allowCalculator: true,
    sections: [
      { category: 'numerical', count: 5, difficulty: 'mixed' },
      { category: 'verbal', count: 5, difficulty: 'mixed' },
      { category: 'inductive', count: 5, difficulty: 'mixed' },
    ],
    realWorldNotes: [
      'Chú trọng bẫy "Cannot Say" trong Verbal và bẫy đơn vị/tỷ trọng trong Numerical.',
      'Mảng Advisory / Consulting thường yêu cầu mốc cao hơn (75%+).',
    ],
  },
  {
    id: 'mock_shopee_grab',
    name: 'Tech & Super-App MT / Business Analyst',
    company: 'Shopee • Grab • VNG • TikTok',
    badge: 'Tốc độ cao • Dữ liệu & Logic',
    description:
      'Áp lực tốc độ cao chuyên đánh giá khả năng đọc dữ liệu kinh doanh, suy luận ràng buộc và nhận diện quy luật dãy số nhanh.',
    durationMinutes: 15,
    passPercentile: 75,
    lockBackNavigation: false,
    allowCalculator: true,
    sections: [
      { category: 'numerical', count: 5, difficulty: 'mixed' },
      { category: 'deductive', count: 4, difficulty: 'mixed' },
      { category: 'series', count: 5, difficulty: 'mixed' },
      { category: 'inductive', count: 4, difficulty: 'mixed' },
    ],
    realWorldNotes: [
      'Các công ty công nghệ ưu tiên tốc độ xử lý chính xác dưới áp lực thời gian (trung bình ~50 giây/câu).',
      'Cân bằng giữa độ chính xác và không sa lầy quá 90 giây vào 1 câu khó.',
    ],
  },
  {
    id: 'mock_daily_sprint',
    name: 'Daily 10-Minute Warmup (Luyện phản xạ mỗi ngày)',
    company: 'Tất cả doanh nghiệp',
    badge: '10 câu • 10 phút',
    description:
      'Bài tập khởi động 10 phút trộn đều cả 5 nhóm tư duy giúp duy trì phong độ và tăng dần tốc độ đọc đề mỗi ngày trước kỳ phỏng vấn.',
    durationMinutes: 10,
    passPercentile: 65,
    lockBackNavigation: false,
    allowCalculator: true,
    sections: [
      { category: 'inductive', count: 2, difficulty: 'mixed' },
      { category: 'numerical', count: 2, difficulty: 'mixed' },
      { category: 'deductive', count: 2, difficulty: 'mixed' },
      { category: 'verbal', count: 2, difficulty: 'mixed' },
      { category: 'series', count: 2, difficulty: 'mixed' },
    ],
    realWorldNotes: [
      'Lý tưởng để làm vào buổi sáng hoặc trước giờ thi thật 1–2 ngày để não bộ "nóng máy".',
    ],
  },
];
