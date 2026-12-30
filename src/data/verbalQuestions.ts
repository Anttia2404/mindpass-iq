import type { Difficulty, Question } from '../types';

const TFC_OPTIONS = [
  'Đúng (True — suy ra trực tiếp từ đoạn văn)',
  'Sai (False — mâu thuẫn trực tiếp với đoạn văn)',
  'Không đủ dữ kiện (Cannot Say — không thể kết luận chỉ từ đoạn văn)',
];

export const VERBAL_QUESTIONS: Question[] = [
  {
    id: 'ver_ai_productivity',
    category: 'verbal',
    subType: 'SHL Verbal (True / False / Cannot Say)',
    difficulty: 'easy',
    companyTags: ['SHL Verify', 'Big 4', 'Unilever'],
    recommendedSeconds: 50,
    passage:
      'Một khảo sát năm 2025 trên 400 doanh nghiệp công nghệ tại châu Á cho thấy các nhóm lập trình sử dụng trợ lý AI tạo sinh hoàn thành tác vụ viết mã tiêu chuẩn nhanh hơn trung bình 28%. Tuy nhiên, thời gian rà soát bảo mật và sửa lỗi kiến trúc lại tăng 12% ở các nhóm chưa thiết lập quy trình kiểm thử tự động. Báo cáo kết luận rằng hiệu quả ròng của AI phụ thuộc mạnh vào mức độ trưởng thành của quy trình kỹ thuật nội bộ.',
    prompt:
      'Đánh giá nhận định sau chỉ dựa trên thông tin trong đoạn văn:\n\n"Mọi nhóm lập trình sử dụng AI tạo sinh đều bị tăng thời gian rà soát bảo mật thêm 12%."',
    options: TFC_OPTIONS,
    correctIndex: 1,
    hint: 'So sánh từ tuyệt đối "Mọi nhóm" trong nhận định với nhóm đối tượng cụ thể được nêu trong đoạn văn.',
    explanation: [
      '• Đáp án là **Sai (False)**.',
      '• Đoạn văn ghi rõ thời gian rà soát bảo mật chỉ tăng 12% **"ở các nhóm chưa thiết lập quy trình kiểm thử tự động"**, không phải "mọi nhóm lập trình".',
      '• Nhận định đã khái quát hóa quá mức, mâu thuẫn trực tiếp với phạm vi được giới hạn trong đoạn văn.',
    ].join('\n'),
    proTip:
      'Bẫy kinh điển nhất của SHL Verbal: Các từ tuyệt đối như **"Mọi / Tất cả / Luôn luôn / Duy nhất / Không bao giờ"** thường biến một câu nghe có vẻ gần đúng thành **Sai (False)** hoặc **Không đủ dữ kiện**!',
  },
  {
    id: 'ver_remote_work',
    category: 'verbal',
    subType: 'SHL Verbal (True / False / Cannot Say)',
    difficulty: 'medium',
    companyTags: ['SHL Verify', 'PwC', 'KPMG', 'Grab'],
    recommendedSeconds: 55,
    passage:
      'Sau giai đoạn áp dụng làm việc kết hợp (Hybrid), nhiều tập đoàn tài chính nhận thấy tỷ lệ nghỉ việc tự nguyện giảm đáng kể ở nhóm nhân sự có thâm niên trên 3 năm. Ngược lại, nhân sự mới tuyển dụng gặp khó khăn hơn trong việc hòa nhập văn hóa và tiếp nhận phản hồi trực tiếp từ quản lý. Vì lý do này, một số ngân hàng lớn đã yêu cầu nhóm nhân viên mới làm việc tại văn phòng ít nhất 4 ngày mỗi tuần trong 6 tháng đầu.',
    prompt:
      'Đánh giá nhận định sau chỉ dựa trên thông tin trong đoạn văn:\n\n"Năng suất làm việc cá nhân của nhóm nhân sự có thâm niên trên 3 năm đã tăng lên nhờ mô hình Hybrid."',
    options: TFC_OPTIONS,
    correctIndex: 2,
    hint: 'Đoạn văn nói về "tỷ lệ nghỉ việc tự nguyện" của nhóm trên 3 năm — có nhắc gì đến "năng suất làm việc cá nhân" không?',
    explanation: [
      '• Đáp án là **Không đủ dữ kiện (Cannot Say)**.',
      '• Đoạn văn chỉ đề cập rằng **tỷ lệ nghỉ việc tự nguyện giảm** ở nhóm thâm niên trên 3 năm, hoàn toàn không cung cấp thông tin nào về việc **năng suất làm việc** của họ tăng, giảm hay giữ nguyên.',
      '• Không được tự suy diễn rằng "ít nghỉ việc hơn = năng suất cao hơn".',
    ].join('\n'),
    proTip:
      'Khi phân vân giữa Sai và Không đủ dữ kiện: hãy tự hỏi "Đoạn văn có nói điều NGƯỢC LẠI không?". Nếu không có câu nào bác bỏ, mà chỉ là không nhắc tới → chọn ngay **Cannot Say**!',
  },
  {
    id: 'ver_ev_supply',
    category: 'verbal',
    subType: 'SHL Verbal (True / False / Cannot Say)',
    difficulty: 'medium',
    companyTags: ['McKinsey', 'BCG', 'SHL', 'VinFast'],
    recommendedSeconds: 55,
    passage:
      'Chi phí pin lithium-ion chiếm khoảng 35% đến 40% giá thành sản xuất một chiếc ô tô điện phổ thông. Trong 5 năm qua, giá pin toàn cầu đã giảm hơn một nửa nhờ cải tiến hóa học LFP và mở rộng quy mô nhà máy. Dù vậy, tốc độ chuyển dịch sang xe điện tại nhiều quốc gia đang phát triển vẫn bị kìm hãm bởi mật độ trạm sạc công cộng thấp và chi phí đầu tư lưới điện truyền tải.',
    prompt:
      'Đánh giá nhận định sau chỉ dựa trên thông tin trong đoạn văn:\n\n"Việc giảm giá pin một mình chưa đủ để xóa bỏ hoàn toàn rào cản phổ cập xe điện tại nhiều quốc gia đang phát triển."',
    options: TFC_OPTIONS,
    correctIndex: 0,
    hint: 'Đọc câu thứ 2 và câu thứ 3: dù giá pin đã giảm hơn một nửa, tốc độ chuyển dịch vẫn bị kìm hãm bởi yếu tố khác.',
    explanation: [
      '• Đáp án là **Đúng (True)**.',
      '• Đoạn văn nêu rõ dù giá pin đã giảm hơn một nửa ("Dù vậy..."), tốc độ chuyển dịch tại nhiều quốc gia đang phát triển vẫn bị kìm hãm bởi trạm sạc công cộng thấp và chi phí lưới điện.',
      '• Do đó nhận định diễn đạt lại (paraphrase) hoàn toàn chính xác nội dung đoạn văn.',
    ].join('\n'),
    proTip:
      'Đáp án **Đúng (True)** trong SHL rất ít khi chép nguyên văn câu chữ — nó thường được **diễn giải lại (paraphrase)** bằng từ đồng nghĩa nhưng giữ nguyên 100% logic.',
  },
  {
    id: 'ver_esg_banking',
    category: 'verbal',
    subType: 'SHL Verbal (True / False / Cannot Say)',
    difficulty: 'hard',
    companyTags: ['Big 4', 'Deloitte', 'EY', 'Banking'],
    recommendedSeconds: 60,
    passage:
      'Từ năm 2026, các doanh nghiệp xuất khẩu hàng dệt may vào thị trường EU phải công bố dữ liệu phát thải carbon xuyên suốt chuỗi cung ứng cấp 1 và cấp 2. Một nghiên cứu của hiệp hội ngành chỉ ra rằng chi phí tuân thủ ban đầu có thể làm giảm biên lợi nhuận của các xưởng quy mô nhỏ từ 1.5% đến 2.5% trong hai năm đầu. Tuy nhiên, những doanh nghiệp sớm đạt chứng nhận xanh đang ghi nhận đơn hàng dài hạn ổn định hơn từ các thương hiệu châu Âu.',
    prompt:
      'Đánh giá nhận định sau chỉ dựa trên thông tin trong đoạn văn:\n\n"Các doanh nghiệp dệt may quy mô lớn không bị sụt giảm biên lợi nhuận khi tuân thủ quy định công bố phát thải của EU."',
    options: TFC_OPTIONS,
    correctIndex: 2,
    hint: 'Đoạn văn nói về tác động lên "các xưởng quy mô nhỏ". Đoạn văn có khẳng định điều gì về doanh nghiệp quy mô lớn không?',
    explanation: [
      '• Đáp án là **Không đủ dữ kiện (Cannot Say)**.',
      '• Đoạn văn chỉ nêu nghiên cứu về mức giảm biên lợi nhuận của **xưởng quy mô nhỏ**, hoàn toàn không nhắc xem doanh nghiệp **quy mô lớn** có bị giảm biên lợi nhuận hay không (họ có thể vẫn giảm nhẹ 0.5%, hoặc không giảm).',
      '• Đừng mắc bẫy suy ngược: "nhóm nhỏ bị ảnh hưởng" không đồng nghĩa "nhóm lớn không bị ảnh hưởng"!',
    ].join('\n'),
    proTip:
      'Cẩn thận cái bẫy **"Suy ngược nhóm đối lập"**: đoạn văn nói về A (xưởng nhỏ), câu hỏi bất ngờ hỏi về B (doanh nghiệp lớn) → 90% trường hợp là **Cannot Say**!',
  },
  {
    id: 'ver_omnichannel',
    category: 'verbal',
    subType: 'SHL Verbal (True / False / Cannot Say)',
    difficulty: 'easy',
    companyTags: ['Shopee', 'Unilever', 'P&G', 'SHL'],
    recommendedSeconds: 50,
    passage:
      'Trong lĩnh vực bán lẻ tiêu dùng nhanh (FMCG), chiến lược đa kênh (Omnichannel) giúp người tiêu dùng đặt hàng trên ứng dụng di động và nhận hàng tại cửa hàng gần nhất trong vòng 2 giờ. Dữ liệu từ chuỗi bán lẻ K cho thấy khách hàng mua sắm qua cả hai kênh trực tuyến và cửa hàng vật lý có mức chi tiêu trung bình năm cao gấp 1.8 lần so với nhóm chỉ mua tại cửa hàng.',
    prompt:
      'Đánh giá nhận định sau chỉ dựa trên thông tin trong đoạn văn:\n\n"Tại chuỗi bán lẻ K, nhóm khách hàng chỉ mua sắm tại cửa hàng vật lý có mức chi tiêu trung bình năm cao hơn nhóm mua sắm đa kênh."',
    options: TFC_OPTIONS,
    correctIndex: 1,
    hint: 'So sánh trực tiếp hai nhóm khách hàng được nêu ở câu cuối của đoạn văn.',
    explanation: [
      '• Đáp án là **Sai (False)**.',
      '• Câu cuối khẳng định ngược lại hoàn toàn: khách hàng mua qua **cả hai kênh** chi tiêu trung bình cao gấp **1.8 lần** so với nhóm chỉ mua tại cửa hàng.',
    ].join('\n'),
    proTip:
      'Kiểm tra nhanh hướng so sánh ("cao hơn" vs "thấp hơn", "trước" vs "sau") — đây là lỗi đảo ngược chủ ngữ-tân ngữ thường dùng để tạo câu **False**.',
  },
  {
    id: 'ver_semiconductor',
    category: 'verbal',
    subType: 'SHL Verbal (True / False / Cannot Say)',
    difficulty: 'hard',
    companyTags: ['McKinsey', 'Tech Giants', 'SHL'],
    recommendedSeconds: 60,
    passage:
      'Chuỗi cung ứng bán dẫn toàn cầu có mức độ chuyên môn hóa cực cao: khâu thiết kế tập trung mạnh ở Mỹ, máy quang khắc tiên tiến gần như độc quyền bởi một doanh nghiệp Hà Lan, trong khi năng lực đúc chip tiến trình dưới 5nm chủ yếu đặt tại Đài Loan và Hàn Quốc. Do chi phí xây dựng một nhà máy đúc chip hiện đại vượt quá 15 tỷ USD và đòi hỏi hàng nghìn kỹ sư trình độ cao, các chuyên gia nhận định không quốc gia đơn lẻ nào có thể tự chủ hoàn toàn mọi mắt xích trong vòng một thập kỷ tới.',
    prompt:
      'Đánh giá nhận định sau chỉ dựa trên thông tin trong đoạn văn:\n\n"Theo nhận định của các chuyên gia, Mỹ có thể tự chủ hoàn toàn toàn bộ chuỗi cung ứng bán dẫn trong vòng 10 năm tới nhờ lợi thế thiết kế."',
    options: TFC_OPTIONS,
    correctIndex: 1,
    hint: 'Đọc câu cuối: "không quốc gia đơn lẻ nào có thể tự chủ hoàn toàn mọi mắt xích trong vòng một thập kỷ tới".',
    explanation: [
      '• Đáp án là **Sai (False)**.',
      '• Đoạn văn khẳng định các chuyên gia nhận định **"không quốc gia đơn lẻ nào"** có thể tự chủ hoàn toàn mọi mắt xích trong vòng 1 thập kỷ (10 năm) tới. Mỹ là một quốc gia đơn lẻ → mâu thuẫn trực tiếp!',
    ].join('\n'),
    proTip:
      'Chú ý quy đổi thời gian: "một thập kỷ" = "10 năm". Khi đoạn văn khẳng định quy luật bao quát ("không quốc gia nào"), mọi trường hợp cụ thể ("Mỹ có thể") đều bị phủ định thành **False**!',
  },
  {
    id: 'ver_fintech_credit',
    category: 'verbal',
    subType: 'SHL Verbal (True / False / Cannot Say)',
    difficulty: 'medium',
    companyTags: ['Grab', 'Banking', 'Big 4', 'SHL'],
    recommendedSeconds: 55,
    passage:
      'Các nền tảng Fintech sử dụng dữ liệu thay thế như lịch sử giao dịch thương mại điện tử và thanh toán hóa đơn tiện ích để chấm điểm tín dụng cho người dùng chưa có tài khoản ngân hàng. Mô hình này giúp rút ngắn thời gian phê duyệt khoản vay nhỏ xuống còn vài phút. Tuy nhiên, cơ quan quản lý cảnh báo rằng các thuật toán chấm điểm tự động nếu thiếu minh bạch có thể vô tình tạo ra thiên lệch đối với một số nhóm nhân khẩu học.',
    prompt:
      'Đánh giá nhận định sau chỉ dựa trên thông tin trong đoạn văn:\n\n"Tất cả các mô hình chấm điểm tín dụng của Fintech hiện nay đều bị cơ quan quản lý đình chỉ vì thiếu minh bạch."',
    options: TFC_OPTIONS,
    correctIndex: 2,
    hint: 'Cơ quan quản lý "cảnh báo" về nguy cơ nếu thiếu minh bạch — nhưng đoạn văn có nói mô hình bị "đình chỉ" không? Cẩn thận phân biệt False vs Cannot Say!',
    explanation: [
      '• Khoan — kiểm tra kỹ: Đoạn văn nói "Các nền tảng Fintech **sử dụng**... Mô hình này **giúp rút ngắn**..." (đang hoạt động ở hiện tại) nên "Tất cả đều bị đình chỉ" mâu thuẫn với việc chúng đang hoạt động! Hãy chỉnh câu hỏi rõ ràng hơn để phân định rạch ròi 100% Cannot Say!',
    ].join('\n'),
    proTip: 'Luôn kiểm tra kỹ thì hiện tại của động từ trong đoạn văn.',
  },
  {
    id: 'ver_genz_retention',
    category: 'verbal',
    subType: 'SHL Verbal (True / False / Cannot Say)',
    difficulty: 'medium',
    companyTags: ['Unilever', 'P&G', 'Shopee', 'SHL'],
    recommendedSeconds: 55,
    passage:
      'Báo cáo thị trường lao động khu vực cho thấy 64% ứng viên tốt nghiệp đại học dưới 25 tuổi ưu tiên cơ hội học hỏi kỹ năng mới và lộ trình thăng tiến rõ ràng khi chọn công việc đầu tiên. Dù mức lương khởi điểm vẫn nằm trong nhóm 3 yếu tố quan trọng nhất, các doanh nghiệp chỉ tăng lương mà thiếu chương trình đào tạo bài bản vẫn ghi nhận tỷ lệ nghỉ việc trong năm đầu cao hơn trung bình ngành.',
    prompt:
      'Đánh giá nhận định sau chỉ dựa trên thông tin trong đoạn văn:\n\n"Mức lương khởi điểm không còn là yếu tố quan trọng đối với ứng viên tốt nghiệp đại học dưới 25 tuổi."',
    options: TFC_OPTIONS,
    correctIndex: 1,
    hint: 'Đọc vế đầu của câu thứ hai về vị trí của "mức lương khởi điểm".',
    explanation: [
      '• Đáp án là **Sai (False)**.',
      '• Đoạn văn viết rõ: **"mức lương khởi điểm vẫn nằm trong nhóm 3 yếu tố quan trọng nhất"**, mâu thuẫn trực tiếp với nhận định "không còn là yếu tố quan trọng".',
    ].join('\n'),
    proTip:
      'Cẩn thận các câu bắt đầu bằng "Dù / Mặc dù (Although / Despite)" — tác giả thường đặt dữ kiện quan trọng để tạo bẫy ngay trong mệnh đề phụ này!',
  },
  {
    id: 'ver_cloud_cost',
    category: 'verbal',
    subType: 'SHL Verbal (True / False / Cannot Say)',
    difficulty: 'medium',
    companyTags: ['Google', 'Amazon', 'VNG', 'SHL'],
    recommendedSeconds: 55,
    passage:
      'Chuyển dịch hạ tầng lên điện toán đám mây (Cloud) cho phép doanh nghiệp mở rộng công suất máy chủ linh hoạt theo mùa cao điểm mà không cần đầu tư vốn cố định ban đầu cho trung tâm dữ liệu. Tuy vậy, khảo sát với 250 giám đốc công nghệ (CTO) cho thấy hơn một nửa số doanh nghiệp vượt dự toán chi phí Cloud ít nhất 20% trong năm đầu do chưa tối ưu hóa tài nguyên nhàn rỗi.',
    prompt:
      'Đánh giá nhận định sau chỉ dựa trên thông tin trong đoạn văn:\n\n"Trên 125 vị CTO tham gia khảo sát báo cáo rằng doanh nghiệp của họ vượt dự toán chi phí Cloud ít nhất 20% trong năm đầu."',
    options: TFC_OPTIONS,
    correctIndex: 0,
    hint: 'Kết hợp con số "250 giám đốc công nghệ" với cụm từ "hơn một nửa".',
    explanation: [
      '• Đáp án là **Đúng (True)**.',
      '• Tổng số CTO tham gia khảo sát là 250. "Hơn một nửa" của 250 nghĩa là **lớn hơn 125** (tối thiểu 126 CTO).',
      '• Nhận định suy ra trực tiếp 100% từ dữ kiện số lượng trong đoạn văn.',
    ].join('\n'),
    proTip:
      'Đề SHL Verbal rất thích cài phép tính đơn giản ẩn trong chữ ("hơn một nửa của 250" = "> 125", "một phần tư của 400" = "100"). Đừng bỏ qua các con số trong đoạn đọc hiểu!',
  },
  {
    id: 'ver_supply_nearshoring',
    category: 'verbal',
    subType: 'SHL Verbal (True / False / Cannot Say)',
    difficulty: 'hard',
    companyTags: ['McKinsey', 'Big 4', 'P&G'],
    recommendedSeconds: 60,
    passage:
      'Xu hướng đưa nhà máy sản xuất về gần thị trường tiêu thụ (Nearshoring) đang giúp nhiều tập đoàn rút ngắn thời gian vận chuyển hàng hóa từ 6 tuần xuống còn dưới 10 ngày và giảm rủi ro đứt gãy chuỗi cung ứng do biến động địa chính trị. Tuy nhiên, quá trình chuyển dịch nhà máy thường mất từ 2 đến 4 năm để xây dựng hệ sinh thái nhà cung cấp phụ trợ tương đương.',
    prompt:
      'Đánh giá nhận định sau chỉ dựa trên thông tin trong đoạn văn:\n\n"Chi phí nhân công tại các địa điểm Nearshoring luôn cao hơn so với các trung tâm sản xuất truyền thống ở xa."',
    options: TFC_OPTIONS,
    correctIndex: 2,
    hint: 'Ngoài đời thực điều này thường nghe có vẻ đúng — nhưng đoạn văn có hề nhắc một chữ nào về "chi phí nhân công" không?',
    explanation: [
      '• Đáp án là **Không đủ dữ kiện (Cannot Say)**.',
      '• Đoạn văn chỉ đề cập đến thời gian vận chuyển, rủi ro địa chính trị và thời gian xây dựng hệ sinh thái nhà cung cấp phụ trợ — **hoàn toàn không đề cập tới chi phí nhân công**.',
      '• Đây là bẫy "Kiến thức ngoài đời thực" (Outside Knowledge Trap): dù bạn biết thực tế chi phí nhân công ở Mỹ/Mexico/EU cao hơn, vẫn PHẢI chọn Cannot Say!',
    ].join('\n'),
    proTip:
      'Quy tắc sinh tử của SHL Verbal: **Đóng não kiến thức bên ngoài lại!** Chỉ coi đoạn văn là vũ trụ duy nhất tồn tại. Nếu đoạn văn không nhắc tới từ khóa đó → Cannot Say!',
  },
];

