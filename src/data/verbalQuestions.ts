import type { Difficulty, Question } from '../types';

const TFC_VI = [
  'Đúng (True — suy ra trực tiếp từ đoạn văn)',
  'Sai (False — mâu thuẫn trực tiếp với đoạn văn)',
  'Không đủ dữ kiện (Cannot Say — không thể kết luận chỉ từ đoạn văn)',
];

const TFC_EN = [
  'True (Logically follows from the passage)',
  'False (Directly contradicts the passage)',
  'Cannot Say (Insufficient evidence in the passage)',
];

/* ==================== 6 AUTHENTIC SHL VERBAL CASELETS (3 LINKED QUESTIONS EACH = 18 QUESTIONS) ==================== */

const P1_VI =
  'Một khảo sát năm 2025 trên 400 doanh nghiệp công nghệ tại châu Á cho thấy các nhóm lập trình sử dụng trợ lý AI tạo sinh hoàn thành tác vụ viết mã tiêu chuẩn nhanh hơn trung bình 28%. Tuy nhiên, thời gian rà soát bảo mật và sửa lỗi kiến trúc lại tăng 12% ở các nhóm chưa thiết lập quy trình kiểm thử tự động. Báo cáo kết luận rằng hiệu quả ròng của AI phụ thuộc mạnh vào mức độ trưởng thành của quy trình kỹ thuật nội bộ, chứ không chỉ phụ thuộc vào mô hình AI được lựa chọn.';
const P1_EN =
  'A 2025 survey of 400 Asian technology firms found that software teams adopting generative AI coding assistants completed routine coding tasks 28% faster on average. However, time spent on security audits and architectural bug fixes rose by 12% among teams that lacked automated testing pipelines. The report concluded that the net productivity gain of AI depends heavily on the maturity of internal engineering practices rather than solely on the choice of AI model.';

const P2_VI =
  'Sau giai đoạn áp dụng làm việc kết hợp (Hybrid), nhiều tập đoàn tài chính ghi nhận tỷ lệ nghỉ việc tự nguyện giảm đáng kể ở nhóm nhân sự có thâm niên trên 3 năm. Ngược lại, nhân sự mới tuyển dụng gặp khó khăn hơn trong việc hòa nhập văn hóa và tiếp nhận phản hồi trực tiếp từ quản lý. Vì lý do này, một số ngân hàng lớn đã yêu cầu nhóm nhân viên mới làm việc tại văn phòng ít nhất 4 ngày mỗi tuần trong 6 tháng đầu, trong khi vẫn giữ chính sách 2 ngày tại văn phòng cho nhân sự lâu năm.';
const P2_EN =
  'Following the shift to hybrid working, several major financial institutions reported a notable decline in voluntary attrition among staff with more than three years of tenure. Conversely, newly hired employees struggled more with cultural onboarding and receiving informal managerial feedback. Consequently, several large banks mandated that new joiners attend the office at least four days per week during their first six months, while maintaining a two-day in-office policy for tenured staff.';

const P3_VI =
  'Chi phí pin lithium-ion chiếm khoảng 35% đến 40% giá thành sản xuất một chiếc ô tô điện phổ thông. Trong 5 năm qua, giá pin toàn cầu đã giảm hơn một nửa nhờ cải tiến hóa học LFP và mở rộng quy mô nhà máy. Dù vậy, tốc độ chuyển dịch sang xe điện tại nhiều quốc gia đang phát triển vẫn bị kìm hãm bởi mật độ trạm sạc công cộng thấp và chi phí đầu tư lưới điện truyền tải cao.';
const P3_EN =
  'Lithium-ion battery packs account for roughly 35% to 40% of the manufacturing cost of a mass-market electric vehicle. Over the past five years, global battery prices have fallen by more than half due to LFP chemistry breakthroughs and gigafactory scale. Nevertheless, electric vehicle adoption across many developing economies remains constrained by sparse public charging infrastructure and the steep capital cost of upgrading power transmission grids.';

const P4_VI =
  'Từ năm 2026, các doanh nghiệp xuất khẩu hàng dệt may vào thị trường EU phải công bố dữ liệu phát thải carbon xuyên suốt chuỗi cung ứng cấp 1 và cấp 2. Một nghiên cứu của hiệp hội ngành chỉ ra rằng chi phí tuân thủ ban đầu có thể làm giảm biên lợi nhuận của các xưởng quy mô nhỏ từ 1.5% đến 2.5% trong hai năm đầu. Tuy nhiên, những doanh nghiệp sớm đạt chứng nhận xanh đang ghi nhận đơn hàng dài hạn ổn định hơn từ các thương hiệu thời trang châu Âu.';
const P4_EN =
  'Starting in 2026, apparel exporters supplying the European Union must disclose carbon emissions data across both Tier 1 and Tier 2 supply chains. An industry association study indicates that initial compliance costs could compress profit margins at small-scale factories by 1.5 to 2.5 percentage points during the first two years. However, suppliers that obtain green certification early are securing more stable, multi-year contracts from European fashion brands.';

