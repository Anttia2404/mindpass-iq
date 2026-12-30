import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { PLAYBOOK_SECTIONS } from '../data/playbook';
import { MascotSticker } from './Mascot';

const BADGE_COLORS = ['#66F055', '#E741F6', '#F5FB3D', '#1E96FC', '#FF5400'];

export const PlaybookView: React.FC = () => {
  const [openId, setOpenId] = useState<string>(PLAYBOOK_SECTIONS[0].id);

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-[#1E96FC] text-white neo-card p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <span className="inline-block px-3 py-0.5 rounded-full bg-[#13051E] text-[#F5FB3D] text-xs font-extrabold">
            CHEAT SHEET PHÒNG THI
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-black uppercase">
            CẨM NANG <span className="neo-pill-highlight">CHIẾN THUẬT</span> PASS IQ
          </h1>
          <p className="text-white/95 text-sm max-w-2xl font-medium">
            Tổng hợp quy tắc loại trừ nhanh, 5 công thức tính nhẩm Numerical và các cái bẫy kinh điển của SHL, P&G Aon, Big 4 và Shopee/Grab.
          </p>
        </div>
        <MascotSticker bubble="PRO TIP" bg="#F5FB3D" className="w-24 h-24 shrink-0 hidden sm:flex" />
      </div>

      <div className="space-y-4">
        {PLAYBOOK_SECTIONS.map((sec, sIdx) => {
          const isOpen = openId === sec.id;
          const badgeBg = BADGE_COLORS[sIdx % BADGE_COLORS.length];
          const lightBadgeText = badgeBg === '#E741F6' || badgeBg === '#1E96FC' || badgeBg === '#FF5400';

          return (
            <div
              key={sec.id}
              className="rounded-3xl bg-white dark:bg-[#1D0A2E] neo-card overflow-hidden"
            >
              <button
                onClick={() => setOpenId(isOpen ? '' : sec.id)}
                className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#F4F0F7]/70 dark:hover:bg-[#2B1242]/50 transition-colors"
              >
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      style={{ backgroundColor: badgeBg }}
                      className={`text-[11px] font-extrabold px-3 py-0.5 rounded-full border-2 border-[#13051E] ${
                        lightBadgeText ? 'text-white' : 'text-[#13051E]'
                      }`}
                    >
                      {sec.badge}
                    </span>
                    <span className="text-xs font-mono font-extrabold text-[#AF4FFD]">
                      {sec.keyFramework}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-black uppercase leading-[1.18]">
                    {sec.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#55505C] dark:text-slate-400 font-medium">
                    {sec.subtitle}
                  </p>
                </div>
                <div className="w-9 h-9 rounded-full bg-[#13051E] text-white flex items-center justify-center shrink-0">
                  {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </div>
              </button>

              {isOpen && (
                <div className="px-6 pb-6 pt-3 border-t-2 border-[#13051E]/10 dark:border-white/10 space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {sec.rules.map((r, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl bg-[#F4F0F7] dark:bg-[#2B1242] p-4 border-2 border-[#13051E] space-y-1.5"
                      >
                        <div className="flex items-center gap-1.5 font-extrabold text-sm">
                          <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" />
                          {r.name}
                        </div>
                        <p className="text-xs sm:text-sm text-[#55505C] dark:text-slate-200 leading-relaxed font-medium">
                          {r.detail}
                        </p>
                        {r.example && (
                          <div className="mt-2 px-3 py-2 rounded-xl bg-[#F5FB3D] text-[#13051E] border-2 border-[#13051E] text-xs font-mono font-bold flex items-start gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                            <span>{r.example}</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="rounded-2xl bg-[#13051E] text-white p-4 space-y-2 border-2 border-[#13051E]">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-[#FF5400] flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4" /> Những cái bẫy dễ mất điểm nhất
                    </div>
                    <ul className="space-y-1 text-xs sm:text-sm text-slate-200 font-medium">
                      {sec.commonTraps.map((t, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-[#F5FB3D]">•</span>
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
