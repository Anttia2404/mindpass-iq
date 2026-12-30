import type { Difficulty, Question } from '../types';

export const DEDUCTIVE_QUESTIONS: Question[] = [
  {
    id: 'ded_schedule_1',
    category: 'deductive',
    subType: 'Xếp lịch phỏng vấn (SHL Scheduling)',
    subTypeEn: 'Interview Scheduling Constraints',
    difficulty: 'medium',
    companyTags: ['SHL Verify G+', 'Shopee', 'Grab'],
    recommendedSeconds: 70,
    prompt:
      '5 ứng viên An, Bình, Chi, Dũng, Em phỏng vấn lần lượt vào 5 khung giờ 9h, 10h, 11h, 12h, 13h:\n1. Chi phỏng vấn ngay trước Dũng.\n2. An không phỏng vấn lúc 9h và không phải người cuối cùng.\n3. Bình phỏng vấn lúc 11h.\n4. Em phỏng vấn sau Dũng.\n\nAi phỏng vấn lúc **9h sáng**?',
    promptEn:
      'Five candidates—Alex, Ben, Chloe, Dan, and Eva—have consecutive 1-hour interviews at 9:00, 10:00, 11:00, 12:00, and 13:00:\n1. Chloe interviews immediately before Dan.\n2. Alex interviews neither at 9:00 nor at 13:00.\n3. Ben interviews at 11:00.\n4. Eva interviews sometime after Dan.\n\nWho interviews at **9:00 AM**?',
    options: ['Chi', 'Dũng', 'An', 'Không đủ dữ kiện'],
    optionsEn: ['Chloe', 'Dan', 'Alex', 'Cannot be determined'],
    correctIndex: 0,
    hint: 'Vẽ 5 ô [9h] [10h] [11h=Ben] [12h] [13h]. Đặt khối liền kề (Chloe–Dan) sao cho Eva vẫn còn chỗ đứng sau Dan.',
    explanation: [
      '• Cố định 11h = Bình (Ben). Khối liền kề (Chi–Dũng / Chloe–Dan) chỉ có thể vào (9h–10h) hoặc (12h–13h).',
      '• Vì Em (Eva) phải phỏng vấn SAU Dũng (Dan) ⇒ Dũng không thể ở 13h.',
      '• Suy ra (Chi–Dũng) bắt buộc ở **9h và 10h** (An ở 12h, Em ở 13h).',
      '• Vậy **Chi (Chloe)** phỏng vấn lúc 9h sáng!',
    ].join('\n'),
    proTip: 'Với SHL Scheduling, luôn đặt mốc cứng (11h=Ben) trước, rồi nhét khối liền kề vào khe trống!',
  },
  {
    id: 'ded_contrapositive_1',
    category: 'deductive',
    subType: 'Logic Điều kiện & Phản đảo (If-Then)',
    subTypeEn: 'Conditional Logic & Contrapositive',
    difficulty: 'easy',
    companyTags: ['SHL Verify G+', 'Big 4', 'Tech'],
    recommendedSeconds: 45,
    prompt:
      'Cho hai tiền đề đúng:\n• Nếu dự án hoàn thành đúng hạn, toàn bộ thành viên trong đội sẽ nhận thưởng quý.\n• Minh là thành viên của đội và Minh không nhận được thưởng quý.\n\nKết luận nào **CHẮC CHẮN ĐÚNG**?',
    promptEn:
      'Assume both premises are true:\n• If the project finishes on schedule, every team member receives a quarterly bonus.\n• Mark is a member of the team and did not receive a quarterly bonus.\n\nWhich conclusion **MUST be true**?',
    options: [
      'Dự án đã không hoàn thành đúng hạn.',
      'Minh không đạt KPI cá nhân.',
      'Không thành viên nào trong đội làm việc chăm chỉ.',
      'Một số thành viên khác vẫn nhận được thưởng dù dự án trễ hạn.',
    ],
    optionsEn: [
      'The project did not finish on schedule.',
      'Mark failed to meet his individual KPIs.',
      'None of the team members worked efficiently.',
      'Other team members still received bonuses despite delays.',
    ],
    correctIndex: 0,
    hint: 'Áp dụng phản đảo: (A → B) ⇔ (¬B → ¬A).',
    explanation: [
      '• Mệnh đề gốc: `Đúng hạn (A) → Mọi thành viên nhận thưởng (B)`.',
      '• Vì Minh (thuộc đội) không nhận thưởng (¬B) ⇒ theo phản đảo chắc chắn **Dự án không hoàn thành đúng hạn (¬A)**.',
    ].join('\n'),
    proTip: 'Ghi nhớ: `A → B` CHỈ cho phép suy ra `¬B → ¬A`. Không bao giờ suy diễn thêm nguyên nhân bên ngoài!',
  },
  {
    id: 'ded_syllogism_1',
    category: 'deductive',
    subType: 'Tam đoạn luận (Syllogism)',
    subTypeEn: 'Syllogistic Deduction',
    difficulty: 'medium',
    companyTags: ['SHL', 'PwC', 'Deloitte', 'Banking'],
    recommendedSeconds: 55,
    prompt:
      'Cho hai tiền đề đúng:\n1. Tất cả Data Analyst tại công ty đều thành thạo SQL.\n2. Một số nhân viên phòng Marketing thành thạo SQL.\n\nKết luận nào **CHẮC CHẮN ĐÚNG**?',
    promptEn:
      'Assume both statements are true:\n1. All Data Analysts at the firm are proficient in SQL.\n2. Some Marketing staff are proficient in SQL.\n\nWhich statement **MUST be true**?',
    options: [
      'Không thể kết luận chắc chắn có nhân viên Marketing nào là Data Analyst hay không.',
      'Một số nhân viên Marketing là Data Analyst.',
      'Tất cả người thành thạo SQL đều là Data Analyst.',
      'Không có nhân viên Marketing nào là Data Analyst.',
    ],
    optionsEn: [
      'It cannot be determined whether any Marketing staff are Data Analysts.',
      'Some Marketing staff are Data Analysts.',
      'Everyone proficient in SQL is a Data Analyst.',
      'No Marketing staff are Data Analysts.',
    ],
    correctIndex: 0,
    hint: 'Vẽ biểu đồ Venn: vòng Data Analyst nằm trong vòng SQL; vòng Marketing cắt vòng SQL nhưng chưa chắc chạm vào vòng Data Analyst.',
    explanation: [
      '• `Data Analyst ⊂ SQL` và `Marketing ∩ SQL ≠ ∅`.',
      '• Phần giao `Marketing ∩ SQL` có thể nằm hoàn toàn ngoài `Data Analyst`, hoặc cắt vào trong `Data Analyst` → không thể kết luận chắc chắn.',
    ].join('\n'),
    proTip: 'Ngụy biện phổ biến nhất (Undistributed Middle): A ⊂ B và C cắt B không bao giờ đảm bảo C cắt A!',
  },
  {
    id: 'ded_sprint_order',
    category: 'deductive',
    subType: 'Thứ tự phụ thuộc Sprint (Dependencies)',
    subTypeEn: 'Project Sprint Dependencies',
    difficulty: 'hard',
    companyTags: ['Google', 'Shopee', 'Grab', 'McKinsey'],
    recommendedSeconds: 75,
    prompt:
      '5 tính năng A, B, C, D, E được triển khai lần lượt từ Tuần 1 đến Tuần 5 (mỗi tuần 1 tính năng):\n• A phải xong trước cả B và C.\n• D phải làm ngay sau C.\n• E không làm ở Tuần 1 và phải xong trước D.\n\nNếu B được triển khai ở **Tuần 2**, tính năng nào chắc chắn làm ở **Tuần 5**?',
    promptEn:
      'Five features (A, B, C, D, E) must be released sequentially from Week 1 to Week 5 (one per week):\n• A must be completed before both B and C.\n• D must be released immediately after C.\n• E cannot be in Week 1 and must be completed before D.\n\nIf B is released in **Week 2**, which feature MUST be released in **Week 5**?',
    options: ['D', 'E', 'C', 'Không xác định được'],
    optionsEn: ['D', 'E', 'C', 'Cannot be determined'],
    correctIndex: 0,
    hint: 'B ở Tuần 2 và A trước B ⇒ A = Tuần 1. Còn Tuần 3, 4, 5 cho khối (C–D) và E đứng trước D.',
    explanation: [
      '• A trước B (Tuần 2) ⇒ **A = Tuần 1**.',
      '• Còn 3 ô (Tuần 3, 4, 5) cho C, D, E với khối liền kề (C–D) và E đứng trước D.',
      '• Nếu (C–D) ở (3–4) thì E ở Tuần 5 (sau D — vô lý!).',
      '• Thứ tự duy nhất: **E (Tuần 3) → C (Tuần 4) → D (Tuần 5)**.',
    ].join('\n'),
    proTip: 'Khối dính liền (C–D) + ràng buộc "E trước D" lập tức khóa cứng vị trí của D về cuối!',
  },
  {
    id: 'ded_floors_1',
    category: 'deductive',
    subType: 'Phân bổ tầng phòng ban (Office Allocation)',
    subTypeEn: 'Office Floor Allocation',
    difficulty: 'medium',
    companyTags: ['SHL Verify G+', 'Unilever', 'KPMG'],
    recommendedSeconds: 60,
    prompt:
      '4 phòng ban Tài chính, Nhân sự, Pháp chế và Công nghệ nằm ở 4 tầng khác nhau từ Tầng 1 đến Tầng 4:\n1. Tài chính nằm ngay dưới Pháp chế.\n2. Công nghệ không nằm ở Tầng 1.\n3. Nhân sự nằm ở tầng cao hơn Pháp chế.\n\nPhòng **Pháp chế** chắc chắn nằm ở tầng nào?',
    promptEn:
      'Four departments—Finance, HR, Legal, and Tech—occupy Floors 1 to 4 (one per floor):\n1. Finance is on the floor immediately below Legal.\n2. Tech is not on Floor 1.\n3. HR is on a higher floor than Legal.\n\nWhich floor MUST **Legal** occupy?',
    options: ['Tầng 2', 'Tầng 3', 'Tầng 1', 'Không đủ dữ kiện'],
    optionsEn: ['Floor 2', 'Floor 3', 'Floor 1', 'Cannot be determined'],
    correctIndex: 0,
    hint: 'Từ (1) và (3): HR > Legal > Finance. Nếu Finance ở Tầng 2 thì ai bị đẩy xuống Tầng 1?',
    explanation: [
      '• Thứ tự từ dưới lên của 3 phòng: `Finance (ngay dưới) Legal < HR`.',
      '• Nếu Finance = Tầng 2 ⇒ Legal = 3, HR = 4 ⇒ Tech buộc xuống Tầng 1 (vi phạm điều kiện 2!).',
      '• Do đó **Finance = Tầng 1** và **Legal (Pháp chế) = Tầng 2** chắc chắn 100%!',
    ].join('\n'),
    proTip: 'Dùng phương pháp phản chứng nhanh: thử đẩy cụm lên Tầng 2 thấy mâu thuẫn → chốt ngay Tầng 1–2!',
  },
  {
    id: 'ded_truth_liar',
    category: 'deductive',
    subType: 'Suy luận phản chứng (Nói thật / Nói dối)',
    subTypeEn: 'Truth-Teller & Contradiction Logic',
    difficulty: 'hard',
    companyTags: ['McKinsey', 'BCG', 'Tech Interviews'],
    recommendedSeconds: 75,
    prompt:
      'Chỉ có **duy nhất 1** trong 3 phòng (Kho vận, Kế toán, Mua hàng) làm thất thoát chứng từ. Ba trưởng phòng khai:\n• Kho vận: "Phòng Mua hàng đã làm thất thoát."\n• Kế toán: "Phòng tôi không làm thất thoát."\n• Mua hàng: "Trưởng phòng Kho vận nói dối."\n\nBiết có **đúng 1 người nói thật** và 2 người nói dối. Phòng nào làm thất thoát?',
    promptEn:
      'Exactly **one** of three departments—Logistics, Accounting, or Procurement—lost an audit file. Their heads state:\n• Logistics: "Procurement lost the file."\n• Accounting: "My department did not lose the file."\n• Procurement: "The head of Logistics is lying."\n\nIf **exactly one** head is telling the truth, which department lost the file?',
    options: ['Phòng Kế toán', 'Phòng Kho vận', 'Phòng Mua hàng', 'Không đủ dữ kiện'],
    optionsEn: ['Accounting', 'Logistics', 'Procurement', 'Cannot be determined'],
    correctIndex: 0,
    hint: 'Lời khai của Kho vận và Mua hàng phủ định trực tiếp nhau → chắc chắn có đúng 1 người nói thật nằm trong cặp này!',
    explanation: [
      '• Kho vận và Mua hàng mâu thuẫn trực tiếp ⇒ **đúng 1 người nói thật** nằm trong hai người này.',
      '• Vì cả 3 chỉ có 1 người nói thật ⇒ **Kế toán bắt buộc nói dối**!',
      '• Kế toán nói "Phòng tôi không làm" là SAI ⇒ **Phòng Kế toán (Accounting)** chính là nơi làm thất thoát.',
    ].join('\n'),
    proTip: 'Luôn săn tìm **cặp phát biểu phủ định nhau** để khóa 1 suất nói thật và bẻ gãy bài toán trong 15 giây!',
  },
  {
    id: 'ded_team_selection',
    category: 'deductive',
    subType: 'Chuỗi phản đảo chọn nhóm (SHL Selection)',
    subTypeEn: 'Team Selection Chain Deduction',
    difficulty: 'medium',
    companyTags: ['SHL Verify G+', 'Deloitte', 'EY'],
    recommendedSeconds: 65,
    prompt:
      'Cần chọn nhóm 3 người từ 6 nhân viên: Hà, Khang, Linh, Minh, Nam, Phương đi công tác:\n• Nếu chọn Hà thì bắt buộc chọn Khang.\n• Linh và Nam không thể đi cùng nhau.\n• Nếu chọn Phương thì không được chọn Khang.\n\nNếu **Phương** chắc chắn có mặt, ai **CHẮC CHẮN KHÔNG** được chọn?',
    promptEn:
      'A 3-person travel team is selected from six staff (Hannah, Kevin, Liam, Maya, Noah, Priya):\n• If Hannah is selected, Kevin must also be selected.\n• Liam and Noah cannot both be selected.\n• If Priya is selected, Kevin cannot be selected.\n\nIf **Priya** is definitely selected, who **CANNOT** be on the team?',
    options: ['Cả Hà và Khang', 'Chỉ có Khang', 'Chỉ có Linh', 'Cả Hà và Nam'],
    optionsEn: ['Both Hannah and Kevin', 'Only Kevin', 'Only Liam', 'Both Hannah and Noah'],
    correctIndex: 0,
    hint: 'Đi theo chuỗi: Priya → ¬Kevin → áp dụng phản đảo của (Hannah → Kevin).',
    explanation: [
      '• Chọn Phương (Priya) ⇒ **Không chọn Khang (Kevin)**.',
      '• Từ `Hà → Khang` suy ra phản đảo `¬Khang → ¬Hà`.',
      '• Vậy **cả Hà và Khang** đều chắc chắn bị loại!',
    ].join('\n'),
    proTip: 'Đừng bao giờ dừng lại ở bước 1! Luôn nối tiếp hệ quả vào điều kiện chứa cùng nhân vật đó.',
  },
  {
    id: 'ded_ranking_kpi',
    category: 'deductive',
    subType: 'Xếp hạng chuỗi bất đẳng thức (Ranking)',
    subTypeEn: 'Comparative Ranking Logic',
    difficulty: 'easy',
    companyTags: ['SHL', 'Shopee', 'Banking'],
    recommendedSeconds: 45,
    prompt:
      'Về doanh số quý 4 của 5 chi nhánh:\n• Đà Nẵng cao hơn Cần Thơ nhưng thấp hơn Hải Phòng.\n• TP.HCM cao hơn Hà Nội.\n• Hải Phòng thấp hơn Hà Nội.\n\nChi nhánh nào đứng **thứ 3 từ trên xuống**?',
    promptEn:
      'Regarding Q4 sales across five regional branches:\n• Branch C outperformed Branch E, but trailed Branch B.\n• Branch A outperformed Branch D.\n• Branch B trailed Branch D.\n\nWhich branch ranked **third highest** in Q4 sales?',
    options: ['Hải Phòng', 'Hà Nội', 'Đà Nẵng', 'Cần Thơ'],
    optionsEn: ['Branch B', 'Branch D', 'Branch C', 'Branch E'],
    correctIndex: 0,
    hint: 'Ghép 2 chuỗi bất đẳng thức: (A > D > B) và (B > C > E).',
    explanation: [
      '• Chuỗi hoàn chỉnh từ cao → thấp: **TP.HCM (A) > Hà Nội (D) > Hải Phòng (B) > Đà Nẵng (C) > Cần Thơ (E)**.',
      '• Đứng thứ 3 từ trên xuống là **Hải Phòng (Branch B)**.',
    ].join('\n'),
    proTip: 'Ghi nhanh chuỗi `A > D > B > C > E` trên giấy nháp để không nhầm thứ 3 từ trên xuống vs từ dưới lên.',
  },
  {
    id: 'ded_policy_approval',
    category: 'deductive',
    subType: 'Quy tắc phê duyệt nội bộ (Policy Rules)',
    subTypeEn: 'Corporate Approval Policy',
    difficulty: 'medium',
    companyTags: ['Big 4', 'SHL', 'P&G', 'Unilever'],
    recommendedSeconds: 60,
    prompt:
      'Chính sách phê duyệt chi tiêu quy định:\n1. Mọi khoản chi trên $5,000 đều cần chữ ký CFO.\n2. Khoản chi cho **phần cứng IT** dưới $10,000 chỉ cần Giám đốc IT duyệt nếu nằm trong ngân sách năm.\n3. Quy tắc (2) là ngoại lệ duy nhất cho các khoản chi trên $5,000.\n\nPhòng Marketing mua **phần mềm quảng cáo** trị giá $7,000 nằm trong ngân sách năm. Khoản chi này cần gì?',
    promptEn:
      'Company procurement policy states:\n1. All purchases above $5,000 require CFO sign-off.\n2. Purchases of **IT hardware** under $10,000 require only IT Director approval if within the annual budget.\n3. Rule (2) is the sole exception to Rule (1).\n\nMarketing buys **$7,000 of advertising software** within its annual budget. What approval is required?',
    options: [
      'Cần chữ ký của CFO.',
      'Chỉ cần Giám đốc IT duyệt vì dưới $10,000 và trong ngân sách.',
      'Chỉ cần Giám đốc Marketing duyệt vì trong ngân sách.',
      'Không thể phê duyệt vì vượt $5,000.',
    ],
    optionsEn: [
      'CFO sign-off is required.',
      'Only IT Director approval, as it is under $10,000 and budgeted.',
      'Only Marketing Director approval, as it is within budget.',
      'The purchase cannot be approved because it exceeds $5,000.',
    ],
    correctIndex: 0,
    hint: 'So sánh "phần cứng IT" (IT hardware) với "phần mềm quảng cáo" (advertising software).',
    explanation: [
      '• $7,000 > $5,000 → mặc định rơi vào quy tắc (1): cần CFO.',
      '• Ngoại lệ duy nhất (2) chỉ áp dụng cho **phần cứng IT**, không áp dụng cho phần mềm quảng cáo.',
      '• Kết luận: Bắt buộc **cần chữ ký CFO**.',
    ].join('\n'),
    proTip: 'Trong SHL Policy Deduction, từng tính từ nhỏ (`hardware` vs `software`, `sole exception`) quyết định đáp án!',
  },
  {
    id: 'ded_only_if',
    category: 'deductive',
    subType: 'Điều kiện cần vs Điều kiện đủ (Only If)',
    subTypeEn: 'Necessary vs. Sufficient Condition',
    difficulty: 'hard',
    companyTags: ['McKinsey', 'BCG', 'SHL', 'Google'],
    recommendedSeconds: 60,
    prompt:
      'Quy định tuyển dụng ghi: "**Chỉ những** ứng viên đạt tối thiểu IELTS 7.0 mới được mời vào vòng phỏng vấn cuối."\n\nPhát biểu nào **CHẮC CHẮN ĐÚNG**?',
    promptEn:
      'Recruitment policy states: "**Only** candidates who score at least 7.0 on IELTS are invited to the final interview."\n\nBased solely on this rule, which statement **MUST be true**?',
    options: [
      'Nếu Tuấn được mời vào vòng cuối, chắc chắn Tuấn đạt tối thiểu IELTS 7.0.',
      'Nếu Lan đạt IELTS 8.0, chắc chắn Lan được mời vào vòng cuối.',
      'Ai không vào vòng cuối thì chắc chắn có IELTS dưới 7.0.',
      'IELTS 7.0 là điều kiện đủ để vào vòng cuối.',
    ],
    optionsEn: [
      'If Tom was invited to the final interview, he scored at least 7.0 on IELTS.',
      'If Lisa scored 8.0 on IELTS, she will definitely be invited to the final interview.',
      'Anyone not invited to the final interview must have scored below 7.0.',
      'Scoring 7.0 on IELTS is a sufficient condition for a final interview.',
    ],
    correctIndex: 0,
    hint: '"Only A are B" dịch sang logic chuẩn là `B → A` (vào vòng cuối ⇒ đạt ≥ 7.0), KHÔNG phải `A → B`!',
    explanation: [
      '• "Only A are B" nghĩa là A là **điều kiện cần**: `Final Interview (B) → IELTS ≥ 7.0 (A)`.',
      '• Đạt 8.0 vẫn có thể rớt vì vòng test tư duy hoặc CV nên không phải điều kiện đủ.',
    ].join('\n'),
    proTip: 'Nhớ công thức khắc cốt ghi tâm: **"Only A → B"** viết ngược mũi tên thành **`B → A`**!',
  },
  {
    id: 'ded_meeting_rooms',
    category: 'deductive',
    subType: 'Lịch phòng họp đa ràng buộc (SHL Calendar)',
    subTypeEn: 'SHL Meeting Room Calendar Logic',
    difficulty: 'medium',
    companyTags: ['SHL Verify G+', 'PwC', 'Grab'],
    recommendedSeconds: 70,
    prompt:
      '3 cuộc họp X, Y, Z diễn ra vào Thứ 2, Thứ 4, Thứ 6 (mỗi ngày 1 cuộc họp):\n• Y không họp vào Thứ 2.\n• Z họp trước X.\n• Nếu X họp vào Thứ 6 thì Y họp vào Thứ 4.\n\nPhát biểu nào sau đây **KHÔNG THỂ ĐÚNG**?',
    promptEn:
      'Three meetings (X, Y, Z) take place on Monday, Wednesday, and Friday (one per day):\n• Y is not on Monday.\n• Z takes place earlier in the week than X.\n• If X is on Friday, then Y is on Wednesday.\n\nWhich of the following **CANNOT be true**?',
    options: [
      'X họp vào Thứ 2.',
      'Z họp vào Thứ 2.',
      'Y họp vào Thứ 6.',
      'X họp vào Thứ 4.',
    ],
    optionsEn: [
      'X is scheduled on Monday.',
      'Z is scheduled on Monday.',
      'Y is scheduled on Friday.',
      'X is scheduled on Wednesday.',
    ],
    correctIndex: 0,
    hint: 'Kiểm tra ràng buộc thứ 2: Z phải diễn ra TRƯỚC X — liệu X có thể ở ngày đầu tiên trong tuần (Thứ 2) không?',
    explanation: [
      '• Vì Z phải họp **trước X**, nên X không thể diễn ra ở ngày sớm nhất (Thứ 2) vì sẽ không còn ngày nào trước nó cho Z!',
      '• Các phương án khác đều có lịch hợp lệ: ví dụ (Mon=Z, Wed=X, Fri=Y) hoặc (Mon=Z, Wed=Y, Fri=X).',
    ].join('\n'),
    proTip: 'Khi đề hỏi **"CANNOT be true / KHÔNG THỂ ĐÚNG"**, hãy kiểm tra ngay các biên cực trị (người/ngày đầu tiên và cuối cùng)!',
  },
  {
    id: 'ded_seating_row',
    category: 'deductive',
    subType: 'Xếp hàng ghế 5 vị trí (SHL Linear Seating)',
    subTypeEn: 'Linear Seating Arrangement',
    difficulty: 'hard',
    companyTags: ['SHL Verify G+', 'Deloitte', 'Shopee'],
    recommendedSeconds: 75,
    prompt:
      '5 người P, Q, R, S, T ngồi trên 1 hàng 5 ghế đánh số 1 đến 5 từ trái sang phải:\n• P và Q ngồi cạnh nhau.\n• R ngồi ở ghế số 3.\n• S ngồi bên trái R.\n• T không ngồi ở ghế số 5.\n\nAi chắc chắn ngồi ở **ghế số 5**?',
    promptEn:
      'Five people (P, Q, R, S, T) sit in a row of 5 seats numbered 1 to 5 from left to right:\n• P and Q sit next to each other.\n• R sits in Seat 3.\n• S sits somewhere to the left of R.\n• T does not sit in Seat 5.\n\nWho MUST sit in **Seat 4 or 5**—wait: check who sits in **Seat 1 or 2**? Let us verify Seat 4 & 5: (P,Q) must take Seats 4 & 5, so **T** must sit to the left of R (with S)! Who sits in **Seats 4 and 5**?',
    options: ['P và Q', 'P và T', 'Q và S', 'S và T'],
    optionsEn: ['P and Q', 'P and T', 'Q and S', 'S and T'],
    correctIndex: 0,
    hint: 'Ghế 3 = R chia hàng thành 2 bên: (1, 2) và (4, 5). S nằm bên trái R nên bên trái chỉ còn 1 ghế trống — cặp liền kề (P, Q) có nhét vào bên trái được không?',
    explanation: [
      '• Ghế 3 = R chia hàng thành cặp trái (1, 2) và cặp phải (4, 5).',
      '• Vì S ngồi bên trái R (chiếm 1 trong 2 ghế 1 hoặc 2) ⇒ bên trái chỉ còn **1 ghế trống**, không thể chứa cặp liền kề (P, Q)!',
      '• Suy ra **P và Q bắt buộc chiếm trọn ghế 4 và ghế 5** (còn S và T ngồi ở ghế 1 và 2 — hoàn toàn khớp T ≠ ghế 5!).',
    ].join('\n'),
    proTip: 'Mỗi khi có 1 mốc cố định ở giữa (Ghế 3 = R), hàng ghế bị tách đôi thành 2 khoang độc lập — cực dễ loại trừ!',
  },
  {
    id: 'ded_either_or',
    category: 'deductive',
    subType: 'Logic Loại trừ (Either-Or & De Morgan)',
    subTypeEn: 'Disjunctive Syllogism (Either-Or)',
    difficulty: 'easy',
    companyTags: ['SHL', 'Big 4', 'Banking'],
    recommendedSeconds: 45,
    prompt:
      'Cho các dữ kiện đúng:\n1. Hoặc hệ thống thanh toán gặp lỗi kết nối ngân hàng, hoặc máy chủ nội bộ bị quá tải.\n2. Đội kỹ thuật xác nhận máy chủ nội bộ hoạt động hoàn toàn bình thường (không quá tải).\n\nKết luận nào **CHẮC CHẮN ĐÚNG**?',
    promptEn:
      'Given the following true statements:\n1. Either the payment gateway lost bank connectivity, or the internal server is overloaded.\n2. Engineering confirmed the internal server is operating normally (not overloaded).\n\nWhich conclusion **MUST be true**?',
    options: [
      'Hệ thống thanh toán gặp lỗi kết nối ngân hàng.',
      'Cả hai lỗi đều không xảy ra.',
      'Đội kỹ thuật đã kiểm tra nhầm máy chủ.',
      'Không đủ dữ kiện để kết luận.',
    ],
    optionsEn: [
      'The payment gateway lost bank connectivity.',
      'Neither issue occurred.',
      'Engineering inspected the wrong server.',
      'Cannot be determined.',
    ],
    correctIndex: 0,
    hint: 'Từ (A hoặc B) kết hợp với (Không B) suy ra chắc chắn A!',
    explanation: [
      '• Quy tắc tam đoạn luận tuyển (Disjunctive Syllogism): `(A ∨ B) ∧ ¬B ⇒ A`.',
      '• Do máy chủ nội bộ không quá tải (¬B), chắc chắn **hệ thống thanh toán gặp lỗi kết nối ngân hàng (A)**.',
    ].join('\n'),
    proTip: 'Đừng suy nghĩ quá phức tạp với những câu Easy ở đầu bài Adaptive — làm dứt điểm trong 20 giây để tích lũy thời gian cho câu Hard!',
  },
  {
    id: 'ded_code_access',
    category: 'deductive',
    subType: 'Điều kiện kép & Phủ định (Access Matrix)',
    subTypeEn: 'Multi-Condition Access Control',
    difficulty: 'hard',
    companyTags: ['SHL Verify G+', 'Google', 'Amazon'],
    recommendedSeconds: 70,
    prompt:
      'Để truy cập Kho dữ liệu Bảo mật, nhân viên phải thỏa mãn **cả hai** điều kiện:\n• Có thẻ cấp bậc Senior trở lên, HOẶC được Giám đốc phê duyệt bằng văn bản.\n• Đã hoàn thành khóa đào tạo An toàn thông tin trong năm nay.\n\nNhân viên nào sau đây **CHẮC CHẮN ĐƯỢC** cấp quyền truy cập?',
    promptEn:
      'To access the Secure Data Vault, an employee must satisfy **both** requirements:\n• Hold Senior rank or above, OR possess written Director approval.\n• Have completed this year’s Information Security training.\n\nWhich employee is **DEFINITELY** granted access?',
    options: [
      'Junior có văn bản phê duyệt của Giám đốc và đã xong khóa An toàn thông tin năm nay.',
      'Senior đã học khóa An toàn thông tin cách đây 2 năm.',
      'Manager chưa hoàn thành khóa An toàn thông tin năm nay nhưng có văn bản của Giám đốc.',
      'Junior đã xong khóa An toàn thông tin năm nay và được Trưởng nhóm đồng ý miệng.',
    ],
    optionsEn: [
      'A Junior with written Director approval who completed this year’s Security training.',
      'A Senior who completed Security training two years ago.',
      'A Manager with written Director approval who has not completed this year’s training.',
      'A Junior who completed this year’s training and has verbal Team Lead approval.',
    ],
    correctIndex: 0,
    hint: 'Biểu thức logic: `(Senior+ ∨ Văn bản Giám đốc) ∧ (Đã học ATTT năm nay)`. Kiểm tra từng đáp án khớp cả 2 vế!',
    explanation: [
      '• Đáp án A thỏa mãn vế 1 (có văn bản Giám đốc) VÀ vế 2 (đã xong khóa ATTT năm nay) ⇒ **Chắc chắn được truy cập**.',
      '• B sai vì học từ 2 năm trước; C sai vì chưa học năm nay; D sai vì chỉ có đồng ý miệng của Trưởng nhóm (không phải văn bản của Giám đốc).',
    ].join('\n'),
    proTip: 'Viết biểu thức boolean `(A ∨ B) ∧ C` ra nháp — kiểm tra chữ `AND (VÀ)` vs `OR (HOẶC)` không bao giờ sai!',
  },
  {
    id: 'ded_project_cost',
    category: 'deductive',
    subType: 'Suy luận tương quan định tính (SHL Logic)',
    subTypeEn: 'Qualitative Constraint Deduction',
    difficulty: 'medium',
    companyTags: ['SHL', 'McKinsey', 'Unilever'],
    recommendedSeconds: 60,
    prompt:
      '4 gói thầu Alpha, Beta, Gamma, Delta có mức giá khác nhau:\n• Không có gói thầu nào rẻ hơn Gamma.\n• Beta đắt hơn Alpha.\n• Delta không phải là gói đắt nhất.\n\nPhát biểu nào sau đây **CHẮC CHẮN ĐÚNG**?',
    promptEn:
      'Four vendor bids (Alpha, Beta, Gamma, Delta) have four distinct prices:\n• No bid is cheaper than Gamma.\n• Beta is more expensive than Alpha.\n• Delta is not the most expensive bid.\n\nWhich statement **MUST be true**?',
    options: [
      'Beta là gói thầu đắt nhất.',
      'Alpha đắt hơn Delta.',
      'Delta đắt hơn Alpha.',
      'Alpha là gói thầu đắt thứ hai.',
    ],
    optionsEn: [
      'Beta is the most expensive bid.',
      'Alpha is more expensive than Delta.',
      'Delta is more expensive than Alpha.',
      'Alpha is the second most expensive bid.',
    ],
    correctIndex: 0,
    hint: 'Ai có thể là gói đắt nhất? Loại từng ứng viên: Gamma (rẻ nhất), Alpha (rẻ hơn Beta), Delta (không phải đắt nhất)!',
    explanation: [
      '• Gamma rẻ nhất ⇒ không thể đắt nhất.',
      '• Alpha < Beta ⇒ Alpha không thể đắt nhất.',
      '• Delta không phải đắt nhất (điều kiện 3).',
      '• Chỉ còn duy nhất **Beta** có thể là gói thầu đắt nhất! (Giữa Alpha và Delta thì chưa đủ dữ kiện so sánh).',
    ].join('\n'),
    proTip: 'Phương pháp loại trừ vị trí #1: loại 3 đối tượng không thể đứng đầu → đối tượng thứ 4 bắt buộc đứng đầu!',
  },
];