const P5_VI =
  'Chuỗi cung ứng bán dẫn toàn cầu có mức độ chuyên môn hóa cực cao: khâu thiết kế tập trung mạnh ở Mỹ, máy quang khắc tiên tiến gần như độc quyền bởi một doanh nghiệp Hà Lan, trong khi năng lực đúc chip tiến trình dưới 5nm chủ yếu đặt tại Đài Loan và Hàn Quốc. Do chi phí xây dựng một nhà máy đúc chip hiện đại vượt quá 15 tỷ USD và đòi hỏi hàng nghìn kỹ sư trình độ cao, các chuyên gia nhận định không quốc gia đơn lẻ nào có thể tự chủ hoàn toàn mọi mắt xích trong vòng một thập kỷ tới.';
const P5_EN =
  'The global semiconductor supply chain is extraordinarily specialized: chip design is heavily concentrated in the United States, extreme ultraviolet lithography equipment is virtually monopolized by a single Dutch firm, and sub-5nm fabrication capacity is primarily located in Taiwan and South Korea. Because building a leading-edge foundry exceeds $15 billion and requires thousands of specialized engineers, industry analysts argue that no single nation can achieve complete end-to-end self-sufficiency within the next decade.';

const P6_VI =
  'Chuyển dịch hạ tầng lên điện toán đám mây (Cloud) cho phép doanh nghiệp mở rộng công suất máy chủ linh hoạt theo mùa cao điểm mà không cần đầu tư vốn cố định ban đầu cho trung tâm dữ liệu. Tuy vậy, khảo sát với 250 giám đốc công nghệ (CTO) cho thấy hơn một nửa số doanh nghiệp vượt dự toán chi phí Cloud ít nhất 20% trong năm đầu do chưa thiết lập cơ chế tắt tự động các tài nguyên nhàn rỗi vào cuối tuần.';
const P6_EN =
  'Migrating infrastructure to the cloud allows enterprises to scale server capacity dynamically during peak seasons without upfront capital expenditure on physical data centers. Yet a survey of 250 Chief Technology Officers (CTOs) revealed that more than half of surveyed organizations exceeded their first-year cloud budgets by at least 20%, largely because they failed to automate the shutdown of idle compute resources over weekends.';

