import type { Difficulty, Question, TableData, ChartData } from '../types';

/* ==================== CASELET 1: GLOBAL E-COMMERCE ==================== */
const T1_VI: TableData = {
  title: 'Caselet 1: Kết quả kinh doanh theo khu vực (Năm 2025)',
  unit: 'triệu USD',
  footnote: 'Tỷ giá quy đổi tham chiếu: 1 EUR = 1.20 USD',
  headers: ['Khu vực', 'Doanh thu ($M)', 'Chi phí vận hành ($M)', 'Người dùng hoạt động (triệu)'],
  rows: [
    ['Bắc Mỹ', 480, 360, '24.0'],
    ['EMEA', 320, 256, '20.0'],
    ['APAC', 200, 140, '25.0'],
  ],
};
const T1_EN: TableData = {
  title: 'Caselet 1: Regional Financial Performance (FY 2025)',
  unit: 'USD millions',
  footnote: 'Reference FX Rate: 1 EUR = 1.20 USD',
  headers: ['Region', 'Revenue ($M)', 'Operating Cost ($M)', 'Active Users (M)'],
  rows: [
    ['North America', 480, 360, '24.0'],
    ['EMEA', 320, 256, '20.0'],
    ['APAC', 200, 140, '25.0'],
  ],
};

/* ==================== CASELET 2: BIG 4 CONSULTING ==================== */
const T2_VI: TableData = {
  title: 'Caselet 2: Hiệu suất nhóm Tư vấn Big 4 (160 giờ chuẩn/người/tháng)',
  headers: ['Cấp bậc', 'Nhân sự (FTE)', 'Đơn giá tính phí (USD/giờ)', 'Tỷ lệ Utilization (%)'],
  rows: [
    ['Analyst', 20, 90, '80%'],
    ['Consultant', 10, 150, '85%'],
    ['Manager', 5, 240, '75%'],
  ],
};
const T2_EN: TableData = {
  title: 'Caselet 2: Advisory Practice Utilization (160 standard hrs/FTE/month)',
  headers: ['Grade', 'Headcount (FTE)', 'Billable Rate (USD/hr)', 'Utilization (%)'],
  rows: [
    ['Analyst', 20, 90, '80%'],
    ['Consultant', 10, 150, '85%'],
    ['Manager', 5, 240, '75%'],
  ],
};

/* ==================== CASELET 3: FMCG GROUPED BAR CHART ==================== */
const C3_VI: ChartData = {
  type: 'groupedBar',
  title: 'Caselet 3: Quy mô doanh thu ngành hàng Đồ uống (2024 vs 2025)',
  unit: 'triệu USD',
  labels: ['Nước có ga', 'Nước tăng lực', 'Trà đóng chai'],
  series: [
    { name: '2024', color: '#94a3b8', values: [120, 200, 160] },
    { name: '2025', color: '#AF4FFD', values: [150, 230, 152] },
  ],
};
const C3_EN: ChartData = {
  type: 'groupedBar',
  title: 'Caselet 3: Beverage Category Market Revenue (2024 vs 2025)',
  unit: 'USD millions',
  labels: ['Sparkling Water', 'Energy Drinks', 'Iced Tea'],
  series: [
    { name: '2024', color: '#94a3b8', values: [120, 200, 160] },
    { name: '2025', color: '#AF4FFD', values: [150, 230, 152] },
  ],
};

/* ==================== CASELET 4: SUPER-APP MOBILITY ==================== */
const T4_VI: TableData = {
  title: 'Caselet 4: Hiệu suất gọi xe Đông Nam Á (Quý 3)',
  footnote: 'GMV = Số chuyến × Giá trị TB | Doanh thu thuần = GMV × Take Rate',
  headers: ['Thị trường', 'Số chuyến (triệu)', 'Giá trị TB (USD)', 'Take Rate (%)'],
  rows: [
    ['Việt Nam', 120, '2.50', '18%'],
    ['Thái Lan', 90, '3.20', '20%'],
    ['Indonesia', 180, '2.00', '15%'],
  ],
};
const T4_EN: TableData = {
  title: 'Caselet 4: Southeast Asia Mobility Performance (Q3)',
  footnote: 'GMV = Trips × Avg Fare | Net Revenue = GMV × Take Rate',
  headers: ['Market', 'Trips (M)', 'Avg Fare (USD)', 'Take Rate (%)'],
  rows: [
    ['Vietnam', 120, '2.50', '18%'],
    ['Thailand', 90, '3.20', '20%'],
    ['Indonesia', 180, '2.00', '15%'],
  ],
};

/* ==================== CASELET 5: SAAS QUARTERLY LINE CHART ==================== */
const C5_VI: ChartData = {
  type: 'line',
  title: 'Caselet 5: Doanh thu & Tổng chi phí SaaS theo Quý',
  unit: 'triệu USD',
  labels: ['Quý 1', 'Quý 2', 'Quý 3', 'Quý 4'],
  series: [
    { name: 'Doanh thu', color: '#AF4FFD', values: [80, 90, 100, 120] },
    { name: 'Tổng chi phí', color: '#FF5400', values: [64, 70.2, 75, 93.6] },
  ],
};
const C5_EN: ChartData = {
  type: 'line',
  title: 'Caselet 5: Quarterly SaaS Revenue vs. Total Operating Cost',
  unit: 'USD millions',
  labels: ['Q1', 'Q2', 'Q3', 'Q4'],
  series: [
    { name: 'Revenue', color: '#AF4FFD', values: [80, 90, 100, 120] },
    { name: 'Total Cost', color: '#FF5400', values: [64, 70.2, 75, 93.6] },
  ],
};

