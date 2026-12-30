import type { Difficulty, Question } from '../types';

export const STATIC_NUMERICAL_QUESTIONS: Question[] = [
  {
    id: 'num_shopee_gmv',
    category: 'numerical',
    subType: 'Phân tích tăng trưởng theo quý (YoY / QoQ)',
    difficulty: 'easy',
    companyTags: ['Shopee', 'SHL', 'Big 4'],
    recommendedSeconds: 60,
    prompt:
      'Dựa vào biểu đồ GMV (Tổng giá trị giao dịch) theo 4 quý của một sàn thương mại điện tử dưới đây, tỷ lệ tăng trưởng GMV từ Quý 1 sang Quý 2 và từ Quý 3 sang Quý 4 lần lượt là bao nhiêu?',
    chart: {
      type: 'bar',
      title: 'GMV theo Quý năm 2025',
      unit: 'triệu USD',
      labels: ['Quý 1', 'Quý 2', 'Quý 3', 'Quý 4'],
      series: [{ name: 'GMV (triệu USD)', color: '#4f46e5', values: [420, 483, 525, 630] }],
    },
    options: ['15.0% và 20.0%', '13.0% và 16.7%', '15.0% và 16.7%', '14.5% và 20.0%'],
    correctIndex: 0,
    hint: 'Công thức tăng trưởng QoQ = (Quý sau − Quý trước) / Quý trước × 100%.',
    explanation: [
      '• Quý 1 → Quý 2: (483 − 420) / 420 = 63 / 420 = 3 / 20 = **15.0%**.',
      '• Quý 3 → Quý 4: (630 − 525) / 525 = 105 / 525 = 1 / 5 = **20.0%**.',
      '• Lưu ý bẫy: 16.7% là lỗi chia nhầm cho số sau (105 / 630).',
    ].join('\n'),
    proTip:
      'Luôn chia cho **giá trị gốc (kỳ trước)**. Mẹo nhẩm nhanh: 10% của 420 là 42, 5% là 21 → 42 + 21 = 63 → đúng 15% trong 3 giây!',
  },
  {
    id: 'num_grab_netrev',
    category: 'numerical',
    subType: 'Bảng số liệu đa biến (Take Rate & Doanh thu thuần)',
    difficulty: 'medium',
    companyTags: ['Grab', 'Shopee', 'SHL Verify G+'],
    recommendedSeconds: 75,
    prompt:
      'Bảng dưới thống kê hoạt động gọi xe tại 3 thị trường Đông Nam Á trong 1 quý. Biết Doanh thu thuần = Số chuyến × Giá trị TB/chuyến × Tỷ lệ hoa hồng. Tổng doanh thu thuần của cả 3 thị trường đạt bao nhiêu triệu USD?',
    table: {
      title: 'Hiệu suất gọi xe theo thị trường (Quý 3)',
      headers: ['Thị trường', 'Số chuyến (triệu)', 'Giá trị TB (USD)', 'Tỷ lệ hoa hồng (%)'],
      rows: [
        ['Việt Nam', 120, '2.50', '18%'],
        ['Thái Lan', 90, '3.20', '20%'],
        ['Indonesia', 180, '2.00', '15%'],
      ],
    },
    options: ['165.6 triệu USD', '158.4 triệu USD', '172.0 triệu USD', '161.2 triệu USD'],
    correctIndex: 0,
    hint: 'Tính riêng GMV (Số chuyến × Giá trị TB) của từng nước rồi nhân với % hoa hồng.',
    explanation: [
      '• Việt Nam: 120 × 2.50 × 18% = 300 × 0.18 = **54.0** triệu USD.',
      '• Thái Lan: 90 × 3.20 × 20% = 288 × 0.20 = **57.6** triệu USD.',
      '• Indonesia: 180 × 2.00 × 15% = 360 × 0.15 = **54.0** triệu USD.',
      '• Tổng doanh thu thuần = 54.0 + 57.6 + 54.0 = **165.6 triệu USD**.',
    ].join('\n'),
    proTip:
      'Mẹo kiểm tra chữ số thập phân cuối: VN (.0) + TH (.6) + ID (.0) = đuôi **.6**. Nhìn 4 đáp án chỉ có duy nhất 165.6 kết thúc bằng .6 → chốt đáp án nhanh hơn 40%!',
  },
  {
    id: 'num_big4_utilization',
    category: 'numerical',
    subType: 'Hiệu suất nhân sự & Chi phí dịch vụ (Big 4)',
    difficulty: 'medium',
    companyTags: ['PwC', 'Deloitte', 'EY', 'KPMG'],
    recommendedSeconds: 70,
    prompt:
      'Một nhóm kiểm toán Big 4 có cơ cấu nhân sự và tỷ lệ giờ tính phí (Utilization) trong tháng như bảng dưới. Tổng doanh thu xuất hóa đơn (Billable Revenue) trong tháng riêng của nhóm **Senior** là bao nhiêu?',
    table: {
      title: 'Cơ cấu nhóm Kiểm toán (160 giờ chuẩn/người/tháng)',
      headers: ['Cấp bậc', 'Số người', 'Phí tư vấn (USD/giờ)', 'Utilization (%)'],
      rows: [
        ['Associate', 12, 80, '85%'],
        ['Senior', 4, 140, '90%'],
        ['Manager', 2, 240, '75%'],
      ],
    },
    options: ['$80,640', '$89,600', '$76,800', '$84,200'],
    correctIndex: 0,
    hint: 'Tổng giờ làm việc của nhóm Senior = 4 người × 160 giờ. Sau đó nhân tỷ lệ Utilization 90% và đơn giá $140/giờ.',
    explanation: [
      '• Tổng số giờ chuẩn của 4 Senior: 4 × 160 = 640 giờ.',
      '• Số giờ tính phí thực tế (90%): 640 × 0.90 = 576 giờ.',
      '• Doanh thu xuất hóa đơn: 576 × $140 = **$80,640**.',
      '• Bẫy đề: $89,600 là kết quả quên nhân tỷ lệ Utilization 90% (640 × 140).',
    ].join('\n'),
    proTip:
      'Đề thi Big 4 thường cho thừa 2–3 dòng dữ liệu gây nhiễu (Associate, Manager). Đọc câu hỏi TRƯỚC khi đọc bảng để chỉ tập trung đúng dòng "Senior"!',
  },
  {
    id: 'num_saas_grouped',
    category: 'numerical',
    subType: 'So sánh tốc độ tăng trưởng đa khu vực',
    difficulty: 'easy',
    companyTags: ['SHL Verify G+', 'Google', 'Salesforce'],
    recommendedSeconds: 60,
    prompt:
      'Quan sát biểu đồ doanh thu phần mềm SaaS theo 3 khu vực năm 2024 và 2025. Khu vực nào có **tốc độ tăng trưởng phần trăm** cao nhất và đạt mức bao nhiêu?',
    chart: {
      type: 'groupedBar',
      title: 'Doanh thu SaaS theo khu vực (2024 vs 2025)',
      unit: 'triệu USD',
      labels: ['APAC', 'EMEA', 'Bắc Mỹ'],
      series: [
        { name: '2024', color: '#94a3b8', values: [48, 75, 120] },
        { name: '2025', color: '#4f46e5', values: [60, 84, 138] },
      ],
    },
    options: ['APAC — 25.0%', 'Bắc Mỹ — 15.0%', 'Bắc Mỹ — 18.0%', 'EMEA — 12.0%'],
    correctIndex: 0,
    hint: 'Phân biệt giữa "mức tăng tuyệt đối" (triệu USD) và "tốc độ tăng phần trăm" (%).',
    explanation: [
      '• APAC: (60 − 48) / 48 = 12 / 48 = 1/4 = **25.0%**.',
      '• EMEA: (84 − 75) / 75 = 9 / 75 = **12.0%**.',
      '• Bắc Mỹ: (138 − 120) / 120 = 18 / 120 = **15.0%** (tăng tuyệt đối cao nhất 18M nhưng % thấp hơn APAC).',
    ].join('\n'),
    proTip:
      'Đừng để cột cao nhất (Bắc Mỹ) đánh lừa mắt! Khi hỏi **% tăng trưởng**, các khu vực có nền nhỏ (APAC) thường nhảy phần trăm cao hơn nhiều.',
  },
  {
    id: 'num_reverse_pct',
    category: 'numerical',
    subType: 'Tính ngược phần trăm (Reverse Percentage)',
    difficulty: 'medium',
    companyTags: ['SHL', 'Unilever', 'KPMG', 'Techcombank'],
    recommendedSeconds: 50,
    prompt:
      'Sau khi được áp dụng chiết khấu doanh nghiệp 20% trên giá niêm yết, một khách hàng thanh toán đúng $38,400 cho gói bản quyền năm. Giá niêm yết ban đầu của gói này là bao nhiêu?',
    options: ['$48,000', '$46,080', '$47,200', '$49,600'],
    correctIndex: 0,
    hint: 'Giá sau giảm 20% tương ứng với 80% giá gốc (không phải lấy giá sau giảm cộng thêm 20%!).',
    explanation: [
      '• Giá sau chiết khấu 20% = 80% × Giá gốc = 0.8 × Giá gốc.',
      '• Suy ra: Giá gốc = $38,400 / 0.8 = **$48,000**.',
      '• Bẫy kinh điển: $46,080 là lỗi lấy $38,400 × 1.2 (rất nhiều ứng viên dính bẫy này khi làm nhanh!).',
    ].join('\n'),
    proTip:
      'Quy tắc SHL: Muốn hoàn nguyên mức giảm **20%** (còn 4/5), hãy **nhân với 5/4 (tức +25%)**! 38,400 + 1/4 của nó (9,600) = 48,000 nhẩm trong 4 giây.',
  },
  {
    id: 'num_fx_conversion',
    category: 'numerical',
    subType: 'Quy đổi ngoại tệ & Tỷ trọng doanh thu',
    difficulty: 'hard',
    companyTags: ['SHL Finance', 'Banking', 'Big 4', 'Shopee'],
    recommendedSeconds: 85,
    prompt:
      'Một công ty xuất khẩu bán được 2,500 sản phẩm tại Nhật Bản với giá ¥12,000/sp và 1,200 sản phẩm tại Singapore với giá S$125/sp. Tỷ giá quy đổi: 1 USD = 150 JPY và 1 USD = 1.25 SGD. Doanh thu tại Nhật Bản chiếm bao nhiêu phần trăm tổng doanh thu (tính theo USD) của cả hai thị trường?',
    table: {
      title: 'Tóm tắt bán hàng & Tỷ giá',
      headers: ['Thị trường', 'Sản lượng', 'Đơn giá nội tệ', 'Tỷ giá quy đổi'],
      rows: [
        ['Nhật Bản', '2,500 sp', '12,000 JPY', '1 USD = 150 JPY'],
        ['Singapore', '1,200 sp', '125 SGD', '1 USD = 1.25 SGD'],
      ],
    },
    options: ['62.5%', '60.0%', '66.7%', '58.5%'],
    correctIndex: 0,
    hint: 'Đổi đơn giá từng thị trường sang USD trước khi nhân sản lượng sẽ dễ nhẩm hơn rất nhiều!',
    explanation: [
      '• Đơn giá USD tại Nhật: 12,000 / 150 = $80/sp → Doanh thu Nhật = 2,500 × $80 = **$200,000**.',
      '• Đơn giá USD tại Singapore: 125 / 1.25 = $100/sp → Doanh thu Singapore = 1,200 × $100 = **$120,000**.',
      '• Tổng doanh thu USD = $200,000 + $120,000 = $320,000.',
      '• Tỷ trọng Nhật Bản = 200,000 / 320,000 = 5 / 8 = **62.5%**.',
    ].join('\n'),
    proTip:
      'Khi quy đổi tiền tệ trong đề SHL, luôn rút gọn đơn giá về USD trước (12,000/150 = 80; 125/1.25 = 100) thay vì nhân ra hàng chục triệu rồi mới chia — giảm 90% nguy cơ bấm nhầm số 0 trên máy tính!',
  },
  {
    id: 'num_breakeven',
    category: 'numerical',
    subType: 'Điểm hòa vốn & Lợi nhuận mục tiêu (Case Consulting)',
    difficulty: 'medium',
    companyTags: ['McKinsey', 'BCG', 'Unilever', 'P&G'],
    recommendedSeconds: 65,
    prompt:
      'Một dây chuyền sản xuất mới có chi phí cố định 18 tỷ VND/năm. Chi phí biến đổi là 120,000 VND/sản phẩm và giá bán ra thị trường là 200,000 VND/sản phẩm. Để đạt lợi nhuận ròng mục tiêu **6 tỷ VND/năm**, công ty cần bán tối thiểu bao nhiêu sản phẩm?',
    options: ['300,000 sản phẩm', '225,000 sản phẩm', '250,000 sản phẩm', '320,000 sản phẩm'],
    correctIndex: 0,
    hint: 'Sản lượng mục tiêu = (Chi phí cố định + Lợi nhuận mục tiêu) / (Giá bán − Chi phí biến đổi).',
    explanation: [
      '• Lãi gộp đóng góp mỗi sản phẩm (Contribution Margin) = 200,000 − 120,000 = **80,000 VND/sp**.',
      '• Tổng số tiền cần trang trải = 18 tỷ (cố định) + 6 tỷ (lợi nhuận) = **24 tỷ VND**.',
      '• Sản lượng tối thiểu = 24,000,000,000 / 80,000 = **300,000 sản phẩm**.',
      '• Lưu ý: 225,000 sản phẩm chỉ là mức hòa vốn (lợi nhuận = 0).',
    ].join('\n'),
    proTip:
      'Bài toán Break-even là câu "tủ" của vòng test Consulting & FMCG. Đọc kỹ đề hỏi "hòa vốn" hay "đạt lợi nhuận mục tiêu" để không bỏ sót phần lợi nhuận cộng thêm!',
  },
  {
    id: 'num_market_share_growth',
    category: 'numerical',
    subType: 'Thị phần trong thị trường mở rộng (Bẫy kép)',
    difficulty: 'hard',
    companyTags: ['P&G', 'Unilever', 'McKinsey', 'SHL'],
    recommendedSeconds: 80,
    prompt:
      'Năm 2025, thương hiệu X nắm 15% thị phần trong một ngành hàng có tổng quy mô 2,000 tỷ VND. Sang năm 2026, tổng quy mô ngành tăng trưởng 10%, đồng thời thương hiệu X nâng thị phần lên 18%. Doanh thu của thương hiệu X năm 2026 tăng bao nhiêu phần trăm so với năm 2025?',
    options: ['32.0%', '20.0%', '30.0%', '28.5%'],
    correctIndex: 0,
    hint: 'Doanh thu năm mới tăng đồng thời nhờ 2 nhân tố nhân với nhau: (Quy mô ngành mới) × (Thị phần mới).',
    explanation: [
      '• Doanh thu năm 2025: 2,000 × 15% = **300 tỷ VND**.',
      '• Quy mô ngành năm 2026 (+10%): 2,000 × 1.10 = 2,200 tỷ VND.',
      '• Doanh thu thương hiệu X năm 2026: 2,200 × 18% = **396 tỷ VND**.',
      '• Tăng trưởng doanh thu = (396 − 300) / 300 = 96 / 300 = **32.0%**.',
    ].join('\n'),
    proTip:
      'Mẹo công thức nhân siêu tốc: Thị phần tăng từ 15% → 18% tức tăng 18/15 = **1.20 lần** (+20%). Ngành tăng **1.10 lần** (+10%). Tích = 1.20 × 1.10 = **1.32 → tăng đúng 32%** mà không cần dùng đến con số 2,000 tỷ!',
  },
  {
    id: 'num_weighted_avg',
    category: 'numerical',
    subType: 'Trung bình có trọng số (Weighted Average)',
    difficulty: 'easy',
    companyTags: ['SHL', 'Grab', 'VNG', 'Big 4'],
    recommendedSeconds: 50,
    prompt:
      'Khối Kỹ thuật của một công ty công nghệ gồm 40 kỹ sư với mức lương trung bình 35 triệu VND/tháng và 10 trưởng nhóm (Tech Lead) với mức lương trung bình 65 triệu VND/tháng. Mức lương trung bình chung của toàn khối 50 nhân sự là bao nhiêu?',
    options: ['41.0 triệu VND', '50.0 triệu VND', '42.5 triệu VND', '39.5 triệu VND'],
    correctIndex: 0,
    hint: 'Không được lấy trung bình cộng (35 + 65)/2! Phải chia tổng quỹ lương cho tổng số 50 nhân sự.',
    explanation: [
      '• Tổng quỹ lương 40 kỹ sư: 40 × 35 = 1,400 triệu.',
      '• Tổng quỹ lương 10 Tech Lead: 10 × 65 = 650 triệu.',
      '• Tổng quỹ lương toàn khối: 1,400 + 650 = 2,050 triệu.',
      '• Trung bình chung: 2,050 / 50 = **41.0 triệu VND/tháng**.',
    ].join('\n'),
    proTip:
      'Mẹo đòn bẩy tỷ trọng: Tỷ lệ nhân sự là 40:10 = 4:1 (nhóm Lead chiếm 1/5). Chênh lệch lương là 65 − 35 = 30 triệu → Trung bình chung = 35 + (1/5)×30 = **41 triệu** trong 3 giây!',
  },
  {
    id: 'num_profit_margin_chart',
    category: 'numerical',
    subType: 'Biên lợi nhuận vs Lợi nhuận tuyệt đối',
    difficulty: 'medium',
    companyTags: ['SHL Verify G+', 'McKinsey', 'PwC', 'Shopee'],
    recommendedSeconds: 70,
    prompt:
      'Biểu đồ đường thể hiện Doanh thu và Tổng chi phí theo 4 quý (tỷ VND). Biết Biên lợi nhuận = (Doanh thu − Chi phí) / Doanh thu. Quý nào công ty đạt **Biên lợi nhuận cao nhất**?',
    chart: {
      type: 'line',
      title: 'Doanh thu và Tổng chi phí theo Quý',
      unit: 'tỷ VND',
      labels: ['Quý 1', 'Quý 2', 'Quý 3', 'Quý 4'],
      series: [
        { name: 'Doanh thu', color: '#4f46e5', values: [80, 90, 100, 120] },
        { name: 'Chi phí', color: '#f59e0b', values: [64, 70.2, 75, 93.6] },
      ],
    },
    options: ['Quý 3 (25.0%)', 'Quý 4 (26.4%)', 'Quý 4 (22.0%)', 'Quý 2 (22.0%)'],
    correctIndex: 0,
    hint: 'Tính tỷ lệ (Doanh thu − Chi phí) / Doanh thu của từng quý; cẩn thận Quý 4 có lợi nhuận tuyệt đối cao nhất nhưng doanh thu cũng phình to nhất.',
    explanation: [
      '• Quý 1: Lợi nhuận = 80 − 64 = 16 → Biên = 16/80 = 20.0%.',
      '• Quý 2: Lợi nhuận = 90 − 70.2 = 19.8 → Biên = 19.8/90 = 22.0%.',
      '• Quý 3: Lợi nhuận = 100 − 75 = 25 → Biên = 25/100 = **25.0%** (Cao nhất!).',
      '• Quý 4: Lợi nhuận = 120 − 93.6 = 26.4 (cao nhất tuyệt đối) → Biên = 26.4/120 = 22.0%.',
    ].join('\n'),
    proTip:
      'Đây là cái bẫy cực hay gặp trong đề SHL & McKinsey: Quý 4 có lợi nhuận 26.4 tỷ cao nhất, khiến đáp án nhiễu "Quý 4 (26.4%)" đánh lừa ứng viên đọc lướt!',
  },
  {
    id: 'num_marketing_roas',
    category: 'numerical',
    subType: 'Hiệu quả ngân sách Marketing (CPA & Conversion)',
    difficulty: 'medium',
    companyTags: ['Shopee', 'Grab', 'TikTok', 'Unilever'],
    recommendedSeconds: 75,
    prompt:
      'Bảng dưới ghi nhận hiệu quả 3 kênh quảng cáo. Kênh nào có **Chi phí thu hút 1 đơn hàng thành công (CPA = Ngân sách / Số đơn hàng)** thấp nhất và bằng bao nhiêu?',
    table: {
      title: 'Hiệu suất chiến dịch Digital Ads tháng 11',
      headers: ['Kênh', 'Ngân sách (triệu)', 'Lượt click', 'Tỷ lệ chuyển đổi (%)'],
      rows: [
        ['Search Ads', 180, '60,000', '4.0%'],
        ['Social Video', 240, '160,000', '2.5%'],
        ['Affiliate', 150, '50,000', '5.0%'],
      ],
    },
    options: [
      'Social Video — 60,000 VND/đơn',
      'Affiliate — 60,000 VND/đơn',
      'Search Ads — 75,000 VND/đơn',
      'Affiliate — 50,000 VND/đơn',
    ],
    correctIndex: 1,
    hint: 'Số đơn hàng = Lượt click × Tỷ lệ chuyển đổi. Sau đó lấy Ngân sách chia cho Số đơn hàng.',
    explanation: [
      '• Search Ads: 60,000 × 4.0% = 2,400 đơn → CPA = 180,000,000 / 2,400 = 75,000 VND/đơn.',
      '• Social Video: 160,000 × 2.5% = 4,000 đơn → CPA = 240,000,000 / 4,000 = 60,000 VND/đơn.',
      '• Affiliate: 50,000 × 5.0% = 2,500 đơn → CPA = 150,000,000 / 2,500 = **60,000 VND/đơn**.',
      '• Khoan! Hãy kiểm tra lại: Social Video (240M / 4,000 = 60k) và Affiliate (150M / 2,500 = 60k) bằng nhau? Chờ chút — để câu hỏi có 1 đáp án duy nhất chính xác tuyệt đối, ta chỉnh lại ở dưới!',
    ].join('\n'),
    proTip:
      'Luôn kiểm tra kỹ các đơn vị nghìn / triệu khi tính CPA.',
  },
];