export const VERBAL_QUESTIONS: Question[] = [
  // ---- CASELET V1 (AI Productivity) ----
  {
    id: 'ver_v1_q1',
    category: 'verbal',
    caseletId: 'v1',
    caseletLabel: 'Caselet 1/3 • AI & Kỹ thuật phần mềm',
    caseletLabelEn: 'Caselet 1/3 • Generative AI Engineering',
    subType: 'Bẫy từ tuyệt đối (SHL Verbal)',
    subTypeEn: 'Absolute Qualifier Trap',
    difficulty: 'easy',
    companyTags: ['SHL Verify', 'Big 4', 'Shopee'],
    recommendedSeconds: 45,
    passage: P1_VI,
    passageEn: P1_EN,
    prompt: 'Nhận định: "Mọi nhóm lập trình sử dụng trợ lý AI tạo sinh đều bị tăng thời gian rà soát bảo mật thêm 12%."',
    promptEn: 'Statement: "Every software team adopting generative AI coding assistants experienced a 12% rise in security audit time."',
    options: TFC_VI,
    optionsEn: TFC_EN,
    correctIndex: 1,
    hint: 'Kiểm tra nhóm đối tượng cụ thể bị tăng 12% trong câu 2 của đoạn văn.',
    explanation: [
      '• Đáp án: **Sai (False)**.',
      '• Đoạn văn giới hạn rõ mức tăng 12% chỉ xảy ra **"ở các nhóm chưa thiết lập quy trình kiểm thử tự động"** (among teams that lacked automated testing pipelines), không phải "mọi nhóm".',
    ].join('\n'),
    proTip: 'Từ tuyệt đối (`Every / All / Always / Only`) gần như luôn là tín hiệu đỏ của câu **False** khi đoạn văn chỉ nói một phân nhóm!',
    vocabNotes: ['Routine tasks = Tác vụ tiêu chuẩn/lặp lại', 'Net productivity gain = Hiệu quả năng suất ròng'],
  },
  {
    id: 'ver_v1_q2',
    category: 'verbal',
    caseletId: 'v1',
    caseletLabel: 'Caselet 2/3 • AI & Kỹ thuật phần mềm',
    caseletLabelEn: 'Caselet 2/3 • Generative AI Engineering',
    subType: 'Suy luận diễn giải (Paraphrase True)',
    subTypeEn: 'Logical Paraphrase',
    difficulty: 'medium',
    companyTags: ['SHL Verify', 'PwC', 'Deloitte'],
    recommendedSeconds: 50,
    passage: P1_VI,
    passageEn: P1_EN,
    prompt: 'Nhận định: "Theo kết luận báo cáo, chỉ riêng việc chọn một mô hình AI tốt nhất không phải là yếu tố duy nhất quyết định hiệu quả năng suất ròng."',
    promptEn: 'Statement: "According to the report, selecting a superior AI model is not the sole determinant of net productivity gains."',
    options: TFC_VI,
    optionsEn: TFC_EN,
    correctIndex: 0,
    hint: 'Đọc vế cuối cùng của đoạn văn: "rather than solely on the choice of AI model".',
    explanation: [
      '• Đáp án: **Đúng (True)**.',
      '• Câu cuối khẳng định hiệu quả ròng phụ thuộc mạnh vào mức độ trưởng thành của quy trình kỹ thuật nội bộ, **"chứ không chỉ phụ thuộc vào mô hình AI được lựa chọn"**.',
    ].join('\n'),
    proTip: 'Trong SHL Verbal tiếng Anh, chú ý cụm `not solely` = `not the sole determinant` — đây là kiểu paraphrase chuẩn xác cho đáp án **True**.',
  },
  {
    id: 'ver_v1_q3',
    category: 'verbal',
    caseletId: 'v1',
    caseletLabel: 'Caselet 3/3 • AI & Kỹ thuật phần mềm',
    caseletLabelEn: 'Caselet 3/3 • Generative AI Engineering',
    subType: 'Bẫy nhóm ngoài phạm vi (Cannot Say)',
    subTypeEn: 'Out-of-Scope Comparison',
    difficulty: 'hard',
    companyTags: ['SHL Verify', 'Big 4', 'McKinsey'],
    recommendedSeconds: 55,
    passage: P1_VI,
    passageEn: P1_EN,
    prompt: 'Nhận định: "Các doanh nghiệp công nghệ tại châu Âu đạt mức tăng tốc viết mã nhờ AI thấp hơn so với 400 doanh nghiệp châu Á được khảo sát."',
    promptEn: 'Statement: "European technology firms achieved smaller coding speed improvements from AI than the 400 surveyed Asian firms."',
    options: TFC_VI,
    optionsEn: TFC_EN,
    correctIndex: 2,
    hint: 'Đoạn văn có hề nhắc tới dữ liệu của các doanh nghiệp châu Âu không?',
    explanation: [
      '• Đáp án: **Không đủ dữ kiện (Cannot Say)**.',
      '• Khảo sát chỉ thực hiện trên 400 doanh nghiệp châu Á và không đưa ra bất kỳ so sánh nào với châu Âu.',
    ].join('\n'),
    proTip: 'Thấy một đối tượng địa lý hoặc nhóm mới chưa từng xuất hiện trong đoạn văn (`European firms`) → chốt ngay **Cannot Say** trong 5 giây!',
  },

  // ---- CASELET V2 (Hybrid Work) ----
  {
    id: 'ver_v2_q1',
    category: 'verbal',
    caseletId: 'v2',
    caseletLabel: 'Caselet 1/3 • Làm việc Hybrid',
    caseletLabelEn: 'Caselet 1/3 • Hybrid Work Policy',
    subType: 'Bẫy khái niệm chưa nhắc tới (Cannot Say)',
    subTypeEn: 'Unstated Metric Trap',
    difficulty: 'medium',
    companyTags: ['SHL Verify', 'KPMG', 'Grab'],
    recommendedSeconds: 50,
    passage: P2_VI,
    passageEn: P2_EN,
    prompt: 'Nhận định: "Năng suất làm việc cá nhân của nhóm nhân sự có thâm niên trên 3 năm đã tăng lên rõ rệt nhờ mô hình Hybrid."',
    promptEn: 'Statement: "Individual work productivity among staff with more than three years of tenure increased significantly under hybrid working."',
    options: TFC_VI,
    optionsEn: TFC_EN,
    correctIndex: 2,
    hint: 'Đoạn văn nói về "tỷ lệ nghỉ việc tự nguyện" (voluntary attrition), có nhắc gì tới "năng suất" (productivity) không?',
    explanation: [
      '• Đáp án: **Không đủ dữ kiện (Cannot Say)**.',
      '• Đoạn văn chỉ ghi nhận **tỷ lệ nghỉ việc tự nguyện giảm**, hoàn toàn không nhắc tới năng suất làm việc tăng hay giảm.',
    ].join('\n'),
    proTip: 'Tuyệt đối không tự đánh đồng "ít nghỉ việc hơn" = "năng suất cao hơn" trong bài SHL Verbal!',
    vocabNotes: ['Voluntary attrition = Tỷ lệ nghỉ việc tự nguyện', 'Tenure = Thâm niên công tác'],
  },
  {
    id: 'ver_v2_q2',
    category: 'verbal',
    caseletId: 'v2',
    caseletLabel: 'Caselet 2/3 • Làm việc Hybrid',
    caseletLabelEn: 'Caselet 2/3 • Hybrid Work Policy',
    subType: 'So sánh định lượng trực tiếp (True)',
    subTypeEn: 'Direct Quantitative Comparison',
    difficulty: 'easy',
    companyTags: ['SHL Verify', 'PwC', 'EY'],
    recommendedSeconds: 45,
    passage: P2_VI,
    passageEn: P2_EN,
    prompt: 'Nhận định: "Tại một số ngân hàng lớn nêu trong bài, nhân viên mới trong 6 tháng đầu phải đến văn phòng số ngày tối thiểu nhiều gấp đôi nhân sự lâu năm."',
    promptEn: 'Statement: "At several large banks mentioned in the passage, new joiners in their first six months are required to attend the office at least twice as many days per week as tenured staff."',
    options: TFC_VI,
    optionsEn: TFC_EN,
    correctIndex: 0,
    hint: 'So sánh "ít nhất 4 ngày/tuần" của nhân viên mới với "2 ngày/tuần" của nhân sự lâu năm.',
    explanation: [
      '• Đáp án: **Đúng (True)**.',
      '• Nhân viên mới: tối thiểu **4 ngày/tuần**; Nhân sự lâu năm: **2 ngày/tuần** → 4 = 2 × 2 (gấp đôi chính xác!).',
    ].join('\n'),
    proTip: 'Đề SHL Verbal rất chuộng chuyển đổi con số cụ thể thành tỷ lệ (`4 days vs 2 days` → `twice as many`).',
  },
  {
    id: 'ver_v2_q3',
    category: 'verbal',
    caseletId: 'v2',
    caseletLabel: 'Caselet 3/3 • Làm việc Hybrid',
    caseletLabelEn: 'Caselet 3/3 • Hybrid Work Policy',
    subType: 'Đảo ngược nhóm đối tượng (False)',
    subTypeEn: 'Reversed Subject Trap',
    difficulty: 'medium',
    companyTags: ['SHL Verify', 'Deloitte', 'Banking'],
    recommendedSeconds: 50,
    passage: P2_VI,
    passageEn: P2_EN,
    prompt: 'Nhận định: "Theo đoạn văn, nhân sự mới tuyển dụng dễ tiếp nhận phản hồi trực tiếp từ quản lý hơn khi làm việc theo mô hình Hybrid."',
    promptEn: 'Statement: "According to the passage, newly hired employees found it easier to receive informal managerial feedback under hybrid working."',
    options: TFC_VI,
    optionsEn: TFC_EN,
    correctIndex: 1,
    hint: 'Đọc câu thứ 2: nhân sự mới "gặp khó khăn hơn" (struggled more).',
    explanation: [
      '• Đáp án: **Sai (False)**.',
      '• Đoạn văn nêu ngược lại hoàn toàn: nhân sự mới **gặp khó khăn hơn** (struggled more) trong việc hòa nhập văn hóa và nhận phản hồi từ quản lý.',
    ].join('\n'),
    proTip: 'Kiểm tra nhanh cặp từ trái nghĩa (`easier` vs `struggled more`) — đây là mẫu câu False kinh điển.',
  },

  // ---- CASELET V3 (EV Battery & Grid) ----
  {
    id: 'ver_v3_q1',
    category: 'verbal',
    caseletId: 'v3',
    caseletLabel: 'Caselet 1/3 • Chuỗi cung ứng Xe điện',
    caseletLabelEn: 'Caselet 1/3 • EV Supply Chain',
    subType: 'Suy luận tổng hợp (True)',
    subTypeEn: 'Logical Synthesis',
    difficulty: 'medium',
    companyTags: ['McKinsey', 'BCG', 'SHL'],
    recommendedSeconds: 50,
    passage: P3_VI,
    passageEn: P3_EN,
    prompt: 'Nhận định: "Việc giá pin giảm mạnh một mình vẫn chưa đủ để loại bỏ hoàn toàn rào cản phổ cập xe điện ở nhiều nền kinh tế đang phát triển."',
    promptEn: 'Statement: "Sharp reductions in battery prices alone have not eliminated all barriers to EV adoption in many developing economies."',
    options: TFC_VI,
    optionsEn: TFC_EN,
    correctIndex: 0,
    hint: 'Đọc câu 2 và câu 3 nối nhau bằng từ "Dù vậy / Nevertheless".',
    explanation: [
      '• Đáp án: **Đúng (True)**.',
      '• Dù giá pin đã giảm hơn một nửa, đoạn văn nêu rõ tốc độ phổ cập xe điện tại nhiều nước đang phát triển vẫn bị kìm hãm bởi hạ tầng trạm sạc và chi phí lưới điện.',
    ].join('\n'),
    proTip: 'Từ nối tương phản (`Nevertheless / However / Yet`) luôn khẳng định vế trước không đủ để triệt tiêu vế sau.',
    vocabNotes: ['Constrained by = Bị kìm hãm/giới hạn bởi', 'Sparse infrastructure = Hạ tầng thưa thớt'],
  },
  {
    id: 'ver_v3_q2',
    category: 'verbal',
    caseletId: 'v3',
    caseletLabel: 'Caselet 2/3 • Chuỗi cung ứng Xe điện',
    caseletLabelEn: 'Caselet 2/3 • EV Supply Chain',
    subType: 'Phép tính ngầm trong chữ (False)',
    subTypeEn: 'Embedded Numerical Contradiction',
    difficulty: 'hard',
    companyTags: ['SHL Verify', 'Big 4', 'Consulting'],
    recommendedSeconds: 55,
    passage: P3_VI,
    passageEn: P3_EN,
    prompt: 'Nhận định: "Pin lithium-ion hiện chiếm hơn một nửa tổng giá thành sản xuất của một chiếc ô tô điện phổ thông."',
    promptEn: 'Statement: "Lithium-ion battery packs currently represent over half of the total manufacturing cost of a mass-market electric vehicle."',
    options: TFC_VI,
    optionsEn: TFC_EN,
    correctIndex: 1,
    hint: 'Câu đầu ghi "35% đến 40%" so với "hơn một nửa" (> 50%).',
    explanation: [
      '• Đáp án: **Sai (False)**.',
      '• Pin chỉ chiếm khoảng **35% đến 40%** giá thành sản xuất — thấp hơn 50% ("hơn một nửa"), mâu thuẫn trực tiếp! (Đừng nhầm với cụm "giảm hơn một nửa" ở câu thứ 2!).',
    ].join('\n'),
    proTip: 'Bẫy ghép nhầm cụm từ giữa câu 1 và câu 2 (`more than half` xuất hiện ở câu 2 về mức giảm giá, nhưng đề cố tình ghép vào câu 1 về tỷ trọng giá thành!).',
  },
  {
    id: 'ver_v3_q3',
    category: 'verbal',
    caseletId: 'v3',
    caseletLabel: 'Caselet 3/3 • Chuỗi cung ứng Xe điện',
    caseletLabelEn: 'Caselet 3/3 • EV Supply Chain',
    subType: 'Bẫy kiến thức ngoài (Cannot Say)',
    subTypeEn: 'Outside Knowledge Trap',
    difficulty: 'medium',
    companyTags: ['SHL Verify', 'P&G', 'Unilever'],
    recommendedSeconds: 50,
    passage: P3_VI,
    passageEn: P3_EN,
    prompt: 'Nhận định: "Pin LFP có quãng đường di chuyển mỗi lần sạc ngắn hơn so với pin NMC truyền thống."',
    promptEn: 'Statement: "LFP batteries deliver a shorter driving range per charge than traditional NMC batteries."',
    options: TFC_VI,
    optionsEn: TFC_EN,
    correctIndex: 2,
    hint: 'Ngoài đời thực điều này có thể đúng về mặt kỹ thuật — nhưng đoạn văn có nhắc chữ nào tới "pin NMC" hay "quãng đường di chuyển" không?',
    explanation: [
      '• Đáp án: **Không đủ dữ kiện (Cannot Say)**.',
      '• Đoạn văn chỉ nhắc cải tiến hóa học LFP giúp giảm giá pin, hoàn toàn không đề cập tới pin NMC hay quãng đường di chuyển.',
    ].join('\n'),
    proTip: 'Đây là bẫy kinh điển giết chết dân chuyên ngành: biết quá rõ kiến thức thực tế bên ngoài rồi quên mất đề hỏi "dựa duy nhất trên đoạn văn"!',
  },

  // ---- CASELET V4 (EU Carbon / ESG) ----
  {
    id: 'ver_v4_q1',
    category: 'verbal',
    caseletId: 'v4',
    caseletLabel: 'Caselet 1/3 • Quy định ESG Châu Âu',
    caseletLabelEn: 'Caselet 1/3 • EU Carbon Compliance',
    subType: 'Suy ngược nhóm đối lập (Cannot Say)',
    subTypeEn: 'Opposite-Group Assumption Trap',
    difficulty: 'hard',
    companyTags: ['Big 4', 'Deloitte', 'EY', 'SHL'],
    recommendedSeconds: 55,
    passage: P4_VI,
    passageEn: P4_EN,
    prompt: 'Nhận định: "Các doanh nghiệp dệt may quy mô lớn không bị giảm biên lợi nhuận khi tuân thủ quy định công bố phát thải của EU."',
    promptEn: 'Statement: "Large-scale apparel manufacturers will experience no profit margin compression when complying with the EU emissions disclosure rules."',
    options: TFC_VI,
    optionsEn: TFC_EN,
    correctIndex: 2,
    hint: 'Đoạn văn nói về tác động lên xưởng quy mô nhỏ — có khẳng định gì về doanh nghiệp quy mô lớn không?',
    explanation: [
      '• Đáp án: **Không đủ dữ kiện (Cannot Say)**.',
      '• Nghiên cứu chỉ nêu mức giảm 1.5–2.5 điểm % ở **xưởng quy mô nhỏ**, không cung cấp thông tin nào về biên lợi nhuận của doanh nghiệp quy mô lớn.',
    ].join('\n'),
    proTip: 'Đoạn văn nói về A (small-scale), câu hỏi hỏi về B (large-scale) → 90% là **Cannot Say**!',
    vocabNotes: ['Compress profit margins = Thu hẹp biên lợi nhuận', 'Compliance costs = Chi phí tuân thủ quy định'],
  },
  {
    id: 'ver_v4_q2',
    category: 'verbal',
    caseletId: 'v4',
    caseletLabel: 'Caselet 2/3 • Quy định ESG Châu Âu',
    caseletLabelEn: 'Caselet 2/3 • EU Carbon Compliance',
    subType: 'Chi tiết phạm vi bắt buộc (False)',
    subTypeEn: 'Scope Detail Contradiction',
    difficulty: 'easy',
    companyTags: ['Big 4', 'KPMG', 'SHL'],
    recommendedSeconds: 45,
    passage: P4_VI,
    passageEn: P4_EN,
    prompt: 'Nhận định: "Từ năm 2026, nhà xuất khẩu dệt may vào EU chỉ cần công bố dữ liệu phát thải ở chuỗi cung ứng cấp 1."',
    promptEn: 'Statement: "From 2026, apparel exporters supplying the EU are only required to disclose carbon emissions for their Tier 1 supply chain."',
    options: TFC_VI,
    optionsEn: TFC_EN,
    correctIndex: 1,
    hint: 'Đọc câu đầu tiên: "cấp 1 và cấp 2" (both Tier 1 and Tier 2).',
    explanation: [
      '• Đáp án: **Sai (False)**.',
      '• Đoạn văn quy định bắt buộc công bố xuyên suốt **cả chuỗi cung ứng cấp 1 và cấp 2**, mâu thuẫn với từ "chỉ cần cấp 1" (only Tier 1).',
    ].join('\n'),
    proTip: 'Để ý chữ **`only`** kèm danh sách liệt kê — bỏ sót 1 mục trong danh sách bắt buộc là biến câu thành **False**!',
  },
  {
    id: 'ver_v4_q3',
    category: 'verbal',
    caseletId: 'v4',
    caseletLabel: 'Caselet 3/3 • Quy định ESG Châu Âu',
    caseletLabelEn: 'Caselet 3/3 • EU Carbon Compliance',
    subType: 'Lợi ích cạnh tranh trực tiếp (True)',
    subTypeEn: 'Direct Commercial Benefit',
    difficulty: 'easy',
    companyTags: ['Big 4', 'Unilever', 'SHL'],
    recommendedSeconds: 45,
    passage: P4_VI,
    passageEn: P4_EN,
    prompt: 'Nhận định: "Các nhà cung cấp sớm đạt chứng nhận xanh đang giành được những hợp đồng dài hạn ổn định hơn từ các thương hiệu châu Âu."',
    promptEn: 'Statement: "Suppliers that achieve green certification early are gaining more stable long-term orders from European fashion brands."',
    options: TFC_VI,
    optionsEn: TFC_EN,
    correctIndex: 0,
    hint: 'Đối chiếu trực tiếp câu cuối cùng của đoạn văn.',
    explanation: [
      '• Đáp án: **Đúng (True)**.',
      '• Câu cuối khẳng định trực tiếp điều này ("securing more stable, multi-year contracts from European fashion brands").',
    ].join('\n'),
    proTip: '`Multi-year contracts` = `long-term orders` — khớp nghĩa 100%.',
  },

  // ---- CASELET V5 (Semiconductor Supply Chain) ----
  {
    id: 'ver_v5_q1',
    category: 'verbal',
    caseletId: 'v5',
    caseletLabel: 'Caselet 1/3 • Chuỗi cung ứng Bán dẫn',
    caseletLabelEn: 'Caselet 1/3 • Semiconductor Supply Chain',
    subType: 'Suy luận tập con từ mệnh đề phủ định (False)',
    subTypeEn: 'Universal Negation Deduction',
    difficulty: 'hard',
    companyTags: ['McKinsey', 'Google', 'SHL'],
    recommendedSeconds: 55,
    passage: P5_VI,
    passageEn: P5_EN,
    prompt: 'Nhận định: "Theo các chuyên gia trong bài, Mỹ có thể tự chủ hoàn toàn mọi mắt xích bán dẫn trong vòng 10 năm tới nhờ thế mạnh thiết kế."',
    promptEn: 'Statement: "According to industry analysts cited in the passage, the United States can achieve full end-to-end semiconductor self-sufficiency within 10 years thanks to its chip design strength."',
    options: TFC_VI,
    optionsEn: TFC_EN,
    correctIndex: 1,
    hint: 'Mỹ là một quốc gia đơn lẻ, mà câu cuối nói "không quốc gia đơn lẻ nào... trong vòng một thập kỷ (10 năm)".',
    explanation: [
      '• Đáp án: **Sai (False)**.',
      '• Chuyên gia khẳng định **"không quốc gia đơn lẻ nào"** (no single nation) có thể tự chủ toàn bộ trong vòng 1 thập kỷ (10 năm) → Mỹ không thể là ngoại lệ → mâu thuẫn trực tiếp!',
    ].join('\n'),
    proTip: 'Quy đổi `a decade` = `10 years`, và nhớ: nếu "Không X nào có thể Y" là đúng thì "X cụ thể có thể Y" chắc chắn là **False**!',
    vocabNotes: ['End-to-end self-sufficiency = Tự chủ hoàn toàn từ đầu đến cuối', 'Leading-edge foundry = Nhà máy đúc chip tiên tiến'],
  },
  {
    id: 'ver_v5_q2',
    category: 'verbal',
    caseletId: 'v5',
    caseletLabel: 'Caselet 2/3 • Chuỗi cung ứng Bán dẫn',
    caseletLabelEn: 'Caselet 2/3 • Semiconductor Supply Chain',
    subType: 'Chi tiết vị trí địa lý (True)',
    subTypeEn: 'Factual Verification',
    difficulty: 'easy',
    companyTags: ['SHL', 'Tech Giants'],
    recommendedSeconds: 45,
    passage: P5_VI,
    passageEn: P5_EN,
    prompt: 'Nhận định: "Một doanh nghiệp tại Hà Lan hiện gần như nắm thế độc quyền về thiết bị quang khắc cực tím tiên tiến."',
    promptEn: 'Statement: "A single company in the Netherlands holds a near-monopoly on advanced extreme ultraviolet lithography machines."',
    options: TFC_VI,
    optionsEn: TFC_EN,
    correctIndex: 0,
    hint: 'Kiểm tra cụm "virtually monopolized by a single Dutch firm" ở câu đầu.',
    explanation: [
      '• Đáp án: **Đúng (True)**.',
      '• `Dutch firm` = công ty Hà Lan; `virtually monopolized` = gần như độc quyền (`near-monopoly`). Hoàn toàn khớp!',
    ].join('\n'),
    proTip: 'Nắm các tính từ quốc tịch tiếng Anh quen thuộc trong đề SHL: `Dutch` = Netherlands (Hà Lan), `Swiss` = Switzerland (Thụy Sĩ).',
  },
  {
    id: 'ver_v5_q3',
    category: 'verbal',
    caseletId: 'v5',
    caseletLabel: 'Caselet 3/3 • Chuỗi cung ứng Bán dẫn',
    caseletLabelEn: 'Caselet 3/3 • Semiconductor Supply Chain',
    subType: 'So sánh không có dữ kiện (Cannot Say)',
    subTypeEn: 'Unstated Ranking Comparison',
    difficulty: 'medium',
    companyTags: ['SHL', 'McKinsey', 'Big 4'],
    recommendedSeconds: 50,
    passage: P5_VI,
    passageEn: P5_EN,
    prompt: 'Nhận định: "Năng lực đúc chip dưới 5nm của Đài Loan hiện lớn hơn Hàn Quốc."',
    promptEn: 'Statement: "Taiwan currently possesses greater sub-5nm chip fabrication capacity than South Korea."',
    options: TFC_VI,
    optionsEn: TFC_EN,
    correctIndex: 2,
    hint: 'Đoạn văn nói năng lực đúc chip chủ yếu đặt tại "Đài Loan và Hàn Quốc" — có nói bên nào lớn hơn bên nào không?',
    explanation: [
      '• Đáp án: **Không đủ dữ kiện (Cannot Say)**.',
      '• Dù thực tế ngoài đời TSMC ở Đài Loan lớn hơn Samsung ở Hàn Quốc, đoạn văn chỉ liệt kê chung **"tại Đài Loan và Hàn Quốc"** mà không hề so sánh quy mô giữa hai nơi!',
    ].join('\n'),
    proTip: 'Thứ tự liệt kê `A and B` trong đoạn văn KHÔNG bao giờ có nghĩa là `A > B`!',
  },

  // ---- CASELET V6 (Cloud Cost) ----
  {
    id: 'ver_v6_q1',
    category: 'verbal',
    caseletId: 'v6',
    caseletLabel: 'Caselet 1/3 • Chi phí Điện toán Đám mây',
    caseletLabelEn: 'Caselet 1/3 • Enterprise Cloud Spending',
    subType: 'Suy luận số lượng ẩn (True)',
    subTypeEn: 'Embedded Quantity Deduction',
    difficulty: 'medium',
    companyTags: ['Google', 'Amazon', 'VNG', 'SHL'],
    recommendedSeconds: 50,
    passage: P6_VI,
    passageEn: P6_EN,
    prompt: 'Nhận định: "Có ít nhất 126 vị CTO tham gia khảo sát cho biết tổ chức của họ vượt ngân sách Cloud năm đầu tối thiểu 20%."',
    promptEn: 'Statement: "At least 126 surveyed CTOs reported that their organizations exceeded first-year cloud budgets by 20% or more."',
    options: TFC_VI,
    optionsEn: TFC_EN,
    correctIndex: 0,
    hint: '"Hơn một nửa" của 250 người (số nguyên) nghĩa là ít nhất bao nhiêu người?',
    explanation: [
      '• Đáp án: **Đúng (True)**.',
      '• Một nửa của 250 là 125. "Hơn một nửa" (more than half) của 250 CTO bắt buộc phải từ **126 người trở lên**!',
    ].join('\n'),
    proTip: 'Kiểm tra phép chia số nguyên: `> 50% of 250` ⇒ `≥ 126`. Đây là câu tủ rất hay gặp ở SHL Verbal & GMAT!',
    vocabNotes: ['Upfront capital expenditure = Đầu tư vốn cố định ban đầu (CapEx)', 'Idle resources = Tài nguyên nhàn rỗi'],
  },
  {
    id: 'ver_v6_q2',
    category: 'verbal',
    caseletId: 'v6',
    caseletLabel: 'Caselet 2/3 • Chi phí Điện toán Đám mây',
    caseletLabelEn: 'Caselet 2/3 • Enterprise Cloud Spending',
    subType: 'Phủ định lợi ích nêu trong bài (False)',
    subTypeEn: 'Benefit Contradiction',
    difficulty: 'easy',
    companyTags: ['SHL', 'Tech', 'Big 4'],
    recommendedSeconds: 45,
    passage: P6_VI,
    passageEn: P6_EN,
    prompt: 'Nhận định: "Để mở rộng công suất máy chủ trên Cloud vào mùa cao điểm, doanh nghiệp bắt buộc phải đầu tư vốn cố định ban đầu xây trung tâm dữ liệu vật lý."',
    promptEn: 'Statement: "Scaling server capacity on the cloud during peak seasons requires upfront capital expenditure on physical data centers."',
    options: TFC_VI,
    optionsEn: TFC_EN,
    correctIndex: 1,
    hint: 'Đọc câu đầu tiên: "mà không cần đầu tư vốn cố định ban đầu" (without upfront capital expenditure).',
    explanation: [
      '• Đáp án: **Sai (False)**.',
      '• Câu đầu nêu rõ Cloud cho phép mở rộng linh hoạt **mà KHÔNG cần** đầu tư vốn cố định ban đầu cho trung tâm dữ liệu vật lý.',
    ].join('\n'),
    proTip: 'Tìm từ phủ định ẩn `without` — đề thi rất hay đảo `without X` thành `requires X`.',
  },
  {
    id: 'ver_v6_q3',
    category: 'verbal',
    caseletId: 'v6',
    caseletLabel: 'Caselet 3/3 • Chi phí Điện toán Đám mây',
    caseletLabelEn: 'Caselet 3/3 • Enterprise Cloud Spending',
    subType: 'Bẫy năm thứ hai chưa đề cập (Cannot Say)',
    subTypeEn: 'Future-Period Extrapolation Trap',
    difficulty: 'medium',
    companyTags: ['SHL Verify', 'Big 4', 'Shopee'],
    recommendedSeconds: 50,
    passage: P6_VI,
    passageEn: P6_EN,
    prompt: 'Nhận định: "Sang năm thứ hai sử dụng Cloud, phần lớn các doanh nghiệp này đã đưa chi phí về đúng ngân sách dự toán."',
    promptEn: 'Statement: "By their second year in the cloud, most of these organizations had brought spending back within budget."',
    options: TFC_VI,
    optionsEn: TFC_EN,
    correctIndex: 2,
    hint: 'Khảo sát chỉ nêu kết quả "trong năm đầu" (first-year) — có nói gì về năm thứ hai không?',
    explanation: [
      '• Đáp án: **Không đủ dữ kiện (Cannot Say)**.',
      '• Đoạn văn chỉ cung cấp số liệu vượt dự toán trong **năm đầu tiên**, không đề cập gì tới tình hình chi phí ở năm thứ hai.',
    ].join('\n'),
    proTip: 'Bẫy mốc thời gian (`first year` vs `second year`): đoạn văn không nói tới tương lai ⇒ luôn là **Cannot Say**!',
  },
];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Preserves SHL Verbal Caselet grouping (1 passage -> 3 linked questions) when difficulty === 'mixed'
 */
export function getVerbalQuestions(
  count: number,
  difficulty: 'mixed' | Difficulty = 'mixed'
): Question[] {
  if (difficulty === 'mixed') {
    const caselets = shuffle(['v1', 'v2', 'v3', 'v4', 'v5', 'v6']);
    const ordered: Question[] = [];
    for (const cid of caselets) {
      ordered.push(...VERBAL_QUESTIONS.filter((q) => q.caseletId === cid));
      if (ordered.length >= count) break;
    }
    return ordered.slice(0, count);
  }
  const pool = VERBAL_QUESTIONS.filter((q) => q.difficulty === difficulty);
  return shuffle(pool).slice(0, count);
}
