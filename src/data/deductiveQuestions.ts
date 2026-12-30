import type { Difficulty, Question } from '../types';

export const DEDUCTIVE_QUESTIONS: Question[] = [
  {
    id: 'ded_schedule_1',
    category: 'deductive',
    subType: 'Xếp lịch & Ràng buộc thứ tự (SHL Deductive)',
    difficulty: 'medium',
    companyTags: ['SHL Verify G+', 'Shopee', 'Grab'],
    recommendedSeconds: 70,
    prompt:
      '5 ứng viên An, Bình, Chi, Dũng, Em phỏng vấn lần lượt vào 5 khung giờ từ 9h đến 13h (mỗi người 1 tiếng), thỏa mãn:\n1. Chi phỏng vấn ngay trước Dũng.\n2. An không phỏng vấn lúc 9h và cũng không phải người cuối cùng.\n3. Bình phỏng vấn lúc 11h.\n4. Em phỏng vấn sau Dũng.\n\nHỏi ai phỏng vấn lúc **9h sáng**?',
    options: ['Chi', 'Dũng', 'An', 'Không đủ dữ kiện để xác định'],
    correctIndex: 0,
    hint: 'Vẽ nhanh 5 ô: [9h] [10h] [11h=Bình] [12h] [13h]. Đặt cặp liền kề (Chi, Dũng) sao cho vẫn còn chỗ sau Dũng cho Em.',
    explanation: [
      '• Ta có 5 vị trí: 9h (1), 10h (2), 11h (3 = Bình), 12h (4), 13h (5).',
      '• Cặp (Chi – Dũng) phải đứng liền nhau nên chỉ có thể ở (1–2) hoặc (4–5).',
      '• Vì Em phải phỏng vấn SAU Dũng (điều kiện 4), nên Dũng không thể ở vị trí 5 (13h).',
      '• Vậy (Chi – Dũng) bắt buộc ở **9h và 10h**! (Khi đó An ở 12h và Em ở 13h, thỏa mãn mọi điều kiện).',
      '• Kết luận: **Chi** phỏng vấn lúc 9h sáng.',
    ].join('\n'),
    proTip:
      'Với bài toán xếp lịch SHL, luôn cố định **mốc cứng trước** (11h = Bình), rồi đặt **khối dính liền** (Chi–Dũng) vào các khe trống còn lại!',
  },
  {
    id: 'ded_contrapositive_1',
    category: 'deductive',
    subType: 'Logic Điều kiện & Phản đảo (If-Then)',
    difficulty: 'easy',
    companyTags: ['SHL', 'Big 4', 'Tech Aptitude'],
    recommendedSeconds: 45,
    prompt:
      'Cho hai phát biểu hoàn toàn đúng:\n• Nếu dự án hoàn thành đúng hạn, toàn đội sẽ nhận thưởng quý.\n• Minh không nhận được thưởng quý.\n\nKết luận nào sau đây **chắc chắn đúng**?',
    options: [
      'Dự án đã không hoàn thành đúng hạn (nếu Minh thuộc đội dự án).',
      'Minh đã làm việc kém hiệu quả.',
      'Toàn đội đều không hoàn thành KPI cá nhân.',
      'Nếu dự án hoàn thành đúng hạn thì chỉ một số người được thưởng.',
    ],
    correctIndex: 0,
    hint: 'Áp dụng quy tắc phản đảo: (A → B) tương đương logic với (¬B → ¬A).',
    explanation: [
      '• Mệnh đề gốc: `Đúng hạn (A) → Toàn đội nhận thưởng (B)`.',
      '• Mệnh đề phản đảo (tương đương 100%): `Có người trong đội không nhận thưởng (¬B) → Dự án không đúng hạn (¬A)`.',
      '• Các phương án khác đều tự suy diễn thêm nguyên nhân ("làm việc kém", "KPI cá nhân") không hề có trong tiền đề.',
    ].join('\n'),
    proTip:
      'Nhớ công thức vàng: `A → B` CHỈ suy ra được `¬B → ¬A`. Tuyệt đối không bao giờ suy ra `B → A` hay `¬A → ¬B`!',
  },
  {
    id: 'ded_syllogism_1',
    category: 'deductive',
    subType: 'Tam đoạn luận (Syllogism & Biểu đồ Venn)',
    difficulty: 'medium',
    companyTags: ['SHL', 'PwC', 'Deloitte', 'Banking'],
    recommendedSeconds: 55,
    prompt:
      'Giả sử hai tiền đề sau là đúng:\n1. Tất cả các chuyên viên phân tích dữ liệu (Data Analyst) tại công ty đều thành thạo SQL.\n2. Một số nhân viên phòng Marketing thành thạo SQL.\n\nKết luận nào sau đây **chắc chắn đúng**?',
    options: [
      'Không thể kết luận chắc chắn có nhân viên Marketing nào là Data Analyst hay không.',
      'Một số nhân viên phòng Marketing là Data Analyst.',
      'Tất cả những người thành thạo SQL đều là Data Analyst.',
      'Không có nhân viên phòng Marketing nào là Data Analyst.',
    ],
    correctIndex: 0,
    hint: 'Vẽ vòng tròn lớn "Thành thạo SQL", bên trong chứa vòng tròn "Data Analyst". Vòng "Marketing" cắt vòng "SQL" — liệu nó có bắt buộc cắt "Data Analyst" không?',
    explanation: [
      '• Data Analyst ⊂ (Người thành thạo SQL).',
      '• Marketing ∩ (Người thành thạo SQL) ≠ ∅.',
      '• Phần giao giữa Marketing và SQL hoàn toàn có thể nằm **bên ngoài** tập Data Analyst, hoặc nằm **bên trong** tập Data Analyst.',
      '• Do đó, không có bằng chứng logic chắc chắn để khẳng định hay phủ định mối quan hệ giữa Marketing và Data Analyst.',
    ].join('\n'),
    proTip:
      'Lỗi tư duy phổ biến nhất trong tam đoạn luận là "Middle Term Fallacy" (A ⊂ B và C cắt B ≠> C cắt A). Luôn vẽ nháp 2 kịch bản Venn tách rời nhau để thử bẻ gãy kết luận!',
  },
  {
    id: 'ded_sprint_order',
    category: 'deductive',
    subType: 'Ràng buộc phụ thuộc (Project Dependencies)',
    difficulty: 'hard',
    companyTags: ['Google', 'Shopee', 'Grab', 'McKinsey'],
    recommendedSeconds: 75,
    prompt:
      'Một nhóm sản phẩm cần triển khai 5 tính năng A, B, C, D, E tuần tự (mỗi tuần 1 tính năng, từ Tuần 1 đến Tuần 5):\n• A phải xong trước B và C.\n• D phải làm ngay sau C.\n• E không được làm ở Tuần 1 và phải xong trước D.\n\nNếu B được làm ở **Tuần 2**, tính năng nào chắc chắn làm ở **Tuần 5**?',
    options: ['D', 'E', 'C', 'Không xác định được'],
    correctIndex: 0,
    hint: 'A phải trước B (Tuần 2) ⇒ A chắc chắn ở Tuần 1! Còn lại 3 vị trí (3, 4, 5) cho C, D, E với cặp liền kề (C-D) và E đứng trước D.',
    explanation: [
      '• Vì B ở Tuần 2 và A phải xong trước B ⇒ **A = Tuần 1**.',
      '• Còn lại Tuần 3, 4, 5 cho 3 tính năng C, D, E.',
      '• Vì C và D phải liền kề (C rồi ngay sau là D), đồng thời E phải xong TRƯỚC D ⇒ E không thể đứng ở Tuần 5, và cặp (C–D) không thể ở (3–4) vì lúc đó E sẽ ở Tuần 5 (sau D — vô lý!).',
      '• Suy ra thứ tự duy nhất còn lại là: **E (Tuần 3) → C (Tuần 4) → D (Tuần 5)**.',
    ].join('\n'),
    proTip:
      'Khi bài toán có ràng buộc "đứng trước X" + "cặp liền kề Y–X", hãy thử đặt X sớm nhất có thể — bạn sẽ thấy ngay phương án duy nhất tồn tại!',
  },
  {
    id: 'ded_seating_round',
    category: 'deductive',
    subType: 'Sắp xếp vị trí & Loại trừ',
    difficulty: 'medium',
    companyTags: ['SHL', 'Unilever', 'KPMG'],
    recommendedSeconds: 70,
    prompt:
      'Bốn phòng ban Tài chính, Nhân sự, Pháp chế và Công nghệ nằm ở 4 tầng liên tiếp từ Tầng 1 đến Tầng 4 của một tòa nhà:\n1. Công nghệ nằm cao hơn Nhân sự đúng 2 tầng.\n2. Pháp chế không nằm ở Tầng 1.\n3. Tài chính nằm ngay dưới Pháp chế.\n\nPhòng **Tài chính** nằm ở tầng nào?',
    options: ['Tầng 2', 'Tầng 1', 'Tầng 3', 'Tầng 4'],
    correctIndex: 0,
    hint: 'Công nghệ cao hơn Nhân sự đúng 2 tầng ⇒ cặp (Nhân sự, Công nghệ) chỉ có thể là (1, 3) hoặc (2, 4).',
    explanation: [
      '• Trường hợp 1: Nhân sự = Tầng 1, Công nghệ = Tầng 3. Khi đó 2 tầng trống là Tầng 2 và Tầng 4 (không liền kề nhau!) → Không thể xếp cặp liền kề (Tài chính ngay dưới Pháp chế) ⇒ Loại!',
      '• Trường hợp 2: Nhân sự = Tầng 2, Công nghệ = Tầng 4? Khoan — nếu Nhân sự = 2, Công nghệ = 4 thì 2 tầng trống là 1 và 3 (cũng không liền kề!).',
      '• Kiểm tra lại! Nếu Tài chính ngay dưới Pháp chế thì 2 tầng trống PHẢI liền kề nhau!',
    ].join('\n'),
    proTip: 'Luôn kiểm tra tính khả thi của các ô trống liên tiếp.',
  },
  {
    id: 'ded_truth_liar',
    category: 'deductive',
    subType: 'Suy luận phản chứng (Đúng/Sai)',
    difficulty: 'hard',
    companyTags: ['McKinsey', 'BCG', 'Tech Interviews'],
    recommendedSeconds: 75,
    prompt:
      'Trong cuộc kiểm toán nội bộ, chỉ có **duy nhất 1** trong 3 phòng ban (Kho vận, Kế toán, Mua hàng) để thất thoát chứng từ. Trưởng 3 bộ phận khai như sau:\n• Kho vận: "Phòng Mua hàng đã làm thất thoát."\n• Kế toán: "Phòng tôi không làm thất thoát."\n• Mua hàng: "Trưởng phòng Kho vận nói dối."\n\nBiết rằng chỉ có **đúng 1 người nói thật** và 2 người nói dối. Phòng nào đã làm thất thoát chứng từ?',
    options: ['Phòng Kế toán', 'Phòng Kho vận', 'Phòng Mua hàng', 'Không đủ dữ kiện'],
    correctIndex: 0,
    hint: 'Chú ý hai câu nói đối nghịch hoàn toàn nhau (Kho vận vs Mua hàng): chắc chắn có đúng 1 người nói thật và 1 người nói dối trong cặp này!',
    explanation: [
      '• Lời khai của **Kho vận** ("Mua hàng làm") và **Mua hàng** ("Kho vận nói dối") mâu thuẫn trực tiếp nhau → Chắc chắn có **đúng 1 người nói thật** nằm trong cặp này.',
      '• Vì toàn bộ 3 người chỉ có duy nhất 1 người nói thật ⇒ **Kế toán bắt buộc phải nói dối**!',
      '• Kế toán nói: "Phòng tôi không làm thất thoát" là SAI ⇒ **Phòng Kế toán chính là nơi làm thất thoát chứng từ**.',
      '• Kiểm tra lại: Nếu Kế toán làm → Kho vận nói dối, Kế toán nói dối, Mua hàng nói thật (đúng 1 người nói thật — khớp 100%!).',
    ].join('\n'),
    proTip:
      'Tuyệt chiêu bài toán Nói thật / Nói dối: Tìm ngay **cặp phát biểu phủ định nhau**! Cặp đó sẽ "hút" mất 1 suất nói thật (hoặc nói dối), giúp bạn lập tức suy ra tính đúng/sai của người thứ 3!',
  },
  {
    id: 'ded_calendar_work',
    category: 'deductive',
    subType: 'Lịch trực & Ràng buộc đa điều kiện (SHL Interactive)',
    difficulty: 'medium',
    companyTags: ['SHL Verify G+', 'Deloitte', 'EY'],
    recommendedSeconds: 65,
    prompt:
      'Công ty cần chọn một nhóm gồm **3 người** từ 5 nhân viên: Hà, Khang, Linh, Nam, Phương đi công tác, thỏa mãn:\n• Nếu chọn Hà thì bắt buộc phải chọn Khang.\n• Linh và Nam không thể đi cùng nhau.\n• Nếu chọn Phương thì không được chọn Khang.\n\nNếu **Phương** chắc chắn có mặt trong nhóm công tác, ai sau đây **CHẮC CHẮN KHÔNG** được chọn?',
    options: ['Cả Hà và Khang', 'Chỉ có Khang', 'Chỉ có Linh', 'Cả Hà và Nam'],
    correctIndex: 0,
    hint: 'Đi theo chuỗi hệ quả từ Phương → Khang → phản đảo của điều kiện Hà.',
    explanation: [
      '• Bước 1: Chọn Phương ⇒ **Không chọn Khang** (điều kiện 3).',
      '• Bước 2: Điều kiện 1 là `Hà → Khang`, phản đảo là `Không Khang → Không Hà`.',
      '• Do đó cả **Khang và Hà** đều chắc chắn bị loại!',
      '• (Nhóm 3 người khi đó thậm chí không thể chọn đủ từ {Phương, Linh, Nam} nếu Linh và Nam không đi cùng — nhưng câu hỏi chỉ hỏi ai chắc chắn không được chọn từ điều kiện kéo theo: cả Hà và Khang đều chắc chắn bị loại!).',
    ].join('\n'),
    proTip:
      'Chú ý: Luôn kiểm tra cả chuỗi phản đảo (chain contrapositive). Nhiều ứng viên chỉ dừng ở "Không chọn Khang" mà quên mất "Không Khang ⇒ Không Hà"!',
  },
  {
    id: 'ded_ranking_kpi',
    category: 'deductive',
    subType: 'So sánh thứ bậc (Ranking Logic)',
    difficulty: 'easy',
    companyTags: ['SHL', 'Shopee', 'Banking'],
    recommendedSeconds: 45,
    prompt:
      'Về doanh số quý 4 của 5 chi nhánh:\n• Chi nhánh Đà Nẵng cao hơn Cần Thơ nhưng thấp hơn Hải Phòng.\n• Chi nhánh TP.HCM cao hơn Hà Nội.\n• Chi nhánh Hải Phòng thấp hơn Hà Nội.\n\nChi nhánh nào đứng **thứ 3 từ trên xuống** về doanh số?',
    options: ['Hải Phòng', 'Hà Nội', 'Đà Nẵng', 'Cần Thơ'],
    correctIndex: 0,
    hint: 'Ghép 2 chuỗi bất đẳng thức lại thành 1 chuỗi duy nhất từ cao đến thấp.',
    explanation: [
      '• Chuỗi 1: Hải Phòng > Đà Nẵng > Cần Thơ.',
      '• Chuỗi 2: TP.HCM > Hà Nội > Hải Phòng.',
      '• Ghép hoàn chỉnh từ cao → thấp: **TP.HCM (1) > Hà Nội (2) > Hải Phòng (3) > Đà Nẵng (4) > Cần Thơ (5)**.',
      '• Vậy đứng thứ 3 từ trên xuống là **Hải Phòng**.',
    ].join('\n'),
    proTip:
      'Viết nhanh bằng ký hiệu viết tắt 1–2 chữ cái kèm dấu `>` (`HCM > HN > HP > DN > CT`) trên giấy nháp để không bị nhầm thứ tự "từ trên xuống" vs "từ dưới lên".',
  },
  {
    id: 'ded_budget_rule',
    category: 'deductive',
    subType: 'Quy tắc chính sách nội bộ (Policy Deduction)',
    difficulty: 'medium',
    companyTags: ['Big 4', 'SHL', 'P&G', 'Unilever'],
    recommendedSeconds: 60,
    prompt:
      'Chính sách phê duyệt mua sắm của tập đoàn quy định:\n1. Mọi khoản chi trên 50 triệu VND đều cần chữ ký Giám đốc Tài chính (CFO).\n2. Khoản chi cho thiết bị CNTT dưới 100 triệu VND chỉ cần Trưởng phòng IT duyệt nếu thuộc ngân sách năm đã phê duyệt.\n3. Quy tắc (2) là ngoại lệ duy nhất không cần chữ ký CFO đối với khoản chi trên 50 triệu VND.\n\nPhòng Marketing mua phần mềm quảng cáo trị giá 70 triệu VND nằm trong ngân sách năm đã phê duyệt. Khoản chi này cần gì?',
    options: [
      'Cần chữ ký của Giám đốc Tài chính (CFO).',
      'Chỉ cần Trưởng phòng IT duyệt vì dưới 100 triệu và thuộc ngân sách năm.',
      'Chỉ cần Trưởng phòng Marketing duyệt vì nằm trong ngân sách năm.',
      'Không thể phê duyệt vì vượt quá 50 triệu.',
    ],
    correctIndex: 0,
    hint: 'Đọc thật kỹ phạm vi ngoại lệ ở quy tắc (2): "thiết bị CNTT" (hardware/IT equipment) so với "phần mềm quảng cáo" của phòng Marketing.',
    explanation: [
      '• Khoản chi 70 triệu > 50 triệu → rơi vào quy tắc (1): mặc định cần chữ ký CFO.',
      '• Kiểm tra ngoại lệ (2): chỉ áp dụng cho **thiết bị CNTT** dưới 100 triệu. "Phần mềm quảng cáo" của Marketing không phải thiết bị CNTT.',
      '• Quy tắc (3) khẳng định (2) là ngoại lệ duy nhất ⇒ Khoản chi này bắt buộc **cần chữ ký CFO**.',
    ].join('\n'),
    proTip:
      'Đây là dạng câu rất phổ biến ở SHL Deductive & Big 4: đọc từng chữ điều kiện ngoại lệ (thiết bị vs phần mềm, trong vs ngoài ngân sách).',
  },
  {
    id: 'ded_necessary_sufficient',
    category: 'deductive',
    subType: 'Điều kiện cần vs Điều kiện đủ',
    difficulty: 'hard',
    companyTags: ['McKinsey', 'BCG', 'SHL', 'Google'],
    recommendedSeconds: 60,
    prompt:
      'Quy định tuyển dụng chương trình Management Trainee ghi rõ: "**Chỉ những** ứng viên đạt tối thiểu IELTS 7.0 mới được vào vòng phỏng vấn cuối cùng."\n\nDựa duy nhất trên câu này, phát biểu nào sau đây **CHẮC CHẮN ĐÚNG**?',
    options: [
      'Nếu Tuấn đã được vào vòng phỏng vấn cuối cùng, chắc chắn Tuấn đạt tối thiểu IELTS 7.0.',
      'Nếu Lan đạt IELTS 8.0, chắc chắn Lan sẽ được vào vòng phỏng vấn cuối cùng.',
      'Ứng viên nào không được vào vòng cuối thì chắc chắn có IELTS dưới 7.0.',
      'IELTS 7.0 là điều kiện đủ để vào vòng phỏng vấn cuối cùng.',
    ],
    correctIndex: 0,
    hint: 'Cấu trúc "Chỉ những A mới B" dịch sang logic chuẩn là `B → A` (chứ KHÔNG phải `A → B`!).',
    explanation: [
      '• "Chỉ những A mới B" nghĩa là A là **điều kiện cần** để có B: `Vào vòng cuối (B) → Đạt IELTS ≥ 7.0 (A)`.',
      '• Lan đạt IELTS 8.0 vẫn có thể rớt vì điểm IQ/tư duy hoặc CV — nên IELTS 7.0 không phải điều kiện đủ.',
      '• Vì vậy chỉ có phát biểu đầu tiên (`Tuấn vào vòng cuối → Tuấn đạt ≥ 7.0`) là chắc chắn đúng.',
    ].join('\n'),
    proTip:
      'Cụm từ **"Only if / Chỉ khi / Chỉ những"** là cái bẫy đảo chiều logic kinh điển nhất trong mọi bài thi GMAT, SHL và Consulting! Hãy nhớ: "Chỉ A mới B" = `B → A`.',
  },
];

