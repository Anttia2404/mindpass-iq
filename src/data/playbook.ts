export interface PlaybookSection {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  keyFramework: string;
  rules: {
    name: string;
    detail: string;
    example?: string;
  }[];
  commonTraps: string[];
}

export const PLAYBOOK_SECTIONS: PlaybookSection[] = [
  {
    id: 'time_strategy',
    title: 'Chiến thuật Quản trị Thời gian & Tâm lý Phòng thi',
    subtitle: '80% ứng viên rớt không phải vì không biết làm, mà vì sa lầy 4 phút ở 1 câu khó.',
    badge: 'Sống còn',
    keyFramework: 'Quy tắc 30-60-90 giây',
    rules: [
      {
        name: '30 giây đầu: Nhận diện cấu trúc',
        detail:
          'Nếu là câu Số liệu, đọc câu hỏi TRƯỚC khi nhìn bảng/biểu đồ. Nếu là câu Hình ảnh, chỉ khóa mắt vào 1 thuộc tính dễ nhất.',
      },
      {
        name: 'Mốc 75–90 giây: Ngưỡng cắt lỗ (Stop-Loss)',
        detail:
          'Khi đồng hồ quá 75 giây mà bạn chưa tìm ra hướng giải, hãy dùng phương pháp loại trừ 1–2 đáp án vô lý, chọn đáp án hợp lý nhất rồi ĐI TIẾP ngay. Trong SHL, mỗi câu có trọng số gần tương đương nhau!',
      },
      {
        name: 'Không bao giờ để trống câu cuối',
        detail:
          'Hầu hết bài test SHL, Big 4, Shopee không trừ điểm câu sai (trừ khi ghi rõ). Còn 15 giây cuối hãy điền nốt các câu chưa kịp làm.',
      },
    ],
    commonTraps: [
      'Cố tính chính xác đến 3 chữ số thập phân khi 4 đáp án cách xa nhau tới 10–20%.',
      'Thay đổi đáp án vào giây cuối vì hoảng loạn dù không tìm ra lỗi sai cụ thể.',
    ],
  },
  {
    id: 'inductive_playbook',
    title: 'Khung giải nhanh Hình ảnh & Ma trận (SHL / Raven’s)',
    subtitle: 'Ghi nhớ từ khóa S-R-C-P-F để quét sạch quy luật trong 20 giây.',
    badge: 'Inductive',
    keyFramework: 'Checklist S-R-C-P-F',
    rules: [
      {
        name: 'S — Shape (Hình dạng & Chu kỳ Latin)',
        detail:
          'Trong ma trận 3×3, kiểm tra ngay xem mỗi hàng/cột có đủ 3 loại hình khác nhau không. Chỉ riêng bước này thường loại được ngay 2/4 đáp án.',
      },
      {
        name: 'R — Rotation (Góc xoay 45° / 90° / 180°)',
        detail:
          'Với hình có đỉnh nhọn hoặc 2 kim đồng hồ, tách riêng từng kim ra đếm bước nhảy theo chiều kim đồng hồ (CW) hoặc ngược chiều (CCW).',
      },
      {
        name: 'C — Count (Số lượng chấm / cạnh / đường)',
        detail:
          'Đếm số chấm, số cạnh (Tam giác=3, Vuông=4, Ngũ giác=5, Lục giác=6) hoặc tổng số phần tử theo từng hàng.',
      },
      {
        name: 'P — Position (Di chuyển trên lưới 3×3)',
        detail:
          'Theo dõi quỹ đạo từng ký hiệu đi dọc 8 ô viền ngoài hoặc chạy chéo. Đừng bị rối khi 2 ký hiệu chồng lên nhau ở bước giữa!',
      },
      {
        name: 'F — Fill / Shading (Rỗng → Sọc → Đặc)',
        detail:
          'Kiểu tô màu thường lặp chu kỳ 2 (đặc ↔ rỗng) hoặc chu kỳ 3 (rỗng → nhạt/sọc → đặc).',
      },
    ],
    commonTraps: [
      'Nhìn toàn bộ hình cùng lúc thay vì tách từng thuộc tính để loại trừ dần.',
      'Nhầm hướng xoay khi hình đi từ hàng trên xuống hàng dưới.',
    ],
  },
  {
    id: 'numerical_playbook',
    title: 'Công thức & Mẹo Tính nhẩm Số liệu (SHL / Big 4 / Consulting)',
    subtitle: 'Làm chủ 5 công thức xuất hiện trong 90% bài thi Numerical.',
    badge: 'Numerical',
    keyFramework: '5 Công thức Vàng + Ước lượng nhanh',
    rules: [
      {
        name: '1. Tăng trưởng % (Growth Rate)',
        detail: '(Mới − Cũ) / Cũ × 100% = (Mới / Cũ − 1) × 100%.',
        example: 'Từ 420 lên 483: chênh 63; 10% là 42, 5% là 21 → 42+21=63 → đúng 15%!',
      },
      {
        name: '2. Hoàn nguyên phần trăm (Reverse %)',
        detail: 'Giảm 20% còn 80% → muốn tìm giá gốc phải chia 0.8 (tức nhân 1.25). Tăng 25% thành 125% → chia 1.25 (nhân 0.8).',
        example: 'Giá sau giảm 20% là 38,400 → Giá gốc = 38,400 / 0.8 = 48,000.',
      },
      {
        name: '3. Tăng trưởng nối tiếp / Thị phần × Quy mô',
        detail: 'Luôn nhân các hệ số (1 ± r₁) × (1 ± r₂), không bao giờ cộng trừ thẳng hai tỷ lệ %.',
        example: 'Tăng 20% rồi giảm 10%: 1.20 × 0.90 = 1.08 → tăng ròng 8% (không phải 10%).',
      },
      {
        name: '4. Quy đổi ngoại tệ nhiều bước',
        detail: 'Đổi đơn giá sang đồng tiền đích trước rồi mới nhân sản lượng để tránh tràn số 0 trên máy tính.',
      },
      {
        name: '5. Quy tắc 72 (Ước lượng tăng trưởng kép CAGR)',
        detail: 'Số năm để một giá trị tăng gấp đôi ≈ 72 / (% tăng trưởng mỗi năm).',
        example: 'Tăng trưởng 12%/năm → mất khoảng 72/12 = 6 năm để gấp đôi.',
      },
    ],
    commonTraps: [
      'Chia nhầm cho giá trị kỳ sau thay vì giá trị kỳ gốc.',
      'Nhầm giữa Lợi nhuận tuyệt đối (tỷ VND) và Biên lợi nhuận (%).',
      'Quên đọc đơn vị ở tiêu đề bảng ("nghìn USD" vs "triệu USD").',
    ],
  },
  {
    id: 'verbal_deductive_playbook',
    title: 'Tránh bẫy Verbal (T/F/CS) & Logic Điều kiện',
    subtitle: 'Phân biệt chính xác ranh giới mong manh giữa "Sai" và "Không đủ dữ kiện".',
    badge: 'Verbal & Logic',
    keyFramework: 'Nguyên tắc Vũ trụ Đóng + Phản đảo',
    rules: [
      {
        name: 'Đúng (True)',
        detail: 'Phải suy ra chắc chắn 100% từ đoạn văn (thường được paraphrase lại câu chữ).',
      },
      {
        name: 'Sai (False)',
        detail: 'Phải MÂU THUẪN TRỰC TIẾP với một dữ kiện có trong đoạn văn (ví dụ: ngược chiều so sánh, khái quát thành "mọi/luôn luôn" khi đoạn văn giới hạn).',
      },
      {
        name: 'Không đủ dữ kiện (Cannot Say)',
        detail:
          'Đoạn văn KHÔNG khẳng định cũng KHÔNG phủ định — đặc biệt khi câu hỏi chèn thêm khái niệm mới, nhóm đối tượng mới hoặc kiến thức ngoài đời thực.',
      },
      {
        name: 'Logic Điều kiện & Phản đảo',
        detail:
          '"Nếu A thì B" (A → B) CHỈ tương đương với "Không B thì Không A" (¬B → ¬A). Đặc biệt: "Chỉ những A mới B" có chiều là B → A!',
      },
    ],
    commonTraps: [
      'Dùng kiến thức xã hội/kinh tế bên ngoài để chọn Đúng/Sai thay vì bám chặt đoạn văn.',
      'Tự suy ra B → A từ tiền đề A → B.',
    ],
  },
  {
    id: 'pg_games_playbook',
    title: 'Chiến thuật Phá đảo Game Tư duy P&G / Aon (cut-e)',
    subtitle: 'Bộ 3 bài thi Switch – Digit – Grid quyết định 70% tỷ lệ rớt vòng đầu của P&G & FMCG.',
    badge: 'P&G / Aon',
    keyFramework: 'Neo ký hiệu & Kiểm tra chẵn/lẻ',
    rules: [
      {
        name: 'Switch Challenge — Kỹ thuật "Theo dõi 1–2 ký hiệu neo"',
        detail:
          'Đừng cố dịch cả 4 ký hiệu cùng lúc! Hãy nhìn ký hiệu thứ 1 ở đầu ra xem nó đến từ vị trí nào ở đầu vào → tìm ngay chữ số đầu tiên của mã 4 số, loại ngay 2–3 đáp án sai trong 3 giây!',
        example: 'Đầu vào: ● ▲ ■ ◆ | Đầu ra: ■ ● ◆ ▲ → Vị trí 1 đầu ra là ■ (từ vị trí 3 đầu vào) → Mã bắt đầu bằng 3xxx!',
      },
      {
        name: 'Switch Challenge 2 tầng — Chạy xuôi tầng đã biết trước',
        detail:
          'Nếu tầng trên đã biết mã (ví dụ 2413), hãy nhẩm nhanh kết quả trung gian rồi so sánh với đầu ra cuối cùng để tìm tầng dấu hỏi (?).',
      },
      {
        name: 'Digit Challenge — Giải từ phép nhân / chia trước',
        detail:
          'Với phương trình dạng `[ ] × [ ] + [ ] = 31`, luôn tìm cặp tích gần mục tiêu nhất (ví dụ 4×7=28 → còn thiếu 3 → 4×7+3=31, không trùng số nào!).',
      },
      {
        name: 'Grid Challenge — Gom nhóm hình học (Chunking)',
        detail:
          'Đừng nhớ từng tọa độ rời rạc ("hàng 2 cột 3")! Hãy nối các chấm phát sáng trong đầu thành một hình quen thuộc (chữ L, đường chéo, tam giác) và giữ nguyên ảnh đó trong khi trả lời câu hỏi đối xứng.',
      },
    ],
    commonTraps: [
      'Trong Switch Challenge, đọc ngược chiều quy ước (nhớ quy ước chuẩn: mã "3142" nghĩa là vị trí 1 mới lấy phần tử ở vị trí 3 cũ).',
      'Trong Digit Challenge, dùng lặp lại cùng 1 chữ số (luật P&G bắt buộc dùng các chữ số 1–9 KHÁC NHAU trong cùng 1 phương trình!).',
    ],
  },
];
