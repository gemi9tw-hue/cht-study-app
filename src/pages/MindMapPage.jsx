import React, { useState } from 'react';
import {
  Network,
  Cpu,
  Radio,
  ShieldCheck,
  BrainCircuit,
  Cloud,
  ArrowUp,
  ArrowRight,
  Layers,
} from 'lucide-react';
import { MODULES, TOPICS } from '../data/topics';

const ICONS = {
  m3: Network,
  m6: Cpu,
  m1: Radio,
  m4: ShieldCheck,
  m2: BrainCircuit,
  m5: Cloud,
};

const CROSS_LINKS = [
  {
    from: '模組三：OSI / TCP-IP',
    to: '模組一 SDN / 5G 切片 ＋ 模組四 SASE / 零信任',
    why: '懂封包分層（L2/L3/L4），才看得懂 SDN 控制面分離與零信任微切分。',
  },
  {
    from: '模組三：TCP vs UDP',
    to: '模組五 IoT 雙雄（MQTT vs CoAP）',
    why: 'MQTT 走 TCP 需 Broker 確保可靠；CoAP 走 UDP 免交握極省電。',
  },
  {
    from: '模組六：微服務 / Docker / API',
    to: '模組一 5GC SBA ＋ 模組五 Serverless / DevSecOps',
    why: '5G 核心網全面採用雲原生微服務與容器化部署。',
  },
  {
    from: '模組一 5G uRLLC ＋ 模組五 MEC',
    to: '模組二 SLM 邊緣 AI 推論',
    why: '資料不回傳雲端，直接在基地台邊緣機房完成毫秒級 AI 決策。',
  },
];

export default function MindMapPage({ topicMastery, onJumpToFlashcards }) {
  const [selectedModId, setSelectedModId] = useState('m3');

  const topModules = ['m1', 'm4', 'm2', 'm5'].map((id) =>
    MODULES.find((m) => m.id === id)
  );
  const baseModules = ['m3', 'm6'].map((id) =>
    MODULES.find((m) => m.id === id)
  );

  const selectedMod = MODULES.find((m) => m.id === selectedModId);
  const selectedTopics = TOPICS.filter((t) => t.module === selectedModId);

  const renderNodeCard = (mod) => {
    const Icon = ICONS[mod.id] || Network;
    const isSelected = selectedModId === mod.id;
    const modTopics = TOPICS.filter((t) => t.module === mod.id);
    const green = modTopics.filter((t) => topicMastery[t.id] === 'green').length;

    return (
      <button
        key={mod.id}
        onClick={() => setSelectedModId(mod.id)}
        className={`text-left rounded-2xl p-4 border-2 transition cursor-pointer ${
          isSelected
            ? 'border-[#0B2545] bg-white shadow-md ring-2 ring-sky-300'
            : mod.isWeak
              ? 'border-rose-200 bg-rose-50/60 hover:border-rose-400'
              : 'border-slate-200 bg-white hover:border-sky-300'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span
            className="w-8 h-8 rounded-xl flex items-center justify-center text-white shrink-0"
            style={{ backgroundColor: mod.color }}
          >
            <Icon className="w-4 h-4" />
          </span>
          <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
            {green}/{modTopics.length} 熟練
          </span>
        </div>
        <div className="mt-2.5 text-xs font-bold text-slate-500">
          {mod.code} · {mod.weekTarget} {mod.isWeak ? '🔴 弱項地基' : '🟢 應用衝分'}
        </div>
        <div className="font-extrabold text-sm text-slate-900 mt-0.5">{mod.name}</div>
      </button>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">全書 68 考點心智總覽圖</h1>
        <p className="text-sm text-slate-600 mt-1">
          採用「知識鷹架架構」：先打穩下方兩大弱項地基（模組三、模組六），就能向上串聯 5G、資安、AI 與雲端應用。點擊任一節點可展開該區考點脈絡！
        </p>
      </div>

      {/* 互動式階層架構總圖 */}
      <section className="rounded-3xl border border-slate-200 bg-slate-100/70 p-4 sm:p-6 space-y-5">
        {/* 上層：應用與衝分層 */}
        <div>
          <div className="text-xs font-extrabold text-emerald-700 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
            <span>🟢 上層｜中華電信高分應用層（5G 電信 × 資安 × AI × 雲端 IoT）</span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {topModules.map(renderNodeCard)}
          </div>
        </div>

        {/* 中間：向上支撐箭頭 */}
        <div className="flex items-center justify-center gap-4 py-1 text-sky-700">
          <div className="h-px flex-1 bg-sky-300/70" />
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100 text-xs font-bold border border-sky-200">
            <ArrowUp className="w-3.5 h-3.5" />
            <span>底層技術向上支撐（一通百通）</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </div>
          <div className="h-px flex-1 bg-sky-300/70" />
        </div>

        {/* 下層：弱項地基層 */}
        <div>
          <div className="text-xs font-extrabold text-rose-700 uppercase tracking-wider mb-2.5">
            🔴 下層｜核心基礎地基（W1–W2 優先攻克，看懂後面四模組的關鍵）
          </div>
          <div className="grid sm:grid-cols-2 gap-3 max-w-3xl mx-auto">
            {baseModules.map(renderNodeCard)}
          </div>
        </div>
      </section>

      {/* 跨章技術關聯對照卡 */}
      <section className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3">
        <h2 className="text-base font-extrabold text-slate-900">🔗 跨模組關鍵連線（為什麼要這樣連著讀？）</h2>
        <div className="grid md:grid-cols-2 gap-3">
          {CROSS_LINKS.map((link) => (
            <div
              key={link.from}
              className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5"
            >
              <div className="flex items-center gap-1.5 flex-wrap text-xs font-bold">
                <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-800">{link.from}</span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                <span className="px-2 py-0.5 rounded bg-sky-100 text-sky-800">{link.to}</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{link.why}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 選中模組的樹狀考點明細 */}
      {selectedMod && (
        <section className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <div>
              <div className="text-xs font-bold text-sky-700">
                {selectedMod.code} · {selectedMod.weekTarget}
              </div>
              <h2 className="text-lg font-extrabold text-slate-900">
                {selectedMod.name}（共 {selectedTopics.length} 個考點脈絡）
              </h2>
            </div>
            <button
              onClick={() => onJumpToFlashcards(selectedMod.id)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-[#0B2545] text-white hover:bg-slate-800 transition cursor-pointer self-start"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>帶圖複習此模組閃卡</span>
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {selectedTopics.map((topic, idx) => {
              const lvl = topicMastery[topic.id] || 'red';
              const badge =
                lvl === 'green' ? '🟢' : lvl === 'yellow' ? '🟡' : '🔴';
              return (
                <div
                  key={topic.id}
                  className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-500">
                      #{idx + 1} · {topic.page}
                    </span>
                    <span>{badge}</span>
                  </div>
                  <div className="font-bold text-sm text-slate-900">{topic.title}</div>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {topic.keywords.slice(0, 3).map((kw) => (
                      <span
                        key={kw}
                        className="px-2 py-0.5 rounded bg-white border border-slate-200 text-[11px] text-slate-700"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
