import React from 'react';
import {
  LayoutDashboard,
  GitFork,
  BookOpenText,
  FileCheck2,
  Layers,
  Scale,
  CalendarClock,
} from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: '8 週備考總覽', shortLabel: '首頁', icon: LayoutDashboard },
  { id: 'mindmap', label: '全書心智總覽圖', shortLabel: '心智圖', icon: GitFork },
  { id: 'library', label: 'PDF 教材閱讀區', shortLabel: '教材', icon: BookOpenText },
  { id: 'practice', label: '考古題練習區', shortLabel: '測驗', icon: FileCheck2 },
  { id: 'flashcards', label: '68 考點圖解閃卡', shortLabel: '閃卡', icon: Layers },
  { id: 'cheatsheet', label: '十大對決與數字', shortLabel: '速查', icon: Scale },
];

export default function Layout({
  activeTab,
  onTabChange,
  daysLeft,
  mistakeCount,
  children,
}) {
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50 text-slate-900">
      {/* 桌機左側導覽欄 */}
      <aside className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0 bg-[#0B2545] text-white shadow-xl z-20">
        <div className="flex items-center gap-3 px-5 py-5 border-b border-white/10">
          <img src="./icon.svg" alt="CHT" className="w-10 h-10 rounded-xl shadow" />
          <div>
            <div className="font-bold text-base tracking-wide">種花備考實驗室</div>
            <div className="text-xs text-sky-200/80">中華電信 8 週實戰系統</div>
          </div>
        </div>

        <div className="mx-4 mt-4 p-3.5 rounded-xl bg-white/10 border border-white/10">
          <div className="flex items-center gap-2 text-xs text-sky-200">
            <CalendarClock className="w-3.5 h-3.5" />
            <span>距離筆試倒數</span>
          </div>
          <div className="mt-1 text-2xl font-extrabold text-amber-300">
            {daysLeft > 0 ? `${daysLeft} 天` : '決戰時刻'}
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1.5" aria-label="主導覽">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                  isActive
                    ? 'bg-sky-500 text-white shadow-md shadow-sky-500/20'
                    : 'text-slate-200 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                {item.id === 'practice' && mistakeCount > 0 && (
                  <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-rose-500 text-white">
                    {mistakeCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="px-4 py-4 border-t border-white/10 text-xs text-slate-300/80 space-y-1">
          <div>核心弱項：模組三、模組六</div>
          <div>資料儲存：瀏覽器本機自動同步</div>
        </div>
      </aside>

      {/* 手機版頂部列 */}
      <header className="md:hidden sticky top-0 z-20 bg-[#0B2545] text-white px-4 py-3 flex items-center justify-between shadow">
        <div className="flex items-center gap-2.5">
          <img src="./icon.svg" alt="CHT" className="w-8 h-8 rounded-lg" />
          <div>
            <div className="font-bold text-sm">種花備考實驗室</div>
            <div className="text-[11px] text-sky-200">中華電信 8 週互動學習網</div>
          </div>
        </div>
        <div className="px-2.5 py-1 rounded-full bg-white/10 text-xs font-bold text-amber-300">
          倒數 {daysLeft > 0 ? `${daysLeft} 天` : '0 天'}
        </div>
      </header>

      {/* 主內容區 */}
      <main className="flex-1 md:pl-64 pb-20 md:pb-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {children}
        </div>
      </main>

      {/* 手機版底部導覽列 */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 bg-white border-t border-slate-200 flex justify-around py-1.5 z-20 shadow-lg">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`relative flex flex-col items-center gap-0.5 px-2 py-1 text-[11px] font-medium ${
                isActive ? 'text-sky-600' : 'text-slate-500'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{item.shortLabel}</span>
              {item.id === 'practice' && mistakeCount > 0 && (
                <span className="absolute -top-0.5 right-0.5 w-4 h-4 flex items-center justify-center text-[10px] font-bold rounded-full bg-rose-500 text-white">
                  {mistakeCount}
                </span>
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