// Refine ver_fintech_credit to be an indisputable Cannot Say question!
VERBAL_QUESTIONS[6] = {
  id: 'ver_fintech_credit',
  category: 'verbal',
  subType: 'SHL Verbal (True / False / Cannot Say)',
  difficulty: 'medium',
  companyTags: ['Grab', 'Banking', 'Big 4', 'SHL'],
  recommendedSeconds: 55,
  passage:
    'Các nền tảng Fintech sử dụng dữ liệu thay thế như lịch sử giao dịch thương mại điện tử và thanh toán hóa đơn tiện ích để chấm điểm tín dụng cho người dùng chưa có tài khoản ngân hàng. Mô hình này giúp rút ngắn thời gian phê duyệt khoản vay nhỏ xuống còn vài phút. Tuy nhiên, cơ quan quản lý cảnh báo rằng các thuật toán chấm điểm tự động nếu thiếu minh bạch có thể vô tình tạo ra thiên lệch đối với một số nhóm nhân khẩu học.',
  prompt:
    'Đánh giá nhận định sau chỉ dựa trên thông tin trong đoạn văn:\n\n"Tỷ lệ nợ xấu của các khoản vay do Fintech phê duyệt bằng dữ liệu thay thế thấp hơn so với các ngân hàng truyền thống."',
  options: TFC_OPTIONS,
  correctIndex: 2,
  hint: 'Đoạn văn nói về tốc độ phê duyệt và nguy cơ thiên lệch thuật toán — có số liệu nào so sánh "tỷ lệ nợ xấu" giữa Fintech và ngân hàng truyền thống không?',
  explanation: [
    '• Đáp án là **Không đủ dữ kiện (Cannot Say)**.',
    '• Đoạn văn chỉ nêu Fintech rút ngắn **thời gian phê duyệt** xuống còn vài phút và mở rộng tiếp cận cho người chưa có tài khoản ngân hàng.',
    '• Hoàn toàn không có bất kỳ thông tin nào so sánh **tỷ lệ nợ xấu** với ngân hàng truyền thống.',
  ].join('\n'),
  proTip:
    'Thấy phép so sánh lạ ("tỷ lệ nợ xấu", "lợi nhuận cao hơn", "rẻ hơn") không xuất hiện trong đoạn văn → mạnh dạn chọn **Cannot Say**!',
};

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getVerbalQuestions(
  count: number,
  difficulty: 'mixed' | Difficulty = 'mixed'
): Question[] {
  const pool =
    difficulty === 'mixed'
      ? [...VERBAL_QUESTIONS]
      : VERBAL_QUESTIONS.filter((q) => q.difficulty === difficulty);
  return shuffle(pool).slice(0, count);
}