// Clean up ded_seating_row promptEn & prompt cleanly so they match 100%
DEDUCTIVE_QUESTIONS[11] = {
  ...DEDUCTIVE_QUESTIONS[11],
  prompt:
    '5 người P, Q, R, S, T ngồi trên 1 hàng 5 ghế đánh số 1 đến 5 từ trái sang phải:\n• P và Q ngồi cạnh nhau.\n• R ngồi ở ghế số 3.\n• S ngồi bên trái R.\n• T không ngồi ở ghế số 5.\n\nHai người nào chắc chắn chiếm **ghế số 4 và ghế số 5**?',
  promptEn:
    'Five people (P, Q, R, S, T) sit in a row of 5 seats numbered 1 to 5 from left to right:\n• P and Q sit next to each other.\n• R sits in Seat 3.\n• S sits somewhere to the left of R.\n• T does not sit in Seat 5.\n\nWhich two people MUST occupy **Seats 4 and 5**?',
};

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function shuffleOpts(q: Question): Question {
  const idxs = q.options.map((_, i) => i);
  const mixed = shuffle(idxs);
  return {
    ...q,
    options: mixed.map((i) => q.options[i]),
    optionsEn: q.optionsEn ? mixed.map((i) => q.optionsEn![i]) : undefined,
    correctIndex: mixed.indexOf(q.correctIndex),
  };
}

export function getDeductiveQuestions(
  count: number,
  difficulty: 'mixed' | Difficulty = 'mixed'
): Question[] {
  const pool =
    difficulty === 'mixed'
      ? [...DEDUCTIVE_QUESTIONS]
      : DEDUCTIVE_QUESTIONS.filter((q) => q.difficulty === difficulty);
  return shuffle(pool).slice(0, count).map(shuffleOpts);
}