/* ==================== CASELET 6: DIGITAL MARKETING FUNNEL ==================== */
const T6_VI: TableData = {
  title: 'Caselet 6: Hiệu quả các kênh Digital Marketing (Tháng 11)',
  footnote: 'Số đơn hàng = Lượt click × Tỷ lệ chuyển đổi | CPA = Ngân sách / Số đơn hàng',
  headers: ['Kênh', 'Ngân sách ($ nghìn)', 'Lượt click', 'Tỷ lệ chuyển đổi (%)'],
  rows: [
    ['Search Ads', 180, '60,000', '4.0%'],
    ['Social Video', 240, '160,000', '2.5%'],
    ['Affiliate', 180, '60,000', '6.0%'],
  ],
};
const T6_EN: TableData = {
  title: 'Caselet 6: Digital Acquisition Channel Performance (November)',
  footnote: 'Orders = Clicks × Conversion Rate | CPA = Spend / Orders',
  headers: ['Channel', 'Ad Spend ($000s)', 'Clicks', 'Conversion Rate (%)'],
  rows: [
    ['Search Ads', 180, '60,000', '4.0%'],
    ['Social Video', 240, '160,000', '2.5%'],
    ['Affiliate', 180, '60,000', '6.0%'],
  ],
};

export const STATIC_NUMERICAL_QUESTIONS: Question[] = [
  // ---- CASELET 1 (3 linked questions) ----
  {
    id: 'num_c1_q1',
    category: 'numerical',
    caseletId: 'c1',
    caseletLabel: 'Caselet 1/3 • Tài chính Đa khu vực',
    caseletLabelEn: 'Caselet 1/3 • Regional Financials',
    subType: 'Tỷ trọng doanh thu (Revenue Share)',
    subTypeEn: 'Revenue Share Analysis',
    difficulty: 'easy',
    companyTags: ['SHL Verify G+', 'Big 4', 'Shopee'],
    recommendedSeconds: 50,
    table: T1_VI,
    tableEn: T1_EN,
    prompt: 'Doanh thu khu vực EMEA chiếm bao nhiêu phần trăm tổng doanh thu của cả 3 khu vực?',
    promptEn: 'What percentage of combined revenue across all three regions was generated by EMEA?',
    options: ['32.0%', '30.5%', '35.0%', '28.6%'],
    optionsEn: ['32.0%', '30.5%', '35.0%', '28.6%'],
    correctIndex: 0,
    hint: 'Cộng tổng doanh thu 3 khu vực (480 + 320 + 200) rồi lấy 320 chia cho tổng đó.',
    explanation: [
      '• Tổng doanh thu 3 khu vực = 480 + 320 + 200 = **1,000 triệu USD**.',
      '• Tỷ trọng của EMEA = 320 / 1,000 = **32.0%**.',
    ].join('\n'),
    proTip: 'Luôn kiểm tra tổng cột trước — nhiều bảng SHL cố ý thiết kế tổng tròn (1,000 hoặc 500) để bạn tính nhẩm trong 5 giây!',
    vocabNotes: ['Combined revenue = Tổng doanh thu cộng gộp', 'Operating cost = Chi phí vận hành'],
  },
  {
    id: 'num_c1_q2',
    category: 'numerical',
    caseletId: 'c1',
    caseletLabel: 'Caselet 2/3 • Tài chính Đa khu vực',
    caseletLabelEn: 'Caselet 2/3 • Regional Financials',
    subType: 'Biên lợi nhuận hoạt động (Operating Margin)',
    subTypeEn: 'Operating Margin Comparison',
    difficulty: 'medium',
    companyTags: ['SHL Verify G+', 'McKinsey', 'PwC'],
    recommendedSeconds: 65,
    table: T1_VI,
    tableEn: T1_EN,
    prompt: 'Biết Biên lợi nhuận hoạt động = (Doanh thu − Chi phí vận hành) / Doanh thu. Khu vực nào có biên lợi nhuận hoạt động cao nhất và đạt bao nhiêu?',
    promptEn: 'Operating Margin is defined as (Revenue − Operating Cost) / Revenue. Which region achieved the highest Operating Margin, and what was it?',
    options: ['APAC — 30.0%', 'Bắc Mỹ — 25.0%', 'Bắc Mỹ — 33.3%', 'EMEA — 20.0%'],
    optionsEn: ['APAC — 30.0%', 'North America — 25.0%', 'North America — 33.3%', 'EMEA — 20.0%'],
    correctIndex: 0,
    hint: 'Tính lợi nhuận = Doanh thu − Chi phí rồi chia cho Doanh thu của từng khu vực (cẩn thận không chia cho Chi phí!).',
    explanation: [
      '• Bắc Mỹ: (480 − 360) / 480 = 120 / 480 = **25.0%** (bẫy 33.3% là chia cho chi phí 360).',
      '• EMEA: (320 − 256) / 320 = 64 / 320 = **20.0%**.',
      '• APAC: (200 − 140) / 200 = 60 / 200 = **30.0%** (Cao nhất!).',
    ].join('\n'),
    proTip: 'Bẫy SHL: Bắc Mỹ có lợi nhuận tuyệt đối cao gấp đôi APAC ($120M vs $60M) nhưng biên lợi nhuận (%) lại thấp hơn!',
    vocabNotes: ['Operating Margin = Biên lợi nhuận hoạt động (Profit / Revenue)', 'Markup = Lợi nhuận / Chi phí (khác Margin!)'],
  },
  {
    id: 'num_c1_q3',
    category: 'numerical',
    caseletId: 'c1',
    caseletLabel: 'Caselet 3/3 • Tài chính Đa khu vực',
    caseletLabelEn: 'Caselet 3/3 • Regional Financials',
    subType: 'Dự phóng ARPU & Quy đổi ngoại tệ (FX)',
    subTypeEn: 'ARPU Forecast & FX Conversion',
    difficulty: 'hard',
    companyTags: ['SHL Verify G+', 'Banking', 'Shopee'],
    recommendedSeconds: 85,
    table: T1_VI,
    tableEn: T1_EN,
    prompt: 'Nếu năm tới doanh thu bình quân trên mỗi người dùng (ARPU) tại APAC tăng 25% đồng thời số người dùng hoạt động tại APAC tăng 20%, tổng doanh thu APAC năm tới quy đổi sang EUR (1 EUR = 1.20 USD) sẽ đạt bao nhiêu?',
    promptEn: 'If APAC Revenue per Active User (ARPU) rises by 25% next year while APAC Active Users grow by 20%, what will APAC’s projected total revenue be in EUR (at 1 EUR = 1.20 USD)?',
    options: ['€250.0 triệu', '€300.0 triệu', '€360.0 triệu', '€241.7 triệu'],
    optionsEn: ['€250.0 million', '€300.0 million', '€360.0 million', '€241.7 million'],
    correctIndex: 0,
    hint: 'Doanh thu = ARPU × Số người dùng ⇒ nhân hệ số 1.25 × 1.20 lên doanh thu hiện tại $200M, sau đó chia cho 1.20 để đổi sang EUR!',
    explanation: [
      '• Hệ số tăng trưởng doanh thu APAC: 1.25 (ARPU) × 1.20 (Users) = **1.50 lần**.',
      '• Doanh thu APAC năm tới theo USD: $200M × 1.50 = **$300.0 triệu USD**.',
      '• Quy đổi sang EUR (1 EUR = 1.20 USD ⇒ chia 1.20): 300 / 1.20 = **€250.0 triệu**.',
    ].join('\n'),
    proTip: 'Siêu mẹo tối ưu 10 giây: Nhân 1.20 (Users) rồi lại chia 1.20 (tỷ giá EUR) → triệt tiêu nhau! Chỉ cần lấy 200 × 1.25 = **€250M** ngay lập tức!',
    vocabNotes: ['ARPU = Average Revenue Per User', 'Projected revenue = Doanh thu dự phóng'],
  },

  // ---- CASELET 2 (3 linked questions) ----
  {
    id: 'num_c2_q1',
    category: 'numerical',
    caseletId: 'c2',
    caseletLabel: 'Caselet 1/3 • Big 4 Advisory',
    caseletLabelEn: 'Caselet 1/3 • Big 4 Advisory',
    subType: 'Tổng giờ tính phí (Billable Hours)',
    subTypeEn: 'Billable Hours Calculation',
    difficulty: 'easy',
    companyTags: ['PwC', 'Deloitte', 'EY', 'KPMG'],
    recommendedSeconds: 50,
    table: T2_VI,
    tableEn: T2_EN,
    prompt: 'Tổng số giờ tính phí thực tế (Billable Hours) của toàn bộ nhóm **Analyst** trong 1 tháng là bao nhiêu?',
    promptEn: 'How many total billable hours were logged by the entire Analyst grade in one month?',
    options: ['2,560 giờ', '3,200 giờ', '2,400 giờ', '2,880 giờ'],
    optionsEn: ['2,560 hours', '3,200 hours', '2,400 hours', '2,880 hours'],
    correctIndex: 0,
    hint: 'Số giờ tính phí = Số người × 160 giờ × Tỷ lệ Utilization.',
    explanation: [
      '• Tổng giờ chuẩn của 20 Analyst = 20 × 160 = 3,200 giờ.',
      '• Nhân tỷ lệ Utilization 80%: 3,200 × 0.80 = **2,560 giờ**.',
    ].join('\n'),
    proTip: 'Trong đề Big 4, luôn kiểm tra xem câu hỏi hỏi **số giờ (hours)** hay **doanh thu (USD)** để tránh nhân thừa đơn giá.',
    vocabNotes: ['FTE = Full-Time Equivalent (Nhân sự toàn thời gian)', 'Utilization = Tỷ lệ giờ có thể xuất hóa đơn cho khách hàng'],
  },
  {
    id: 'num_c2_q2',
    category: 'numerical',
    caseletId: 'c2',
    caseletLabel: 'Caselet 2/3 • Big 4 Advisory',
    caseletLabelEn: 'Caselet 2/3 • Big 4 Advisory',
    subType: 'Doanh thu xuất hóa đơn (Billable Revenue)',
    subTypeEn: 'Billable Revenue',
    difficulty: 'medium',
    companyTags: ['PwC', 'Deloitte', 'EY', 'KPMG'],
    recommendedSeconds: 65,
    table: T2_VI,
    tableEn: T2_EN,
    prompt: 'Tổng doanh thu xuất hóa đơn trong 1 tháng của riêng cấp bậc **Manager** đạt bao nhiêu?',
    promptEn: 'What is the total monthly billable revenue generated solely by the Manager grade?',
    options: ['$144,000', '$192,000', '$156,000', '$128,000'],
    optionsEn: ['$144,000', '$192,000', '$156,000', '$128,000'],
    correctIndex: 0,
    hint: '5 Manager × 160 giờ × 75% × $240/giờ.',
    explanation: [
      '• Tổng giờ chuẩn: 5 × 160 = 800 giờ.',
      '• Giờ tính phí (75% = 3/4): 800 × 0.75 = 600 giờ.',
      '• Doanh thu xuất hóa đơn: 600 × $240 = **$144,000**.',
    ].join('\n'),
    proTip: 'Nhẩm phân số siêu nhanh: 75% = 3/4; 800 × 3/4 = 600; 6 × 24 = 144 → $144,000 không cần chạm máy tính!',
    vocabNotes: ['Solely = Duy nhất / chỉ riêng', 'Billable rate = Đơn giá tính phí theo giờ'],
  },
  {
    id: 'num_c2_q3',
    category: 'numerical',
    caseletId: 'c2',
    caseletLabel: 'Caselet 3/3 • Big 4 Advisory',
    caseletLabelEn: 'Caselet 3/3 • Big 4 Advisory',
    subType: 'Tỷ lệ thuận & Điều chỉnh đơn giá (SHL Shortcut)',
    subTypeEn: 'Proportional Rate Adjustment',
    difficulty: 'hard',
    companyTags: ['SHL Verify G+', 'Deloitte', 'McKinsey'],
    recommendedSeconds: 60,
    table: T2_VI,
    tableEn: T2_EN,
    prompt: 'Công ty muốn tăng tổng doanh thu tháng của nhóm Consultant thêm đúng **10%** chỉ bằng cách tăng đơn giá tính phí (giữ nguyên số người và tỷ lệ Utilization 85%). Đơn giá tính phí mới của Consultant phải là bao nhiêu?',
    promptEn: 'The firm aims to increase total monthly Consultant billable revenue by exactly 10% solely by raising the Consultant billable rate (holding headcount and 85% utilization constant). What must the new hourly rate be?',
    options: ['$165.00/giờ', '$162.75/giờ', '$167.65/giờ', '$170.00/giờ'],
    optionsEn: ['$165.00/hr', '$162.75/hr', '$167.65/hr', '$170.00/hr'],
    correctIndex: 0,
    hint: 'Khi nhân sự và Utilization không đổi, Doanh thu tỷ lệ thuận trực tiếp 1-1 với Đơn giá tính phí!',
    explanation: [
      '• Vì `Doanh thu = FTE × 160 × Utilization × Đơn giá`, khi FTE và Utilization giữ nguyên, muốn Doanh thu tăng 10% thì Đơn giá cũng chỉ cần tăng đúng **10%**.',
      '• Đơn giá mới = $150 × 1.10 = **$165.00/giờ**.',
    ].join('\n'),
    proTip: 'Đây là dạng câu "đo IQ tài chính" cực hay của SHL: người máy móc mất 70 giây nhân chia $204,000, người hiểu bản chất chốt đáp án trong 5 giây!',
    vocabNotes: ['Holding X constant = Giữ nguyên X không đổi'],
  },

  // ---- CASELET 3 (3 linked questions) ----
  {
    id: 'num_c3_q1',
    category: 'numerical',
    caseletId: 'c3',
    caseletLabel: 'Caselet 1/3 • Ngành hàng FMCG',
    caseletLabelEn: 'Caselet 1/3 • FMCG Category',
    subType: 'Tăng trưởng % cao nhất theo biểu đồ',
    subTypeEn: 'YoY Growth Rate Comparison',
    difficulty: 'easy',
    companyTags: ['P&G', 'Unilever', 'SHL'],
    recommendedSeconds: 50,
    chart: C3_VI,
    chartEn: C3_EN,
    prompt: 'Ngành hàng nào đạt tốc độ tăng trưởng phần trăm cao nhất từ năm 2024 sang năm 2025, và mức tăng là bao nhiêu?',
    promptEn: 'Which beverage category recorded the highest percentage increase in market revenue from 2024 to 2025?',
    options: ['Nước có ga (+25.0%)', 'Nước tăng lực (+15.0%)', 'Nước có ga (+20.0%)', 'Nước tăng lực (+30.0%)'],
    optionsEn: ['Sparkling Water (+25.0%)', 'Energy Drinks (+15.0%)', 'Sparkling Water (+20.0%)', 'Energy Drinks (+30.0%)'],
    correctIndex: 0,
    hint: 'Tính (Giá trị 2025 − Giá trị 2024) / Giá trị 2024 cho từng nhóm.',
    explanation: [
      '• Nước có ga: (150 − 120) / 120 = 30 / 120 = **+25.0%** (cao nhất!).',
      '• Nước tăng lực: (230 − 200) / 200 = 30 / 200 = **+15.0%** (tăng tuyệt đối bằng nhau +$30M nhưng nền lớn hơn).',
      '• Trà đóng chai: (152 − 160) / 160 = −8 / 160 = **−5.0%**.',
    ].join('\n'),
    proTip: 'Hai ngành cùng tăng tuyệt đối +$30M → ngành nào có cột gốc 2024 thấp hơn chắc chắn có % tăng trưởng cao hơn!',
  },
  {
    id: 'num_c3_q2',
    category: 'numerical',
    caseletId: 'c3',
    caseletLabel: 'Caselet 2/3 • Ngành hàng FMCG',
    caseletLabelEn: 'Caselet 2/3 • FMCG Category',
    subType: 'Tăng trưởng tổng hợp toàn danh mục',
    subTypeEn: 'Combined Portfolio Growth',
    difficulty: 'medium',
    companyTags: ['SHL Verify G+', 'Unilever', 'P&G'],
    recommendedSeconds: 70,
    chart: C3_VI,
    chartEn: C3_EN,
    prompt: 'Tổng doanh thu cộng gộp của cả 3 ngành hàng trong năm 2025 thay đổi xấp xỉ bao nhiêu phần trăm so với năm 2024?',
    promptEn: 'What was the approximate percentage change in combined market revenue across all three beverage categories from 2024 to 2025?',
    options: ['+10.8%', '+11.7%', '+9.8%', '+12.5%'],
    optionsEn: ['+10.8%', '+11.7%', '+9.8%', '+12.5%'],
    correctIndex: 0,
    hint: 'Tổng 2024 = 120 + 200 + 160; Tổng 2025 = 150 + 230 + 152. Không được lấy trung bình cộng (25% + 15% - 5%)/3!',
    explanation: [
      '• Tổng 2024 = 120 + 200 + 160 = **480 triệu USD**.',
      '• Tổng 2025 = 150 + 230 + 152 = **532 triệu USD**.',
      '• Mức tăng = 532 − 480 = +52 triệu USD → 52 / 480 = 13 / 120 ≈ **+10.83% (+10.8%)**.',
      '• Bẫy đề: +11.7% là lỗi lấy trung bình cộng đơn giản (25 + 15 − 5)/3.',
    ].join('\n'),
    proTip: 'Không bao giờ lấy trung bình cộng các tỷ lệ % của các nhóm có quy mô khác nhau! 10% của 480 là 48 → 52 nhỉnh hơn 48 đúng 4 (≈ 0.8%) → 10.8% ngay trong đầu!',
  },
  {
    id: 'num_c3_q3',
    category: 'numerical',
    caseletId: 'c3',
    caseletLabel: 'Caselet 3/3 • Ngành hàng FMCG',
    caseletLabelEn: 'Caselet 3/3 • FMCG Category',
    subType: 'Thị phần trong thị trường mở rộng',
    subTypeEn: 'Market Share Expansion Forecast',
    difficulty: 'hard',
    companyTags: ['P&G', 'McKinsey', 'BCG', 'SHL'],
    recommendedSeconds: 75,
    chart: C3_VI,
    chartEn: C3_EN,
    prompt: 'Năm 2025, thương hiệu Z nắm 20% thị phần ngành Nước tăng lực. Nếu năm 2026 ngành Nước tăng lực tăng thêm 10% so với năm 2025 và thương hiệu Z nâng thị phần lên 25%, doanh thu Nước tăng lực của thương hiệu Z năm 2026 sẽ đạt bao nhiêu?',
    promptEn: 'In 2025, Brand Z held 20% of the Energy Drinks market. If the Energy Drinks category grows a further 10% in 2026 and Brand Z increases its market share to 25%, what will Brand Z’s 2026 Energy Drinks revenue be?',
    options: ['$63.25 triệu', '$57.50 triệu', '$60.50 triệu', '$66.00 triệu'],
    optionsEn: ['$63.25 million', '$57.50 million', '$60.50 million', '$66.00 million'],
    correctIndex: 0,
    hint: 'Quy mô Nước tăng lực năm 2025 là $230M → năm 2026 (+10%) = $253M → lấy 25% của $253M.',
    explanation: [
      '• Quy mô Nước tăng lực năm 2025 (từ biểu đồ): **$230 triệu**.',
      '• Quy mô năm 2026 (+10%): $230M × 1.10 = **$253 triệu**.',
      '• Doanh thu Brand Z năm 2026 (25% = 1/4): $253M × 0.25 = **$63.25 triệu**.',
    ].join('\n'),
    proTip: 'Thông tin "20% thị phần năm 2025" là dữ kiện gây nhiễu (distractor) nếu câu hỏi chỉ hỏi doanh thu tuyệt đối năm 2026!',
  },

  // ---- CASELET 4 (3 linked questions) ----
  {
    id: 'num_c4_q1',
    category: 'numerical',
    caseletId: 'c4',
    caseletLabel: 'Caselet 1/3 • Super-App Mobility',
    caseletLabelEn: 'Caselet 1/3 • Super-App Mobility',
    subType: 'Tổng doanh thu thuần đa thị trường',
    subTypeEn: 'Multi-Market Net Revenue',
    difficulty: 'medium',
    companyTags: ['Grab', 'Shopee', 'SHL Verify G+'],
    recommendedSeconds: 75,
    table: T4_VI,
    tableEn: T4_EN,
    prompt: 'Tổng doanh thu thuần (Net Revenue) của cả 3 thị trường trong Quý 3 đạt bao nhiêu triệu USD?',
    promptEn: 'What was the combined Net Revenue across all three Southeast Asian markets in Q3?',
    options: ['$165.6 triệu', '$158.4 triệu', '$172.0 triệu', '$161.2 triệu'],
    optionsEn: ['$165.6 million', '$158.4 million', '$172.0 million', '$161.2 million'],
    correctIndex: 0,
    hint: 'Tính GMV từng thị trường rồi nhân Take Rate tương ứng.',
    explanation: [
      '• Việt Nam: 120 × 2.50 × 18% = 300 × 0.18 = **54.0M**.',
      '• Thái Lan: 90 × 3.20 × 20% = 288 × 0.20 = **57.6M**.',
      '• Indonesia: 180 × 2.00 × 15% = 360 × 0.15 = **54.0M**.',
      '• Tổng = 54.0 + 57.6 + 54.0 = **$165.6 triệu**.',
    ].join('\n'),
    proTip: 'Mẹo đuôi thập phân: .0 + .6 + .0 = đuôi **.6** → loại ngay 3 đáp án sai trong tích tắc!',
    vocabNotes: ['Take Rate = Tỷ lệ hoa hồng sàn thu trên tổng GMV', 'Avg Fare = Giá cước bình quân'],
  },
  {
    id: 'num_c4_q2',
    category: 'numerical',
    caseletId: 'c4',
    caseletLabel: 'Caselet 2/3 • Super-App Mobility',
    caseletLabelEn: 'Caselet 2/3 • Super-App Mobility',
    subType: 'Tỷ số GMV (Ratio)',
    subTypeEn: 'GMV Ratio Analysis',
    difficulty: 'easy',
    companyTags: ['Grab', 'SHL', 'Big 4'],
    recommendedSeconds: 45,
    table: T4_VI,
    tableEn: T4_EN,
    prompt: 'Tỷ số tối giản giữa tổng GMV của **Việt Nam** và tổng GMV của **Indonesia** là bao nhiêu?',
    promptEn: 'What is the simplified ratio of Vietnam’s GMV to Indonesia’s GMV in Q3?',
    options: ['5 : 6', '2 : 3', '3 : 4', '4 : 5'],
    optionsEn: ['5 : 6', '2 : 3', '3 : 4', '4 : 5'],
    correctIndex: 0,
    hint: 'GMV Việt Nam = 120 × 2.50 = 300; GMV Indonesia = 180 × 2.00 = 360.',
    explanation: [
      '• GMV Việt Nam = 120 × 2.50 = $300M.',
      '• GMV Indonesia = 180 × 2.00 = $360M.',
      '• Tỷ số: 300 : 360 = **5 : 6** (chia cả hai vế cho 60).',
    ].join('\n'),
    proTip: 'Chú ý thứ tự tỷ số "Việt Nam : Indonesia" — đề SHL hay gài đáp án ngược `6 : 5`!',
  },
  {
    id: 'num_c4_q3',
    category: 'numerical',
    caseletId: 'c4',
    caseletLabel: 'Caselet 3/3 • Super-App Mobility',
    caseletLabelEn: 'Caselet 3/3 • Super-App Mobility',
    subType: 'Phân tích độ nhạy (Sensitivity / Trade-off)',
    subTypeEn: 'Take-Rate vs. Volume Sensitivity',
    difficulty: 'hard',
    companyTags: ['Grab', 'Shopee', 'McKinsey', 'SHL'],
    recommendedSeconds: 80,
    table: T4_VI,
    tableEn: T4_EN,
    prompt: 'Tại Thái Lan, nếu công ty tăng Take Rate thêm 2 điểm phần trăm (từ 20% lên 22%) khiến số chuyến giảm 5% (giá cước TB không đổi), Doanh thu thuần tại Thái Lan sẽ thay đổi như thế nào?',
    promptEn: 'In Thailand, if the company raises its Take Rate by 2 percentage points (from 20% to 22%), causing trip volume to fall by 5% (at constant Avg Fare), how will Thailand’s Net Revenue change?',
    options: ['Tăng 4.5%', 'Tăng 5.0%', 'Giảm 3.0%', 'Tăng 2.0%'],
    optionsEn: ['Increase by 4.5%', 'Increase by 5.0%', 'Decrease by 3.0%', 'Increase by 2.0%'],
    correctIndex: 0,
    hint: 'Take Rate tăng từ 20% → 22% tức tăng 10% tương đối (22/20 = 1.10). Kết hợp với số chuyến giảm 5% (×0.95)!',
    explanation: [
      '• Take Rate tăng từ 20% lên 22% tương ứng hệ số: 22 / 20 = **1.10** (+10%).',
      '• Số chuyến giảm 5% tương ứng hệ số: **0.95**.',
      '• Hệ số tổng hợp cho Doanh thu thuần = 1.10 × 0.95 = **1.045 → Tăng 4.5%**!',
    ].join('\n'),
    proTip: 'Phân biệt **"2 điểm phần trăm (percentage points)"** (20% → 22%, tức tăng tương đối +10%) với **"tăng 2%"** (20% → 20.4%) — đây là bẫy ngôn từ kinh điển nhất của SHL & Consulting!',
    vocabNotes: ['Percentage points = Điểm phần trăm (cộng thẳng 20% + 2% = 22%)', 'Volume = Sản lượng / số chuyến'],
  },

  // ---- CASELET 5 (3 linked questions) ----
  {
    id: 'num_c5_q1',
    category: 'numerical',
    caseletId: 'c5',
    caseletLabel: 'Caselet 1/3 • Tài chính SaaS',
    caseletLabelEn: 'Caselet 1/3 • SaaS Financials',
    subType: 'Biên lợi nhuận vs Lợi nhuận tuyệt đối',
    subTypeEn: 'Profit Margin vs. Absolute Profit',
    difficulty: 'medium',
    companyTags: ['SHL Verify G+', 'McKinsey', 'Big 4'],
    recommendedSeconds: 65,
    chart: C5_VI,
    chartEn: C5_EN,
    prompt: 'Quý nào công ty đạt **Biên lợi nhuận** (`(Doanh thu − Chi phí) / Doanh thu`) cao nhất?',
    promptEn: 'In which quarter did the company achieve the highest Profit Margin, defined as (Revenue − Total Cost) / Revenue?',
    options: ['Quý 3 (25.0%)', 'Quý 4 (26.4%)', 'Quý 4 (22.0%)', 'Quý 2 (22.0%)'],
    optionsEn: ['Q3 (25.0%)', 'Q4 (26.4%)', 'Q4 (22.0%)', 'Q2 (22.0%)'],
    correctIndex: 0,
    hint: 'Quý 4 có lợi nhuận tuyệt đối cao nhất ($26.4M) nhưng doanh thu cũng lớn nhất ($120M).',
    explanation: [
      '• Quý 1: 16 / 80 = 20.0%.',
      '• Quý 2: 19.8 / 90 = 22.0%.',
      '• Quý 3: 25 / 100 = **25.0%** (Cao nhất!).',
      '• Quý 4: 26.4 / 120 = 22.0%.',
    ].join('\n'),
    proTip: 'Đáp án nhiễu "Q4 (26.4%)" cố tình dùng con số lợi nhuận tuyệt đối $26.4M gắn thêm dấu % để bẫy người đọc vội!',
  },
  {
    id: 'num_c5_q2',
    category: 'numerical',
    caseletId: 'c5',
    caseletLabel: 'Caselet 2/3 • Tài chính SaaS',
    caseletLabelEn: 'Caselet 2/3 • SaaS Financials',
    subType: 'Lợi nhuận trung bình theo quý',
    subTypeEn: 'Average Quarterly Operating Profit',
    difficulty: 'easy',
    companyTags: ['SHL', 'Big 4', 'Shopee'],
    recommendedSeconds: 55,
    chart: C5_VI,
    chartEn: C5_EN,
    prompt: 'Lợi nhuận trung bình mỗi quý của công ty trong cả năm đạt bao nhiêu triệu USD?',
    promptEn: 'What was the company’s average quarterly profit across all four quarters?',
    options: ['$21.8 triệu', '$22.4 triệu', '$21.2 triệu', '$23.1 triệu'],
    optionsEn: ['$21.8 million', '$22.4 million', '$21.2 million', '$23.1 million'],
    correctIndex: 0,
    hint: 'Cộng tổng Doanh thu 4 quý trừ tổng Chi phí 4 quý, rồi chia 4 (nhanh hơn tính từng quý!).',
    explanation: [
      '• Lợi nhuận 4 quý: Q1 = 16.0; Q2 = 19.8; Q3 = 25.0; Q4 = 26.4.',
      '• Tổng lợi nhuận cả năm = 87.2 triệu USD.',
      '• Trung bình mỗi quý = 87.2 / 4 = **$21.8 triệu USD**.',
    ].join('\n'),
    proTip: 'Nếu đã tính lợi nhuận 4 quý từ câu trước trong cùng Caselet, ghi nhanh ra giấy nháp để tái sử dụng cho câu sau tiết kiệm 30 giây!',
  },
  {
    id: 'num_c5_q3',
    category: 'numerical',
    caseletId: 'c5',
    caseletLabel: 'Caselet 3/3 • Tài chính SaaS',
    caseletLabelEn: 'Caselet 3/3 • SaaS Financials',
    subType: 'Tính ngược phần trăm chiết khấu (Reverse %)',
    subTypeEn: 'Reverse Percentage (Undiscounted Revenue)',
    difficulty: 'hard',
    companyTags: ['SHL Verify G+', 'KPMG', 'Unilever'],
    recommendedSeconds: 75,
    chart: C5_VI,
    chartEn: C5_EN,
    prompt: 'Trong tổng doanh thu $120 triệu của Quý 4, có $40 triệu đến từ các hợp đồng gia hạn Enterprise đã được chiết khấu 20%. Nếu KHÔNG áp dụng chiết khấu này, tổng doanh thu Quý 4 đã đạt bao nhiêu?',
    promptEn: 'Of Q4’s $120M revenue, $40M came from Enterprise renewals sold at a 20% seasonal discount. Had this discount not been applied, what would total Q4 revenue have been?',
    options: ['$130.0 triệu', '$128.0 triệu', '$144.0 triệu', '$150.0 triệu'],
    optionsEn: ['$130.0 million', '$128.0 million', '$144.0 million', '$150.0 million'],
    correctIndex: 0,
    hint: '$40M tương ứng với 80% giá gốc của nhóm hợp đồng gia hạn (không phải cộng 20% của $40M!).',
    explanation: [
      '• Doanh thu gia hạn trước chiết khấu 20% = $40M / 0.80 = **$50.0 triệu** (chênh lệch +$10.0 triệu).',
      '• Tổng doanh thu Quý 4 nếu không chiết khấu = $120M + $10M = **$130.0 triệu**.',
      '• Bẫy đề: $128.0M là lỗi lấy $40M × 20% = $8M; $150.0M là lỗi chia cả $120M cho 0.80!',
    ].join('\n'),
    proTip: 'Đọc kỹ chiết khấu áp dụng trên **toàn bộ doanh thu** hay chỉ trên **một phần doanh thu ($40M)**!',
  },

  // ---- CASELET 6 (3 linked questions — includes real SHL Cannot Say!) ----
  {
    id: 'num_c6_q1',
    category: 'numerical',
    caseletId: 'c6',
    caseletLabel: 'Caselet 1/3 • Digital Marketing Funnel',
    caseletLabelEn: 'Caselet 1/3 • Digital Marketing Funnel',
    subType: 'Chi phí mỗi đơn hàng (CPA)',
    subTypeEn: 'Cost Per Acquisition (CPA)',
    difficulty: 'easy',
    companyTags: ['Shopee', 'TikTok', 'Grab', 'Unilever'],
    recommendedSeconds: 60,
    table: T6_VI,
    tableEn: T6_EN,
    prompt: 'Kênh nào có Chi phí thu hút 1 đơn hàng thành công (CPA = Ngân sách / Số đơn hàng) thấp nhất và bằng bao nhiêu?',
    promptEn: 'Which channel achieved the lowest Cost Per Acquisition (CPA = Spend / Orders), and what was it?',
    options: ['Affiliate — $50/đơn', 'Social Video — $60/đơn', 'Search Ads — $75/đơn', 'Affiliate — $55/đơn'],
    optionsEn: ['Affiliate — $50/order', 'Social Video — $60/order', 'Search Ads — $75/order', 'Affiliate — $55/order'],
    correctIndex: 0,
    hint: 'Tính số đơn hàng = Clicks × Conversion Rate của từng kênh trước.',
    explanation: [
      '• Search Ads: 60,000 × 4.0% = 2,400 đơn → CPA = $180,000 / 2,400 = $75.',
      '• Social Video: 160,000 × 2.5% = 4,000 đơn → CPA = $240,000 / 4,000 = $60.',
      '• Affiliate: 60,000 × 6.0% = 3,600 đơn → CPA = $180,000 / 3,600 = **$50/đơn** (Thấp nhất!).',
    ].join('\n'),
    proTip: 'Search Ads và Affiliate có cùng ngân sách ($180k) và cùng số click (60k) → kênh nào có Conversion Rate cao hơn chắc chắn có CPA thấp hơn!',
  },
  {
    id: 'num_c6_q2',
    category: 'numerical',
    caseletId: 'c6',
    caseletLabel: 'Caselet 2/3 • Digital Marketing Funnel',
    caseletLabelEn: 'Caselet 2/3 • Digital Marketing Funnel',
    subType: 'CPA Trung bình trọng số (Blended CPA)',
    subTypeEn: 'Blended CPA (Weighted Average)',
    difficulty: 'medium',
    companyTags: ['SHL Verify G+', 'Shopee', 'Grab'],
    recommendedSeconds: 65,
    table: T6_VI,
    tableEn: T6_EN,
    prompt: 'Chi phí trung bình trên mỗi đơn hàng (Blended CPA) tính gộp trên cả 3 kênh trong tháng 11 là bao nhiêu?',
    promptEn: 'What was the blended (overall) Cost Per Acquisition across all three channels combined in November?',
    options: ['$60.00/đơn', '$61.67/đơn', '$58.50/đơn', '$62.50/đơn'],
    optionsEn: ['$60.00/order', '$61.67/order', '$58.50/order', '$62.50/order'],
    correctIndex: 0,
    hint: 'Lấy Tổng ngân sách 3 kênh chia cho Tổng số đơn hàng 3 kênh (không lấy trung bình cộng của $75, $60, $50!).',
    explanation: [
      '• Tổng ngân sách = $180k + $240k + $180k = **$600,000**.',
      '• Tổng đơn hàng = 2,400 + 4,000 + 3,600 = **10,000 đơn**.',
      '• Blended CPA = $600,000 / 10,000 = **$60.00/đơn**.',
      '• Bẫy đề: $61.67 là lỗi lấy trung bình cộng (75 + 60 + 50)/3.',
    ].join('\n'),
    proTip: 'Trong SHL Numerical, cụm từ **"blended / overall average"** luôn có nghĩa là `Tổng Tử / Tổng Mẫu`, tuyệt đối không lấy trung bình cộng đơn giản!',
  },
  {
    id: 'num_c6_q3',
    category: 'numerical',
    caseletId: 'c6',
    caseletLabel: 'Caselet 3/3 • Digital Marketing Funnel',
    caseletLabelEn: 'Caselet 3/3 • Digital Marketing Funnel',
    subType: 'Bẫy Thiếu dữ kiện (SHL Numerical Cannot Say)',
    subTypeEn: 'Data Sufficiency Trap (Cannot Say)',
    difficulty: 'hard',
    companyTags: ['SHL Verify G+', 'McKinsey', 'Big 4'],
    recommendedSeconds: 55,
    table: T6_VI,
    tableEn: T6_EN,
    prompt: 'Chỉ dựa vào bảng trên, kênh nào mang lại **Tỷ suất doanh thu trên chi phí quảng cáo (ROAS = Tổng doanh thu đơn hàng / Ngân sách)** cao nhất?',
    promptEn: 'Based strictly on the table above, which channel generated the highest Return on Ad Spend (ROAS = Total Order Revenue / Ad Spend)?',
    options: [
      'Không đủ dữ kiện (Cannot Say)',
      'Affiliate',
      'Social Video',
      'Search Ads',
    ],
    optionsEn: [
      'Cannot Say (Insufficient Data)',
      'Affiliate',
      'Social Video',
      'Search Ads',
    ],
    correctIndex: 0,
    hint: 'Để tính ROAS cần biết Tổng doanh thu đơn hàng (= Số đơn hàng × Giá trị đơn hàng trung bình AOV). Bảng có cho AOV không?',
    explanation: [
      '• Đáp án là **Không đủ dữ kiện (Cannot Say)**.',
      '• Bảng chỉ cho Ngân sách, Clicks và Số đơn hàng, **không hề cung cấp Giá trị đơn hàng trung bình (AOV)** của từng kênh.',
      '• Ví dụ: Search Ads có CPA $75 nhưng nếu đơn hàng Search Ads trị giá $500 còn đơn Affiliate chỉ $100 thì ROAS của Search Ads vẫn cao hơn nhiều!',
    ].join('\n'),
    proTip: 'Trong đề SHL Numerical thật, đáp án **"Cannot Say"** xuất hiện ở những câu hỏi đánh vào việc bạn tự giả định "mọi đơn hàng có giá trị như nhau"!',
    vocabNotes: ['ROAS = Return on Ad Spend', 'AOV = Average Order Value (Giá trị trung bình mỗi đơn hàng)'],
  },
];

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Dynamic Multi-Column Corporate Numerical Generator (Bilingual EN/VI)
 */
