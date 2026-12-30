import React, { useState } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  BookOpenText,
  Clock,
  GitBranch,
  Grid,
  Hash,
  Lock,
  ShieldCheck,
  SlidersHorizontal,
  Star,
} from 'lucide-react';
import type { CategoryId, Difficulty, MockExamConfig } from '../types';
import { MOCK_EXAMS } from '../data/mockExams';
import { MascotSticker } from './Mascot';

interface PracticeHubProps {
  onStartModule: (
    category: Exclude<CategoryId, 'games'>,
    mode: 'practice' | 'exam',
    count: number,
    difficulty: 'mixed' | Difficulty
  ) => void;
}

export const PracticeHub: React.FC<PracticeHubProps> = ({ onStartModule }) => {
  const [mode, setMode] = useState<'practice' | 'exam'>('practice');
  const [difficulty, setDifficulty] = useState<'mixed' | Difficulty>('mixed');
  const [count, setCount] = useState<number>(8);

  const modules: {
    id: Exclude<CategoryId, 'games'>;
    title: string;
    subtitle: string;
    tags: string[];
    icon: React.ComponentType<{ className?: string }>;
    bg: string;
    darkText: boolean;
    infinite: boolean;
  }[] = [
    {
      id: 'inductive',
      title: 'TƯ DUY HÌNH ẢNH & MA TRẬN',
      subtitle:
        'Ma trận 3×3 Latin, xoay góc, 2 kim đồng hồ, dịch chuyển lưới 3×3 và Odd One Out. Tự sinh vô hạn câu hỏi mới bằng SVG sắc nét.',
      tags: ['SHL Verify G+', 'Raven’s', 'Big 4'],
      icon: Grid,
      bg: '#E741F6',
      darkText: false,
      infinite: true,
    },
    {
      id: 'numerical',
      title: 'SỐ LIỆU & BIỂU ĐỒ DOANH NGHIỆP',
      subtitle:
        'Đọc bảng GMV, Take Rate, Utilization Big 4, tỷ giá ngoại tệ, điểm hòa vốn, biên lợi nhuận. Kèm máy tính SHL & mẹo ước lượng nhanh.',
      tags: ['SHL', 'Big 4', 'Shopee', 'McKinsey'],
      icon: BarChart3,
      bg: '#F5FB3D',
      darkText: true,
      infinite: true,
    },
    {
      id: 'deductive',
      title: 'LOGIC SUY LUẬN & RÀNG BUỘC',
      subtitle:
        'Xếp lịch phỏng vấn, ràng buộc sprint, tầng phòng ban, tam đoạn luận Venn, mệnh đề phản đảo và bài toán Nói thật / Nói dối.',
      tags: ['SHL Deductive', 'Google', 'Grab'],
      icon: GitBranch,
      bg: '#1E96FC',
      darkText: false,
      infinite: false,
    },
    {
      id: 'verbal',
      title: 'ĐỌC HIỂU PHẢN BIỆN (T / F / CS)',
      subtitle:
        'Luyện miễn nhiễm với bẫy kiến thức ngoài đời thực và từ tuyệt đối trong bài thi SHL Verbal & Big 4.',
      tags: ['SHL Verbal', 'PwC', 'Deloitte', 'EY'],
      icon: BookOpenText,
      bg: '#FF5400',
      darkText: false,
      infinite: false,
    },
    {
      id: 'series',
      title: 'DÃY SỐ & QUY LUẬT TỐC ĐỘ',
      subtitle:
        'Tự sinh vô hạn dãy bậc 2, xen kẽ 2 dãy, nhân ± hằng số, bình phương/lập phương lệch, Fibonacci và dãy chữ cái A–Z.',
      tags: ['Shopee', 'Ngân hàng', 'FPT', 'Accenture'],
      icon: Hash,
      bg: '#66F055',
      darkText: true,
      infinite: true,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <span className="inline-block px-3 py-0.5 rounded-full bg-[#AF4FFD] text-white text-xs font-extrabold border-2 border-[#13051E]">
            5 NHÓM KỸ NĂNG CỐT LÕI
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-black uppercase">
            LUYỆN <span className="neo-pill-highlight">CHUYÊN ĐỀ</span> SÂU
          </h1>
        </div>
        <MascotSticker bubble="∞ ĐỀ MỚI" bg="#F5FB3D" className="w-24 h-24 hidden sm:flex" />
      </div>

      {/* Settings Bar */}
      <div className="rounded-3xl bg-white dark:bg-[#1D0A2E] neo-card p-5 space-y-4">
        <div className="flex items-center gap-2 font-display text-xl font-black uppercase">
          <SlidersHorizontal className="w-5 h-5 text-[#AF4FFD]" />
          Cấu hình phiên luyện tập
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-extrabold text-[#55505C] dark:text-slate-400 uppercase">
              Chế độ làm bài
            </label>
            <div className="grid grid-cols-2 p-1 rounded-full bg-[#F4F0F7] dark:bg-[#2B1242] border-2 border-[#13051E]">
              <button
                onClick={() => setMode('practice')}
                className={`py-2 px-2 rounded-full text-xs font-extrabold transition-all ${
                  mode === 'practice' ? 'bg-[#13051E] text-white' : 'text-[#55505C] dark:text-slate-300'
                }`}
              >
                Luyện (Xem giải)
              </button>
              <button
                onClick={() => setMode('exam')}
                className={`py-2 px-2 rounded-full text-xs font-extrabold transition-all ${
                  mode === 'exam' ? 'bg-[#13051E] text-white' : 'text-[#55505C] dark:text-slate-300'
                }`}
              >
                Thi tính giờ
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-extrabold text-[#55505C] dark:text-slate-400 uppercase">
              Độ khó
            </label>
            <div className="grid grid-cols-4 gap-1.5">
              {(
                [
                  ['mixed', 'Trộn'],
                  ['easy', 'Cơ bản'],
                  ['medium', 'Chuẩn'],
                  ['hard', 'Khó'],
                ] as const
              ).map(([val, lbl]) => (
                <button
                  key={val}
                  onClick={() => setDifficulty(val)}
                  className={`py-2 rounded-xl text-xs font-extrabold border-2 border-[#13051E] transition-all ${
                    difficulty === val
                      ? 'bg-[#AF4FFD] text-white shadow-[2px_2px_0px_#13051E]'
                      : 'bg-[#F4F0F7] dark:bg-[#2B1242]'
                  }`}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-extrabold text-[#55505C] dark:text-slate-400 uppercase">
              Số lượng câu hỏi
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[5, 8, 12].map((n) => (
                <button
                  key={n}
                  onClick={() => setCount(n)}
                  className={`py-2 rounded-xl text-xs font-mono font-extrabold border-2 border-[#13051E] transition-all ${
                    count === n
                      ? 'bg-[#F5FB3D] text-[#13051E] shadow-[2px_2px_0px_#13051E]'
                      : 'bg-[#F4F0F7] dark:bg-[#2B1242]'
                  }`}
                >
                  {n} câu
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Product-Coded Neon Module Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {modules.map((m) => {
          const Icon = m.icon;
          return (
            <div
              key={m.id}
              style={{ backgroundColor: m.bg }}
              className={`rounded-3xl p-6 flex flex-col justify-between neo-card ${
                m.darkText ? 'text-[#13051E]' : 'text-white'
              }`}
            >
              <div className="space-y-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-white text-[#13051E] border-2 border-[#13051E] shadow-[2px_2px_0px_#13051E] flex items-center justify-center">
                    <Icon className="w-6 h-6" />
                  </div>
                  {m.infinite && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono font-extrabold px-3 py-1 rounded-full bg-[#13051E] text-[#F5FB3D]">
                      <Star className="w-3 h-3 fill-current" /> ∞ TỰ SINH ĐỀ
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-black uppercase leading-[1.18]">
                    {m.title}
                  </h3>
                  <p
                    className={`text-sm font-medium mt-2 leading-relaxed ${
                      m.darkText ? 'text-[#13051E]/85' : 'text-white/95'
                    }`}
                  >
                    {m.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {m.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-white text-[#13051E] border-2 border-[#13051E]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-5">
                <button
                  onClick={() => onStartModule(m.id, mode, count, difficulty)}
                  className="w-full py-3 rounded-full bg-[#13051E] text-white font-extrabold text-sm flex items-center justify-center gap-1.5 neo-btn"
                >
                  Bắt đầu ({count} câu • {mode === 'practice' ? 'Luyện tập' : 'Tính giờ'})
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

interface MockExamsHubProps {
  onStartMock: (mock: MockExamConfig) => void;
}

export const MockExamsHub: React.FC<MockExamsHubProps> = ({ onStartMock }) => {
  const accentStrips = ['#AF4FFD', '#E741F6', '#FF5400', '#66F055'];

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-[#13051E] text-white p-6 sm:p-8 neo-card flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="space-y-2">
          <span className="inline-block px-3 py-0.5 rounded-full bg-[#F5FB3D] text-[#13051E] text-xs font-extrabold">
            ÁP LỰC PHÒNG THI THẬT
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-black uppercase">
            ĐỀ THI THỬ <span className="neo-pill-highlight">MÔ PHỎNG</span> CÔNG TY
          </h1>
          <p className="text-sm text-slate-300 max-w-2xl font-medium">
            Thời gian chuẩn, cơ cấu phần thi và ngưỡng điểm phân vị sát nhất với cổng thi tuyển SHL Verify G+, Big 4 và Shopee/Grab.
          </p>
        </div>
        <MascotSticker bubble="TOP 15%" bg="#E741F6" className="w-24 h-24 shrink-0 hidden sm:flex" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {MOCK_EXAMS.map((exam, idx) => {
          const totalQ = exam.sections.reduce((acc, s) => acc + s.count, 0);
          const strip = accentStrips[idx % accentStrips.length];
          return (
            <div
              key={exam.id}
              className="rounded-3xl bg-white dark:bg-[#1D0A2E] neo-card overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div
                  style={{ backgroundColor: strip }}
                  className="px-6 py-3 border-b-2 border-[#13051E] flex items-center justify-between gap-2"
                >
                  <span
                    className={`text-xs font-extrabold uppercase tracking-wider ${
                      strip === '#66F055' ? 'text-[#13051E]' : 'text-white'
                    }`}
                  >
                    {exam.company}
                  </span>
                  <span className="text-[11px] font-mono font-extrabold px-2.5 py-0.5 rounded-full bg-[#13051E] text-[#F5FB3D]">
                    {exam.badge}
                  </span>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-black uppercase leading-[1.18]">
                      {exam.name}
                    </h3>
                    <p className="text-sm text-[#55505C] dark:text-slate-300 mt-2 leading-relaxed font-medium">
                      {exam.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 text-xs font-mono font-extrabold">
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F4F0F7] dark:bg-[#2B1242] border-2 border-[#13051E]">
                      <Clock className="w-3.5 h-3.5" /> {exam.durationMinutes} phút
                    </span>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F4F0F7] dark:bg-[#2B1242] border-2 border-[#13051E]">
                      {totalQ} câu hỏi
                    </span>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#66F055] text-[#13051E] border-2 border-[#13051E]">
                      <ShieldCheck className="w-3.5 h-3.5" /> Pass ≥ {exam.passPercentile}th
                    </span>
                    {exam.lockBackNavigation && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#F5FB3D] text-[#13051E] border-2 border-[#13051E]">
                        <Lock className="w-3.5 h-3.5" /> Khóa quay lại
                      </span>
                    )}
                  </div>

                  <ul className="space-y-1.5 text-xs text-[#55505C] dark:text-slate-400 border-t-2 border-[#13051E]/10 dark:border-white/10 pt-3 font-medium">
                    {exam.realWorldNotes.map((note, nIdx) => (
                      <li key={nIdx} className="flex items-start gap-1.5">
                        <span className="text-[#AF4FFD] font-black">★</span>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6">
                <button
                  onClick={() => onStartMock(exam)}
                  className="w-full py-3 rounded-full bg-[#13051E] dark:bg-[#AF4FFD] text-white font-extrabold text-sm flex items-center justify-center gap-1.5 neo-btn"
                >
                  Bắt đầu thi thử ngay <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