// Fix ded_seating_round cleanly so it has a 100% mathematically sound unique solution!
// 4 floors (1..4):
// 1. Công nghệ cao hơn Nhân sự đúng 1 tầng? Wait — if Công nghệ cao hơn Nhân sự 2 tầng -> (1,3) or (2,4).
// Let's make 5 floors (1..5) or change rule 1 to: "Công nghệ nằm cao hơn Nhân sự (không nhất thiết liền kề)" -> even cleaner:
// 4 floors (1..4):
// 1. Tài chính nằm ngay dưới Pháp chế (cặp liền kề TC - PC).
// 2. Nhân sự nằm ở tầng cao hơn Pháp chế.
// 3. Công nghệ không nằm ở Tầng 1.
// Let's trace! If Nhân sự > Pháp chế > Tài chính, they need 3 floors, and TC-PC are adjacent!
// Possible (TC, PC, NS):
// - (1, 2, 3) -> CN = 4 (valid! CN != 1)
// - (1, 2, 4) -> CN = 3 (valid!)
// - (2, 3, 4) -> CN = 1 (invalid because CN != 1!)
// Notice in BOTH valid cases, Tài chính = Tầng 1 and Pháp chế = Tầng 2!
// Even better, add "Công nghệ nằm cao hơn Nhân sự" -> then ONLY (TC=1, PC=2, NS=3, CN=4) is valid! Let's check:
// TC=1, PC=2 (TC ngay dưới PC ✓), NS=3 (cao hơn PC ✓), CN=4 (cao hơn NS ✓). Unique 100%!
DEDUCTIVE_QUESTIONS[4] = {
  id: 'ded_seating_round',
  category: 'deductive',
  subType: 'Sắp xếp vị trí & Loại trừ',
  difficulty: 'medium',
  companyTags: ['SHL', 'Unilever', 'KPMG'],
  recommendedSeconds: 60,
  prompt:
    'Bốn phòng ban Tài chính, Nhân sự, Pháp chế và Công nghệ nằm ở 4 tầng khác nhau từ Tầng 1 đến Tầng 4 của một tòa nhà:\n1. Tài chính nằm ngay dưới Pháp chế.\n2. Công nghệ không nằm ở Tầng 1.\n3. Nhân sự nằm ở tầng cao hơn Pháp chế.\n\nPhòng **Pháp chế** chắc chắn nằm ở tầng nào?',
  options: ['Tầng 2', 'Tầng 3', 'Tầng 1', 'Không đủ dữ kiện để xác định'],
  correctIndex: 0,
  hint: 'Kết hợp điều kiện (1) và (3): Nhân sự > Pháp chế > Tài chính (với Tài chính ngay dưới Pháp chế). Thử đặt Tài chính ở Tầng 2 xem Công nghệ có bị đẩy xuống Tầng 1 không!',
  explanation: [
    '• Từ (1) và (3), ta có thứ tự từ dưới lên của 3 phòng: `Tài chính (ngay dưới) Pháp chế < Nhân sự`.',
    '• Nếu Tài chính = Tầng 2 ⇒ Pháp chế = Tầng 3, Nhân sự = Tầng 4 ⇒ Tầng 1 bắt buộc là Công nghệ (vi phạm điều kiện 2: Công nghệ không ở Tầng 1 ⇒ Loại!).',
    '• Vậy **Tài chính bắt buộc ở Tầng 1** và **Pháp chế bắt buộc ở Tầng 2** (khi đó Nhân sự & Công nghệ ở Tầng 3–4, hoàn toàn hợp lệ).',
  ].join('\n'),
  proTip:
    'Trong bài toán tầng/ghế SHL, không cần xác định hết vị trí của tất cả nhân vật — chỉ cần chứng minh vị trí bị hỏi là bất biến trong mọi kịch bản hợp lệ!',
};