export function generateDynamicNumerical(difficulty: Difficulty, idx: number): Question {
  const baseA = randInt(4, 10) * 25;
  const baseB = randInt(5, 12) * 20;
  const baseC = randInt(6, 14) * 20;
  const pctA = [12, 16, 20, 24][idx % 4];
  const pctB = [10, 15, 25][idx % 3];
  const pctC = [5, 10, 20][idx % 3];

  const newA = Math.round(baseA * (1 + pctA / 100));
  const newB = Math.round(baseB * (1 + pctB / 100));
  const newC = Math.round(baseC * (1 + pctC / 100));

  const totalOld = baseA + baseB + baseC;
  const totalNew = newA + newB + newC;
  const diff = totalNew - totalOld;
  const growthPct = Number(((diff / totalOld) * 100).toFixed(1));

  const distractors = new Set<string>([`${growthPct.toFixed(1)}%`]);
  for (const off of [1.5, -1.6, 2.4, -2.2, 0.9]) {
    distractors.add(`${Math.max(1, growthPct + off).toFixed(1)}%`);
    if (distractors.size === 4) break;
  }
  const opts = shuffle(Array.from(distractors));

  const tableVi: TableData = {
    title: 'Doanh số theo phân khúc khách hàng (triệu USD)',
    headers: ['Phân khúc', 'Năm 2025 ($M)', 'Năm 2026 ($M)'],
    rows: [
      ['Enterprise', baseA, newA],
      ['Mid-Market', baseB, newB],
      ['SMB', baseC, newC],
    ],
  };
  const tableEn: TableData = {
    title: 'Annual Revenue by Customer Segment ($M)',
    headers: ['Segment', 'FY 2025 ($M)', 'FY 2026 ($M)'],
    rows: [
      ['Enterprise', baseA, newA],
      ['Mid-Market', baseB, newB],
      ['SMB', baseC, newC],
    ],
  };

  return {
    id: `num_dyn_${Date.now()}_${idx}`,
    category: 'numerical',
    subType: 'Tăng trưởng tổng hợp danh mục (Tự sinh)',
    subTypeEn: 'Combined Segment YoY Growth',
    difficulty,
    companyTags: ['SHL', 'Big 4', 'Shopee'],
    recommendedSeconds: 70,
    table: tableVi,
    tableEn: tableEn,
    prompt:
      'Tổng doanh số cộng gộp của cả 3 phân khúc trong năm 2026 tăng xấp xỉ bao nhiêu phần trăm so với năm 2025?',
    promptEn:
      'By approximately what percentage did combined revenue across all three customer segments increase from FY 2025 to FY 2026?',
    options: opts,
    optionsEn: opts,
    correctIndex: opts.indexOf(`${growthPct.toFixed(1)}%`),
    hint: 'Cộng tổng cột FY 2025 và tổng cột FY 2026 trước, rồi tính (Tổng mới − Tổng cũ) / Tổng cũ.',
    explanation: [
      `• Tổng FY 2025: ${baseA} + ${baseB} + ${baseC} = **${totalOld}M**.`,
      `• Tổng FY 2026: ${newA} + ${newB} + ${newC} = **${totalNew}M**.`,
      `• Tăng trưởng tổng hợp: (${totalNew} − ${totalOld}) / ${totalOld} = ${diff} / ${totalOld} ≈ **${growthPct.toFixed(1)}%**.`,
    ].join('\n'),
    proTip:
      'Đừng cộng % riêng từng dòng rồi chia 3 — vì trọng số 3 phân khúc khác nhau! Luôn chia chênh lệch tổng cho tổng gốc.',
  };
}