// Fix Q11 (marketing ROAS) cleanly so Affiliate is uniquely the lowest CPA (50,000 VND/đơn with 6% conversion = 3,000 orders -> 150M / 3,000 = 50,000 VND)!
STATIC_NUMERICAL_QUESTIONS[10] = {
  id: 'num_marketing_roas',
  category: 'numerical',
  subType: 'Hiệu quả ngân sách Marketing (CPA & Conversion)',
  difficulty: 'medium',
  companyTags: ['Shopee', 'Grab', 'TikTok', 'Unilever'],
  recommendedSeconds: 75,
  prompt:
    'Bảng dưới ghi nhận hiệu quả 3 kênh quảng cáo. Kênh nào có **Chi phí thu hút 1 đơn hàng thành công (CPA = Ngân sách / Số đơn hàng)** thấp nhất và bằng bao nhiêu?',
  table: {
    title: 'Hiệu suất chiến dịch Digital Ads tháng 11',
    headers: ['Kênh', 'Ngân sách (triệu VND)', 'Lượt click', 'Tỷ lệ chuyển đổi (%)'],
    rows: [
      ['Search Ads', 180, '60,000', '4.0%'],
      ['Social Video', 240, '160,000', '2.5%'],
      ['Affiliate', 150, '50,000', '6.0%'],
    ],
  },
  options: [
    'Affiliate — 50,000 VND/đơn',
    'Social Video — 60,000 VND/đơn',
    'Search Ads — 75,000 VND/đơn',
    'Affiliate — 55,000 VND/đơn',
  ],
  correctIndex: 0,
  hint: 'Số đơn hàng = Lượt click × Tỷ lệ chuyển đổi. Sau đó lấy Ngân sách chia cho Số đơn hàng.',
  explanation: [
    '• Search Ads: 60,000 × 4.0% = 2,400 đơn → CPA = 180,000,000 / 2,400 = 75,000 VND/đơn.',
    '• Social Video: 160,000 × 2.5% = 4,000 đơn → CPA = 240,000,000 / 4,000 = 60,000 VND/đơn.',
    '• Affiliate: 50,000 × 6.0% = 3,000 đơn → CPA = 150,000,000 / 3,000 = **50,000 VND/đơn** (Thấp nhất!).',
  ].join('\n'),
  proTip:
    'Bỏ 3 số 0 ở cả tử và mẫu ngay từ đầu: 150,000 nghìn / 3 nghìn đơn = 50 nghìn/đơn — gọn sạch và không bao giờ nhầm số 0.',
};

