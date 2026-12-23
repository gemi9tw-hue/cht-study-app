import React, { useState, useMemo, useEffect } from 'react';
import { RotateCw, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { MODULES, TOPICS } from '../data/topics';
import TopicDiagram from '../components/TopicDiagram';

export default function FlashcardsPage({
  topicMastery,
  onSetMastery,
  initialModule = 'all',
}) {
  const [moduleFilter, setModuleFilter] = useState(initialModule);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    setModuleFilter(initialModule);
    setIndex(0);
    setFlipped(false);
  }, [initialModule]);

  const cards = useMemo(() => {
    return moduleFilter === 'all'
      ? TOPICS
      : TOPICS.filter((t) => t.module === moduleFilter);
  }, [moduleFilter]);

  const safeIndex = Math.min(index, Math.max(cards.length - 1, 0));
  const current = cards[safeIndex];
  const modInfo = current ? MODULES.find((m) => m.id === current.module) : null;
  const mastery = current ? topicMastery[current.id] || 'red' : 'red';

  const handleModuleChange = (id) => {
    setModuleFilter(id);
    setIndex(0);
    setFlipped(false);
  };

  const goPrev = () => {
    setFlipped(false);
    setIndex((i) => (i > 0 ? i - 1 : cards.length - 1));
  };

  const goNext = () => {
    setFlipped(false);
    setIndex((i) => (i + 1) % cards.length);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">68 考點圖解閃卡組</h1>
          <p className="text-sm text-slate-600 mt-1">
            每張卡片均附概念圖解與核心脈絡，翻面即可對照架構圖、白話譬喻與命題陷阱。
          </p>
        </div>
        <div className="text-xs font-bold text-slate-600 bg-white px-3 py-1.5 rounded-xl border border-slate-200">
          第 {safeIndex + 1} / {cards.length} 張
        </div>
      </div>

      {/* 模組篩選 */}
      <div className="flex items-center gap-2 flex-wrap">
        <button
          onClick={() => handleModuleChange('all')}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
            moduleFilter === 'all'
              ? 'bg-[#0B2545] text-white'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
          }`}
        >
          全部 68 題
        </button>
        {MODULES.map((m) => (
          <button
            key={m.id}
            onClick={() => handleModuleChange(m.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
              moduleFilter === m.id
                ? 'bg-[#0B2545] text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
          >
            {m.isWeak ? '🔴 ' : ''}
            {m.shortName}
          </button>
        ))}
      </div>

      {/* 閃卡本體 */}
      {current && (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-5 sm:p-8 max-w-3xl mx-auto space-y-5">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-sky-100 text-sky-800 text-xs font-bold">
                {modInfo?.code} · {current.page}
              </span>
              {modInfo?.isWeak && (
                <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-xs font-bold">
                  弱項高頻
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              {[
                { id: 'red', label: '🔴 陌生', active: 'bg-rose-600 text-white' },
                { id: 'yellow', label: '🟡 模糊', active: 'bg-amber-500 text-white' },
                { id: 'green', label: '🟢 熟練', active: 'bg-emerald-600 text-white' },
              ].map((lvl) => (
                <button
                  key={lvl.id}
                  onClick={() => onSetMastery(current.id, lvl.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                    mastery === lvl.id
                      ? lvl.active
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {lvl.label}
                </button>
              ))}
            </div>
          </div>

          <div
            onClick={() => setFlipped((f) => !f)}
            className="min-h-[260px] rounded-2xl bg-slate-50 border border-slate-200 p-5 sm:p-6 flex flex-col justify-center cursor-pointer hover:border-sky-300 transition"
          >
            {!flipped ? (
              <div className="space-y-3 text-center">
                <div className="text-xs font-bold text-sky-600 uppercase tracking-wider">
                  點擊卡片翻面查看圖解、擬答與陷阱
                </div>
                <h2 className="text-xl font-extrabold text-slate-900">{current.title}</h2>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-xl mx-auto">
                  {current.question}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {/* 視覺圖解區 */}
                <TopicDiagram topic={current} modInfo={modInfo} />

                <div>
                  <div className="text-xs font-bold text-sky-700 mb-1">📖 核心擬答：</div>
                  <p className="text-sm text-slate-800 leading-relaxed">{current.summary}</p>
                </div>

                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                  <strong className="inline-flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> 白話譬喻：
                  </strong>
                  {current.analogy}
                </div>

                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-900">
                  <strong>⚠️ 命題陷阱：</strong>
                  {current.trap}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {current.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="px-2.5 py-0.5 rounded-full bg-[#0B2545] text-white text-[11px] font-semibold"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between pt-2">
            <button
              onClick={goPrev}
              className="inline-flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>上一張</span>
            </button>

            <button
              onClick={() => setFlipped((f) => !f)}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl text-xs font-bold bg-[#0B2545] text-white hover:bg-slate-800 cursor-pointer"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>{flipped ? '翻回題目' : '翻面看圖解'}</span>
            </button>

            <button
              onClick={goNext}
              className="inline-flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer"
            >
              <span>下一張</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
