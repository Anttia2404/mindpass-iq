import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Clock,
  Flame,
  Star,
  TrendingUp,
} from 'lucide-react';
import type { CategoryId, UserProgress } from '../types';
import {
  computeCategoryStats,
  computeCompanyReadiness,
  getSmartRecommendation,
  type CategoryStat,
} from '../engines/scoring';
import { MascotWidgetBanner } from './Mascot';

interface DashboardProps {
  progress: UserProgress;
  onStartQuickWarmup: () => void;
  onStartSHLMock: () => void;
  onGoToCategory: (cat: CategoryId) => void;
  onNavigate: (tab: 'dashboard' | 'practice' | 'mocks' | 'games' | 'mistakes' | 'playbook') => void;
}

const RadarChart: React.FC<{ stats: CategoryStat[] }> = ({ stats }) => {
  const cx = 140;
  const cy = 132;
  const radius = 84;
  const n = stats.length;

  const pointAt = (i: number, pct: number) => {
    const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
    const r = (pct / 100) * radius;
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
  };

  const dataPoints = stats
    .map((s, i) => {
      const p = pointAt(i, Math.max(10, s.percentile));
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <svg viewBox="0 0 280 264" className="w-full max-w-[285px] mx-auto">
      {[25, 50, 75, 100].map((lvl) => {
        const pts = stats
          .map((_, i) => {
            const p = pointAt(i, lvl);
            return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
          })
          .join(' ');
        return (
          <polygon
            key={lvl}
            points={pts}
            fill="none"
            stroke="currentColor"
            className={
              lvl === 75
                ? 'text-[#AF4FFD]'
                : 'text-[#13051E]/15 dark:text-white/15'
            }
            strokeWidth={lvl === 75 ? '2' : '1.2'}
            strokeDasharray={lvl === 75 ? '4 4' : undefined}
          />
        );
      })}

      {stats.map((s, i) => {
        const end = pointAt(i, 100);
        const lbl = pointAt(i, 123);
        return (
          <g key={s.category}>
            <line
              x1={cx}
              y1={cy}
              x2={end.x}
              y2={end.y}
              stroke="currentColor"
              className="text-[#13051E]/15 dark:text-white/15"
            />
            <text
              x={lbl.x}
              y={lbl.y + 4}
              textAnchor="middle"
              className="fill-[#13051E] dark:fill-white text-[11px] font-extrabold"
            >
              {s.shortLabel}
            </text>
          </g>
        );
      })}

      <polygon
        points={dataPoints}
        fill="rgba(231, 65, 246, 0.25)"
        stroke="#13051E"
        className="dark:stroke-[#F5FB3D]"
        strokeWidth="2.5"
      />
      {stats.map((s, i) => {
        const p = pointAt(i, Math.max(10, s.percentile));
        return (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r="4.5"
            fill="#AF4FFD"
            stroke="#13051E"
            strokeWidth="2"
          />
        );
      })}
    </svg>
  );
};

export const Dashboard: React.FC<DashboardProps> = ({
  progress,
  onStartQuickWarmup,
  onStartSHLMock,
  onGoToCategory,
  onNavigate,
}) => {
  const [trackFilter, setTrackFilter] = useState<'corp' | 'tech'>('corp');
  const [quickMode, setQuickMode] = useState<'warmup' | 'shl'>('warmup');

  const stats = computeCategoryStats(progress);
  const companies = computeCompanyReadiness(stats);
  const recommendation = getSmartRecommendation(stats);

  const totalQuestionsDone = progress.sessions.reduce((acc, s) => acc + s.totalQuestions, 0);
  const overallAcc =
    totalQuestionsDone > 0
      ? Math.round(
          (progress.sessions.reduce((acc, s) => acc + s.correctCount, 0) / totalQuestionsDone) *
            100
        )
      : 0;
  const activeStats = stats.filter((s) => s.totalAttempted > 0);
  const overallPercentile =
    activeStats.length > 0
      ? Math.round(activeStats.reduce((a, b) => a + b.percentile, 0) / activeStats.length)
      : 0;
  const unmasteredMistakes = progress.mistakes.filter((m) => !m.mastered).length;

  // Exact Stormlikes 4 full-color product-coded service cards!
  const serviceCards =
    trackFilter === 'corp'
      ? [
          {
            id: 'inductive' as CategoryId,
            title: 'MA TRẬN HÌNH & LOGIC SVG',
            subtitle: 'Inductive Reasoning chuẩn SHL Verify G+ & Raven’s — tự sinh vô hạn đề mới kèm tách quy luật.',
            bg: '#E741F6', // Hot Pink / Magenta
            textDark: false,
            rating: 'SHL 99%',
            cta: 'Luyện ngay',
            action: () => onGoToCategory('inductive'),
          },
          {
            id: 'numerical' as CategoryId,
            title: 'SỐ LIỆU & BIỂU ĐỒ TÀI CHÍNH',
            subtitle: 'Đọc bảng GMV, Take Rate, Utilization Big 4, ngoại tệ & điểm hòa vốn. Tích hợp sẵn máy tính SHL.',
            bg: '#F5FB3D', // Acid Yellow-Lime
            textDark: true,
            rating: 'BIG 4',
            cta: 'Luyện ngay',
            action: () => onGoToCategory('numerical'),
          },
          {
            id: 'games' as CategoryId,
            title: 'GAME P&G: SWITCH • DIGIT • GRID',
            subtitle: 'Mô phỏng y hệt 3 game sàng lọc khốc liệt nhất của P&G, Unilever & Aon với độ khó thích ứng.',
            bg: '#FF5400', // Vibrant Orange
            textDark: false,
            rating: 'HOT P&G',
            cta: 'Vào đấu trường',
            action: () => onNavigate('games'),
          },
          {
            id: 'verbal' as CategoryId,
            title: 'ĐỌC HIỂU T/F/CANNOT SAY & LOGIC',
            subtitle: 'Tránh bẫy kiến thức ngoài đời thực, rèn tam đoạn luận & xếp lịch ràng buộc chuẩn phỏng vấn.',
            bg: '#1E96FC', // Electric Blue
            textDark: false,
            rating: 'VERBAL',
            cta: 'Luyện ngay',
            action: () => onGoToCategory('verbal'),
          },
        ]
      : [
          {
            id: 'games' as CategoryId,
            title: 'P&G SWITCH & DIGIT CHALLENGE',
            subtitle: 'Phản xạ đảo mã 4 ký hiệu 1→3 tầng và phương trình ràng buộc số 1–9 không lặp dưới áp lực tốc độ.',
            bg: '#FF5400',
            textDark: false,
            rating: 'AON / P&G',
            cta: 'Chơi ngay',
            action: () => onNavigate('games'),
          },
          {
            id: 'series' as CategoryId,
            title: 'DÃY SỐ & QUY LUẬT TỐC ĐỘ',
            subtitle: 'Tự sinh vô hạn dãy bậc 2, xen kẽ 2 dãy, chính phương, Fibonacci và chữ cái cho vòng Tech / Ngân hàng.',
            bg: '#F5FB3D',
            textDark: true,
            rating: 'SHOPEE',
            cta: 'Luyện ngay',
            action: () => onGoToCategory('series'),
          },
          {
            id: 'deductive' as CategoryId,
            title: 'LOGIC RÀNG BUỘC & XẾP LỊCH',
            subtitle: 'Suy luận thứ tự sprint, điều kiện cần/đủ, mệnh đề phản đảo và phản chứng chuẩn Big Tech.',
            bg: '#1E96FC',
            textDark: false,
            rating: 'GRAB / VNG',
            cta: 'Luyện ngay',
            action: () => onGoToCategory('deductive'),
          },
          {
            id: 'numerical' as CategoryId,
            title: 'PHÂN TÍCH DATA KINH DOANH',
            subtitle: 'CPA Marketing, biên lợi nhuận, tăng trưởng kép và ước lượng nhanh cho Business Analyst / MT.',
            bg: '#E741F6',
            textDark: false,
            rating: 'DATA MT',
            cta: 'Luyện ngay',
            action: () => onGoToCategory('numerical'),
          },
        ];

  const roadmapSteps = [
    {
      step: 'STEP 01',
      badgeBg: '#66F055',
      title: 'ĐO NĂNG LỰC ĐẦU VÀO',
      desc: 'Làm nhanh bài Khởi động 10 phút để vẽ biểu đồ 6 trục và biết bạn đang đứng ở phân vị nào.',
    },
    {
      step: 'STEP 02',
      badgeBg: '#F5FB3D',
      title: 'HỌC MẸO & BẪY PHÒNG THI',
      desc: 'Nắm khung S-R-C-P-F cho hình ảnh, 5 công thức tính nhẩm Numerical và luật Vũ trụ đóng cho Verbal.',
    },
    {
      step: 'STEP 03',
      badgeBg: '#1E96FC',
      title: 'CÀY CHUYÊN ĐỀ & GAME P&G',
      desc: 'Rèn tốc độ thực chiến trên kho đề tự sinh vô hạn và đấu trường Switch – Digit – Grid.',
    },
    {
      step: 'STEP 04',
      badgeBg: '#E741F6',
      title: 'THI THỬ KHÓA QUAY LẠI',
      desc: 'Chạy đề SHL Verify G+ / Big 4 thật có đồng hồ đếm ngược, ôn sạch Sổ Lỗi Sai trước ngày thi.',
    },
  ];

  return (
    <div className="space-y-8">
      {/* ==================== STORMLIKES SPLIT HERO + STACKED NEON SERVICE CARDS ==================== */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: Segmented Toggle + Condensed Hero + Dark Mascot Conversion Widget */}
        <div className="lg:col-span-6 space-y-5">
          {/* Segmented Platform Switcher (Exact Stormlikes Instagram / TikTok Pill Track!) */}
          <div className="inline-flex items-center p-1 rounded-full bg-white dark:bg-[#1D0A2E] neo-card-sm">
            <button
              onClick={() => setTrackFilter('corp')}
              className={`px-4 py-1.5 rounded-full text-xs font-extrabold transition-all ${
                trackFilter === 'corp'
                  ? 'bg-[#13051E] text-white dark:bg-[#AF4FFD]'
                  : 'text-[#55505C] dark:text-slate-300 hover:text-[#13051E]'
              }`}
            >
              SHL • Big 4 • Consulting
            </button>
            <button
              onClick={() => setTrackFilter('tech')}
              className={`px-4 py-1.5 rounded-full text-xs font-extrabold transition-all ${
                trackFilter === 'tech'
                  ? 'bg-[#13051E] text-white dark:bg-[#AF4FFD]'
                  : 'text-[#55505C] dark:text-slate-300 hover:text-[#13051E]'
              }`}
            >
              P&G • Shopee • Grab
            </button>
          </div>

          {/* Giant Condensed Uppercase Headline with Tilted #AF4FFD Inline Highlight */}
          <div className="space-y-3">
            <h1 className="font-display text-5xl sm:text-6xl font-black uppercase text-[#13051E] dark:text-white tracking-tight leading-[1.32]">
              LUYỆN TƯ DUY{' '}
              <span className="neo-pill-highlight">PASS 100%</span>{' '}
              VÒNG IQ PHỎNG VẤN
            </h1>
            <p className="text-sm sm:text-[15px] text-[#55505C] dark:text-slate-300 leading-relaxed max-w-lg font-medium">
              Mô phỏng sát cấu trúc đề thi sàng lọc của các tập đoàn hàng đầu: Ma trận hình SVG, Số liệu tài chính kèm máy tính SHL, Verbal T/F/Cannot Say và bộ 3 Game P&G.
            </p>
          </div>

          {/* Compact Neo-Brutalist KPI Strip */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-2xl bg-white dark:bg-[#1D0A2E] neo-card-sm px-3.5 py-2.5">
              <div className="text-[11px] font-bold text-[#55505C] dark:text-slate-400 flex items-center gap-1">
                <Award className="w-3.5 h-3.5 text-[#AF4FFD]" /> Phân vị
              </div>
              <div className="font-display text-2xl font-black mt-0.5">
                {overallPercentile > 0 ? `${overallPercentile}TH` : '--'}
              </div>
            </div>
            <div className="rounded-2xl bg-white dark:bg-[#1D0A2E] neo-card-sm px-3.5 py-2.5">
              <div className="text-[11px] font-bold text-[#55505C] dark:text-slate-400 flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-[#FF5400]" /> Chuỗi ngày
              </div>
              <div className="font-display text-2xl font-black mt-0.5">
                {progress.streakDays} NGÀY
              </div>
            </div>
            <div className="rounded-2xl bg-white dark:bg-[#1D0A2E] neo-card-sm px-3.5 py-2.5">
              <div className="text-[11px] font-bold text-[#55505C] dark:text-slate-400 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" /> Chính xác
              </div>
              <div className="font-display text-2xl font-black mt-0.5">
                {totalQuestionsDone > 0 ? `${overallAcc}%` : '--'}
              </div>
            </div>
          </div>

          {/* EXACT STORMLIKES DARK-BACKDROP CONVERSION WIDGET (like "WANT 10 FREE 100% REAL LIKES?") */}
          <div className="rounded-[28px] bg-[#13051E] p-4 sm:p-5 border-2 border-[#13051E] shadow-[5px_5px_0px_#AF4FFD]">
            <div className="rounded-2xl bg-white text-[#13051E] p-4 sm:p-5 space-y-4 border-2 border-[#13051E]">
              <div className="text-center space-y-1">
                <h2 className="font-display text-2xl sm:text-3xl font-black uppercase leading-[1.3]">
                  TEST NHANH{' '}
                  <span className="inline-block bg-[#AF4FFD] text-white px-2 py-0.5 rounded-lg border-2 border-[#13051E] -rotate-1 leading-[1.08] my-0.5">
                    10 PHÚT
                  </span>{' '}
                  ĐO TRÌNH NGAY?
                </h2>
              </div>

              {/* Mini Segmented Switcher */}
              <div className="grid grid-cols-2 p-1 rounded-xl bg-[#F4F0F7] border-2 border-[#13051E]">
                <button
                  onClick={() => setQuickMode('warmup')}
                  className={`py-2 rounded-lg text-xs font-extrabold transition-all ${
                    quickMode === 'warmup'
                      ? 'bg-[#13051E] text-white'
                      : 'text-[#55505C] hover:text-[#13051E]'
                  }`}
                >
                  ⚡ Khởi động 10 câu
                </button>
                <button
                  onClick={() => setQuickMode('shl')}
                  className={`py-2 rounded-lg text-xs font-extrabold transition-all ${
                    quickMode === 'shl'
                      ? 'bg-[#13051E] text-white'
                      : 'text-[#55505C] hover:text-[#13051E]'
                  }`}
                >
                  🔒 SHL Verify G+
                </button>
              </div>

              {/* Action Strip (mimics Username* + Go! pill bar) */}
              <div className="flex items-center justify-between gap-2 rounded-xl bg-[#F4F0F7] border-2 border-[#13051E] pl-3.5 pr-1.5 py-1.5">
                <span className="text-xs font-bold text-[#55505C] truncate">
                  {quickMode === 'warmup'
                    ? 'Trộn đủ 5 kỹ năng • Chấm phân vị ngay'
                    : '16 câu chuẩn SHL • Khóa quay lại câu trước'}
                </span>
                <button
                  onClick={quickMode === 'warmup' ? onStartQuickWarmup : onStartSHLMock}
                  className="shrink-0 px-4 py-2 rounded-lg bg-[#13051E] hover:bg-[#AF4FFD] text-white text-xs font-extrabold transition-colors"
                >
                  Go!
                </button>
              </div>

              {/* Iconic Magenta Peeking Cloud Sunglasses Mascot Footer */}
              <MascotWidgetBanner />
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: 4 Stacked Full-Color Candy/Neon Service Cards (Exact Stormlikes Hub!) */}
        <div className="lg:col-span-6 space-y-4">
          {serviceCards.map((card) => (
            <div
              key={card.title}
              style={{ backgroundColor: card.bg }}
              className={`rounded-3xl p-5 sm:p-6 neo-card transition-transform hover:-translate-y-0.5 ${
                card.textDark ? 'text-[#13051E]' : 'text-white'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-2xl sm:text-3xl font-black uppercase tracking-tight leading-[1.18]">
                  {card.title}
                </h3>
                {/* Dark Pill Rating Badge (★★★★★ style) */}
                <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#13051E] text-[#F5FB3D] font-mono text-[11px] font-bold border border-[#13051E]">
                  <Star className="w-3 h-3 fill-current" />
                  {card.rating}
                </span>
              </div>

              <p
                className={`text-sm font-medium mt-2.5 leading-relaxed ${
                  card.textDark ? 'text-[#13051E]/85' : 'text-white/95'
                }`}
              >
                {card.subtitle}
              </p>

              <div className="flex items-center justify-between gap-3 mt-5">
                <button
                  onClick={card.action}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#13051E] text-white text-xs font-extrabold neo-btn"
                >
                  {card.cta} <ArrowUpRight className="w-4 h-4" />
                </button>

                {/* Overlapping Reviewer / Tag Avatars Cluster (Stormlikes detail) */}
                <div className="flex items-center -space-x-2">
                  {['IQ', '99', '✓'].map((txt, i) => (
                    <span
                      key={i}
                      className="w-7 h-7 rounded-full bg-white text-[#13051E] border-2 border-[#13051E] font-mono text-[10px] font-extrabold flex items-center justify-center"
                    >
                      {txt}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==================== SMART RECOMMENDATION BANNER ==================== */}
      <div className="rounded-2xl bg-[#F5FB3D] text-[#13051E] neo-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#13051E] text-[#F5FB3D] flex items-center justify-center shrink-0">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <div className="font-display text-sm font-black uppercase tracking-wider">
              Đề xuất thông minh từ hệ thống
            </div>
            <p className="text-sm font-semibold mt-0.5">{recommendation.reason}</p>
          </div>
        </div>
        <button
          onClick={() => onGoToCategory(recommendation.category)}
          className="px-5 py-2.5 rounded-full bg-[#13051E] text-white text-xs font-extrabold neo-btn shrink-0 flex items-center gap-1.5 self-start sm:self-center"
        >
          Luyện ngay <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* ==================== ANALYTICS: RADAR CHART & COMPANY READINESS ==================== */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#1D0A2E] neo-card p-5 sm:p-6 space-y-4">
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#AF4FFD] text-white text-[11px] font-extrabold border-2 border-[#13051E]">
              6 TRỤC NĂNG LỰC
            </span>
            <h2 className="font-display text-3xl font-black uppercase mt-2">
              HỒ SƠ TƯ DUY CỦA BẠN
            </h2>
            <p className="text-xs text-[#55505C] dark:text-slate-400">
              Đường tím nét đứt = mốc phân vị 75% (ngưỡng cạnh tranh phỏng vấn)
            </p>
          </div>
          <RadarChart stats={stats} />
          <div className="grid grid-cols-2 gap-2">
            {stats.map((s) => (
              <button
                key={s.category}
                onClick={() => onGoToCategory(s.category)}
                className="text-left p-2.5 rounded-xl bg-[#F4F0F7] dark:bg-[#2B1242] border-2 border-[#13051E]/20 dark:border-white/15 hover:border-[#13051E] transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold">{s.shortLabel}</span>
                  <span className="text-xs font-mono font-extrabold text-[#AF4FFD]">
                    {s.totalAttempted > 0 ? `${s.percentile}%` : '--'}
                  </span>
                </div>
                <div className="text-[11px] text-[#55505C] dark:text-slate-400 mt-0.5">
                  {s.totalAttempted > 0
                    ? `${s.accuracy}% đúng • ${s.avgSeconds}s`
                    : 'Chưa đo'}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#1D0A2E] neo-card p-5 sm:p-6 flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#66F055] text-[#13051E] text-[11px] font-extrabold border-2 border-[#13051E]">
                  BENCHMARK THỰC TẾ
                </span>
                <h2 className="font-display text-3xl font-black uppercase mt-2">
                  ĐỘ SẴN SÀNG THEO DOANH NGHIỆP
                </h2>
              </div>
              <button
                onClick={() => onNavigate('mocks')}
                className="text-xs font-extrabold text-[#AF4FFD] hover:underline"
              >
                Mở kho đề thi thử ↗
              </button>
            </div>

            <div className="space-y-3.5">
              {companies.map((c, idx) => {
                const barColors = ['#E741F6', '#F5FB3D', '#FF5400', '#1E96FC'];
                const barColor = c.status === 'ready' ? '#66F055' : barColors[idx % barColors.length];
                const statusLabel =
                  c.status === 'ready'
                    ? 'SẴN SÀNG PASS'
                    : c.status === 'close'
                      ? 'GẦN ĐẠT MỐC'
                      : 'CẦN RÈN THÊM';

                return (
                  <div
                    key={c.name}
                    className="rounded-2xl bg-[#F4F0F7] dark:bg-[#2B1242] border-2 border-[#13051E] dark:border-white/20 p-3.5 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <div className="text-sm font-extrabold">{c.name}</div>
                        <div className="text-[11px] text-[#55505C] dark:text-slate-400 font-medium">
                          {c.role}
                        </div>
                      </div>
                      <span
                        className={`text-[10px] font-mono font-extrabold px-2.5 py-1 rounded-full border-2 border-[#13051E] ${
                          c.status === 'ready'
                            ? 'bg-[#66F055] text-[#13051E]'
                            : c.status === 'close'
                              ? 'bg-[#F5FB3D] text-[#13051E]'
                              : 'bg-white dark:bg-[#13051E] text-[#13051E] dark:text-white'
                        }`}
                      >
                        {statusLabel}
                      </span>
                    </div>

                    <div className="relative h-3.5 rounded-full bg-white dark:bg-[#13051E] border-2 border-[#13051E] overflow-hidden">
                      <div
                        className="h-full transition-all duration-500"
                        style={{
                          width: `${Math.min(100, c.currentPercentile)}%`,
                          backgroundColor: barColor,
                        }}
                      />
                      <div
                        className="absolute top-0 bottom-0 w-1 bg-[#13051E] dark:bg-white"
                        style={{ left: `${c.requiredPercentile}%` }}
                      />
                    </div>

                    <div className="flex justify-between text-[11px] font-mono font-bold text-[#55505C] dark:text-slate-300">
                      <span>Hiện tại: {c.currentPercentile}%</span>
                      <span>Ngưỡng pass: ≥ {c.requiredPercentile}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl bg-[#13051E] text-white p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs sm:text-sm font-medium">
              <strong className="text-[#F5FB3D]">Sổ Lỗi Sai Thông minh:</strong> Bạn đang có{' '}
              <span className="font-mono font-extrabold text-[#E741F6]">{unmasteredMistakes}</span>{' '}
              câu cần ôn lại.
            </div>
            <button
              onClick={() => onNavigate('mistakes')}
              className="px-4 py-1.5 rounded-full bg-[#F5FB3D] text-[#13051E] text-xs font-extrabold hover:bg-white transition-colors"
            >
              Ôn ngay ↗
            </button>
          </div>
        </div>
      </section>

      {/* ==================== STORMLIKES 4-STEP COLOR-CODED PASS ROADMAP ==================== */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-3xl sm:text-4xl font-black uppercase">
            LỘ TRÌNH <span className="neo-pill-highlight">4 BƯỚC</span> VƯỢT VÒNG SÀNG LỌC
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {roadmapSteps.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl bg-white dark:bg-[#1D0A2E] neo-card p-5 space-y-3"
            >
              <span
                style={{ backgroundColor: item.badgeBg }}
                className="inline-block px-3 py-0.5 rounded-full border-2 border-[#13051E] font-mono text-xs font-extrabold text-[#13051E]"
              >
                {item.step}
              </span>
              <h3 className="font-display text-2xl font-black uppercase leading-[1.2]">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#55505C] dark:text-slate-300 leading-relaxed font-medium">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ==================== RECENT SESSIONS ==================== */}
      <section className="rounded-3xl bg-white dark:bg-[#1D0A2E] neo-card p-5 sm:p-6 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl sm:text-3xl font-black uppercase">
            LỊCH SỬ LUYỆN TẬP GẦN ĐÂY
          </h2>
          <span className="px-2.5 py-0.5 rounded-full bg-[#F4F0F7] dark:bg-[#2B1242] border border-[#13051E]/20 text-xs font-mono font-bold">
            {progress.sessions.length} phiên
          </span>
        </div>

        {progress.sessions.length === 0 ? (
          <div className="text-center py-7 text-sm text-[#55505C] dark:text-slate-400 font-medium">
            Chưa có phiên luyện tập nào. Hãy bấm <strong>Go!</strong> ở thẻ Test Nhanh phía trên để bắt đầu!
          </div>
        ) : (
          <div className="divide-y-2 divide-[#13051E]/10 dark:divide-white/10">
            {progress.sessions.slice(0, 6).map((s) => (
              <div
                key={s.id}
                className="py-3 flex flex-wrap items-center justify-between gap-3 text-sm"
              >
                <div>
                  <div className="font-extrabold">{s.title}</div>
                  <div className="text-xs text-[#55505C] dark:text-slate-400 flex items-center gap-2 mt-0.5">
                    <span>{new Date(s.timestamp).toLocaleString('vi-VN')}</span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" /> TB {s.avgSecondsPerQuestion}s/câu
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 font-mono text-xs">
                  <span className="font-extrabold">
                    {s.correctCount}/{s.totalQuestions} ({s.accuracy}%)
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-[#AF4FFD] text-white border-2 border-[#13051E] font-extrabold">
                    {s.estimatedPercentile}th pct
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