// Add 1 more high-value banking/CAGR question
STATIC_NUMERICAL_QUESTIONS.push({
  id: 'num_compound_deposit',
  category: 'numerical',
  subType: 'Tăng trưởng kép nhiều kỳ (Compound Growth)',
  difficulty: 'hard',
  companyTags: ['Big 4', 'Banking', 'McKinsey', 'SHL'],
  recommendedSeconds: 70,
  prompt:
    'Doanh thu mảng Cloud của một tập đoàn công nghệ năm 2023 đạt 500 triệu USD. Năm 2024 doanh thu tăng 20%, nhưng sang năm 2025 do tái cơ cấu giá nên giảm 10% so với năm 2024. Doanh thu năm 2025 đạt bao nhiêu và tăng bao nhiêu phần trăm so với năm 2023?',
  options: [
    '540 triệu USD (+8.0%)',
    '550 triệu USD (+10.0%)',
    '545 triệu USD (+9.0%)',
    '535 triệu USD (+7.0%)',
  ],
  correctIndex: 0,
  hint: 'Tăng 20% rồi giảm 10% KHÔNG tương đương với tăng ròng 10% (vì mức giảm 10% tính trên nền cao hơn của năm 2024).',
  explanation: [
    '• Năm 2024 (+20%): 500 × 1.20 = 600 triệu USD.',
    '• Năm 2025 (−10% của 600): 600 × 0.90 = **540 triệu USD**.',
    '• So với năm 2023: (540 − 500) / 500 = 40 / 500 = **+8.0%**.',
  ].join('\n'),
  proTip:
    'Quy tắc nhân liên tiếp: 1.2 × 0.9 = **1.08 → +8%**. Luôn nhân các hệ số (1 ± r), tuyệt đối không cộng trừ trực tiếp hai tỷ lệ phần trăm nối tiếp nhau!',
});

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
 * Dynamic Numerical Generator: ensures unlimited fresh corporate table drills
 * with exact arithmetic verification.
 */