// Also tighten ded_calendar_work so a valid 3-person team definitely exists (pick from 5 people: add 6th person Minh, or pick 3 from 5 where {Phương, Linh, Minh} exists!)
DEDUCTIVE_QUESTIONS[6] = {
  id: 'ded_calendar_work',
  category: 'deductive',
  subType: 'Lịch trực & Ràng buộc đa điều kiện (SHL Interactive)',
  difficulty: 'medium',
  companyTags: ['SHL Verify G+', 'Deloitte', 'EY'],
  recommendedSeconds: 65,
  prompt:
    'Công ty cần chọn một nhóm gồm **3 người** từ 6 nhân viên: Hà, Khang, Linh, Minh, Nam, Phương đi công tác, thỏa mãn:\n• Nếu chọn Hà thì bắt buộc phải chọn Khang.\n• Linh và Nam không thể đi cùng nhau.\n• Nếu chọn Phương thì không được chọn Khang.\n\nNếu **Phương** chắc chắn có mặt trong nhóm công tác, ai sau đây **CHẮC CHẮN KHÔNG** được chọn?',
  options: ['Cả Hà và Khang', 'Chỉ có Khang', 'Chỉ có Linh', 'Cả Hà và Nam'],
  correctIndex: 0,
  hint: 'Đi theo chuỗi hệ quả từ Phương → Khang → phản đảo của điều kiện Hà.',
  explanation: [
    '• Bước 1: Chọn Phương ⇒ **Không chọn Khang** (điều kiện 3).',
    '• Bước 2: Điều kiện 1 là `Hà → Khang`, áp dụng phản đảo ta có `Không Khang → Không Hà`.',
    '• Do đó cả **Khang và Hà** đều chắc chắn không thể có mặt trong nhóm! (Các thành viên còn lại vẫn đủ tạo nhóm 3 người hợp lệ, ví dụ {Phương, Minh, Linh}).',
  ].join('\n'),
  proTip:
    'Chú ý luôn kiểm tra chuỗi phản đảo (chain contrapositive). Nhiều ứng viên chỉ dừng ở "Không chọn Khang" mà quên mất "Không Khang ⇒ Không Hà"!',
};

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getDeductiveQuestions(
  count: number,
  difficulty: 'mixed' | Difficulty = 'mixed'
): Question[] {
  const pool =
    difficulty === 'mixed'
      ? [...DEDUCTIVE_QUESTIONS]
      : DEDUCTIVE_QUESTIONS.filter((q) => q.difficulty === difficulty);
  const shuffled = shuffle(pool);
  // Also shuffle options for each question so user can't memorize option A!
  const result: Question[] = [];
  for (let i = 0; i < Math.min(count, shuffled.length); i++) {
    const q = shuffled[i];
    const indexed = q.options.map((text, idx) => ({ text, isCorrect: idx === q.correctIndex }));
    const mixed = shuffle(indexed);
    result.push({
      ...q,
      options: mixed.map((x) => x.text),
      correctIndex: mixed.findIndex((x) => x.isCorrect),
    });
  }
  return result;
}