function shuffleQuestionOptions(q: Question): Question {
  const indices = q.options.map((_, i) => i);
  const mixed = shuffle(indices);
  return {
    ...q,
    options: mixed.map((i) => q.options[i]),
    optionsEn: q.optionsEn ? mixed.map((i) => q.optionsEn![i]) : undefined,
    correctIndex: mixed.indexOf(q.correctIndex),
  };
}

/**
 * Returns Numerical questions preserving Caselet grouping when difficulty === 'mixed'
 * (just like real SHL where 1 data table stays on screen for 3 linked questions!).
 */
export function getNumericalQuestions(
  count: number,
  difficulty: 'mixed' | Difficulty = 'mixed'
): Question[] {
  if (difficulty === 'mixed') {
    // Group by caseletId and shuffle caselet order, keeping linked Q1->Q2->Q3 intact!
    const caseletIds = shuffle(['c1', 'c2', 'c3', 'c4', 'c5', 'c6']);
    const ordered: Question[] = [];
    for (const cid of caseletIds) {
      const group = STATIC_NUMERICAL_QUESTIONS.filter((q) => q.caseletId === cid).map(
        shuffleQuestionOptions
      );
      ordered.push(...group);
      if (ordered.length >= count) break;
    }
    const result = ordered.slice(0, count);
    let dynIdx = 0;
    while (result.length < count) {
      result.push(generateDynamicNumerical('medium', dynIdx++));
    }
    return result;
  }

  const filtered = shuffle(
    STATIC_NUMERICAL_QUESTIONS.filter((q) => q.difficulty === difficulty)
  )
    .map(shuffleQuestionOptions)
    .slice(0, count);
  let dynIdx = 0;
  while (filtered.length < count) {
    filtered.push(generateDynamicNumerical(difficulty, dynIdx++));
  }
  return filtered;
}