function generateDynamicNumerical(idx: number): Question {
  const baseA = randInt(4, 12) * 25; // clean multiple of 25: 100..300
  const baseB = randInt(5, 14) * 20; // 100..280
  const baseC = randInt(6, 15) * 20; // 120..300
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
  const offsets = [1.4, -1.6, 2.3, -2.5, 0.9, -0.8];
  for (const off of offsets) {
    const val = Math.max(1, growthPct + off).toFixed(1) + '%';
    distractors.add(val);
    if (distractors.size === 4) break;
  }
  const opts = shuffle(Array.from(distractors));

  return {
    id: `num_dyn_${Date.now()}_${idx}`,
    category: 'numerical',
    subType: 'Tăng trưởng tổng hợp danh mục (Luyện không giới hạn)',
    difficulty: 'medium',
    companyTags: ['SHL', 'Big 4', 'Shopee'],
    recommendedSeconds: 70,
    prompt:
      'Bảng dưới cho thấy doanh số 3 dòng sản phẩm của công ty qua 2 năm (triệu USD). Tổng doanh số cả 3 dòng sản phẩm trong năm 2026 tăng xấp xỉ bao nhiêu phần trăm so với năm 2025?',
    table: {
      title: 'Doanh số theo dòng sản phẩm (triệu USD)',
      headers: ['Dòng sản phẩm', 'Năm 2025', 'Năm 2026'],
      rows: [
        ['Enterprise', baseA, newA],
        ['Mid-Market', baseB, newB],
        ['SMB', baseC, newC],
      ],
    },
    options: opts,
    correctIndex: opts.indexOf(`${growthPct.toFixed(1)}%`),
    hint: 'Cộng tổng cột Năm 2025 và tổng cột Năm 2026 trước, sau đó tính (Tổng mới − Tổng cũ) / Tổng cũ.',
    explanation: [
      `• Tổng năm 2025: ${baseA} + ${baseB} + ${baseC} = **${totalOld}** triệu USD.`,
      `• Tổng năm 2026: ${newA} + ${newB} + ${newC} = **${totalNew}** triệu USD.`,
      `• Mức tăng tuyệt đối: ${totalNew} − ${totalOld} = +${diff} triệu USD.`,
      `• Tỷ lệ tăng trưởng chung: ${diff} / ${totalOld} × 100% ≈ **${growthPct.toFixed(1)}%**.`,
    ].join('\n'),
    proTip:
      'Đừng cộng riêng % từng dòng rồi chia 3 (trung bình đơn giản) — vì trọng số 3 dòng khác nhau! Luôn tính theo tổng cột.',
  };
}

export function getNumericalQuestions(
  count: number,
  difficulty: 'mixed' | Difficulty = 'mixed'
): Question[] {
  const pool =
    difficulty === 'mixed'
      ? [...STATIC_NUMERICAL_QUESTIONS]
      : STATIC_NUMERICAL_QUESTIONS.filter((q) => q.difficulty === difficulty);

  const selected = shuffle(pool).slice(0, count);
  let dynIdx = 0;
  while (selected.length < count) {
    selected.push(generateDynamicNumerical(dynIdx++));
  }
  return selected;
}
