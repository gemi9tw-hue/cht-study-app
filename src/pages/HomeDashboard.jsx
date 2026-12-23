import React, { useState } from 'react';
import {
  Flame,
  Target,
  CheckSquare,
  Square,
  RotateCcw,
  Calendar,
  ArrowRight,
  Award,
} from 'lucide-react';
import { MODULES, TOPICS } from '../data/topics';
import { WEEKLY_PLAN } from '../data/comparisons';
import { STUDY_PHASES, DAILY_ROUTINES, MOCK_EXAMS } from '../data/studyPlan';

export default function HomeDashboard({
  state,
  daysLeft,
  onExamDateChange,
  onWeekChange,
  onToggleRoutine,
  onResetRoutines,
  onNavigate,
}) {
  const [routineMode, setRoutineMode] = useState('weekday');

  const greenCount = TOPICS.filter((t) => state.topicMastery[t.id] === 'green').length;
  const yellowCount = TOPICS.filter((t) => state.topicMastery[t.id] === 'yellow').length;
  const totalTopics = TOPICS.length;
  const accuracy =
    state.quizStats.answered > 0
      ? Math.round((state.quizStats.correct / state.quizStats.answered) * 100)
      : 0;

  const activeRoutine = DAILY_ROUTINES[routineMode];
  const currentWeekObj = WEEKLY_PLAN.find((w) => w.week === state.currentWeek) || WEEKLY_PLAN[0];

  return (
    <div className="space-y-6">
      {/* 頂部歡迎與考試倒數設定 */}
      <section className="rounded-2xl bg-gradient-to-br from-[#0B2545] via-[#13315C] to-[#1D4E89] text-white p-6 shadow-lg">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-xs font-semibold text-sky-200 mb-2">
              <Flame className="w-3.5 h-3.5 text-amber-300" />
              <span>在職衝刺版｜每週 20–22 小時實戰系統</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              中華電信招考「計算機概論」8 週備考總覽
            </h1>
            <p className="text-sm text-sky-100/90 mt-1.5">
              策略核心：先攻克弱項底層（模組三、模組六），再搶分 5G、AI 與資安非選情境題。
            </p>
          </div>

          <div className="bg-white/10 border border-white/15 rounded-xl p-3.5 flex flex-col sm:flex-row items-start sm:items-center gap-3 shrink-0">
            <div>
              <label htmlFor="exam-date" className="block text-xs text-sky-200">
                設定筆試日期
              </label>
              <input
                id="exam-date"
                type="date"
                value={state.examDate}
                onChange={(e) => onExamDateChange(e.target.value)}
                className="mt-1 bg-white/15 text-white text-sm font-semibold rounded-lg px-2.5 py-1.5 border border-white/20 focus:outline-none focus:ring-2 focus:ring-sky-400"
              />
            </div>
            <div className="sm:border-l sm:border-white/20 sm:pl-3">
              <div className="text-xs text-sky-200">目前週次</div>
              <select
                value={state.currentWeek}
                onChange={(e) => onWeekChange(e.target.value)}
                className="mt-1 bg-white/15 text-white text-sm font-semibold rounded-lg px-2.5 py-1.5 border border-white/20 focus:outline-none"
              >
                {WEEKLY_PLAN.map((w) => (
                  <option key={w.week} value={w.week} className="text-slate-900">
                    {w.week}（{w.phase}）
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* 4 格核心指標 */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-6">
          <div className="rounded-xl bg-white/10 p-3.5 border border-white/10">
            <div className="text-xs text-sky-200">距離筆試</div>
            <div className="text-2xl font-extrabold text-amber-300 mt-0.5">
              {daysLeft > 0 ? `${daysLeft} 天` : '0 天'}
            </div>
          </div>
          <div className="rounded-xl bg-white/10 p-3.5 border border-white/10">
            <div className="text-xs text-sky-200">考點熟練度 (綠燈)</div>
            <div className="text-2xl font-extrabold mt-0.5">
              {greenCount} <span className="text-sm font-normal text-sky-200">/ {totalTopics}</span>
            </div>
            <div className="text-[11px] text-sky-200/80">黃燈複習中：{yellowCount} 題</div>
          </div>
          <div className="rounded-xl bg-white/10 p-3.5 border border-white/10">
            <div className="text-xs text-sky-200">線上刷題正確率</div>
            <div className="text-2xl font-extrabold mt-0.5">{accuracy}%</div>
            <div className="text-[11px] text-sky-200/80">
              累計作答 {state.quizStats.answered} 題｜錯題 {state.mistakes.length}
            </div>
          </div>
          <div className="rounded-xl bg-white/10 p-3.5 border border-white/10">
            <div className="text-xs text-sky-200">本週目標 ({currentWeekObj.week})</div>
            <div className="text-sm font-bold mt-1 line-clamp-2">{currentWeekObj.focus}</div>
          </div>
        </div>
      </section>

      {/* 三階段學習進度條 */}
      <section className="grid md:grid-cols-3 gap-4">
        {STUDY_PHASES.map((phase) => {
          const isCurrent = currentWeekObj.phase.includes(phase.name.slice(0, 3));
          return (
            <div
              key={phase.id}
              className={`rounded-2xl p-4 border transition ${
                isCurrent
                  ? 'bg-sky-50 border-sky-400 shadow-sm'
                  : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-slate-900 text-white">
                  {phase.weeks}
                </span>
                <span className="text-xs text-slate-500 font-medium">{phase.hours}</span>
              </div>
              <h3 className="font-bold text-slate-900 mt-2">{phase.name}</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">{phase.summary}</p>
            </div>
          );
        })}
      </section>

      {/* 六大模組熟練度看板 */}
      <section className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Target className="w-5 h-5 text-sky-600" />
              <span>六大模組熟練度與弱項追蹤</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              標註紅字為計畫書核心弱項（W1–W2 優先補底），點擊快速前往閃卡複習
            </p>
          </div>
          <button
            onClick={() => onNavigate('flashcards')}
            className="text-xs font-semibold text-sky-600 hover:text-sky-700 inline-flex items-center gap-1 cursor-pointer"
          >
            <span>前往 68 考點閃卡</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {MODULES.map((mod) => {
            const modTopics = TOPICS.filter((t) => t.module === mod.id);
            const modGreen = modTopics.filter((t) => state.topicMastery[t.id] === 'green').length;
            const pct = Math.round((modGreen / modTopics.length) * 100);

            return (
              <div
                key={mod.id}
                className={`rounded-xl p-4 border ${
                  mod.isWeak ? 'border-rose-200 bg-rose-50/40' : 'border-slate-200 bg-slate-50/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700">
                    {mod.code} · {mod.weekTarget}
                  </span>
                  {mod.isWeak ? (
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-700">
                      🔴 弱項優先
                    </span>
                  ) : (
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                      🟢 優勢衝分
                    </span>
                  )}
                </div>
                <h3 className="font-bold text-slate-900 mt-2 text-sm">{mod.name}</h3>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2">{mod.desc}</p>
                <div className="mt-3">
                  <div className="flex justify-between text-xs font-medium text-slate-600 mb-1">
                    <span>綠燈熟練</span>
                    <span>
                      {modGreen}/{modTopics.length} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${pct}%`, backgroundColor: mod.color }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 每日複習節奏 SOP & 定期模擬考排程 */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* 每日節奏 */}
        <section className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-sky-600" />
              <span>每日複習節奏 SOP</span>
            </h2>
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => setRoutineMode('weekday')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                  routineMode === 'weekday'
                    ? 'bg-[#0B2545] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                平日 120m
              </button>
              <button
                onClick={() => setRoutineMode('weekend')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                  routineMode === 'weekend'
                    ? 'bg-[#0B2545] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                假日 5.5h
              </button>
              <button
                onClick={onResetRoutines}
                title="重置今日勾選"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="space-y-2.5">
            {activeRoutine.blocks.map((block) => {
              const checked = !!state.routineChecks[block.id];
              return (
                <button
                  key={block.id}
                  onClick={() => onToggleRoutine(block.id)}
                  className={`w-full text-left flex items-start gap-3 p-3 rounded-xl border transition cursor-pointer ${
                    checked
                      ? 'bg-emerald-50/70 border-emerald-200 text-slate-500'
                      : 'bg-slate-50 border-slate-200 hover:border-sky-300'
                  }`}
                >
                  {checked ? (
                    <CheckSquare className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <Square className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  )}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-white border border-slate-200 text-sky-700">
                        {block.time}
                      </span>
                      <span className={`text-sm font-bold ${checked ? 'line-through' : 'text-slate-800'}`}>
                        {block.title}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">{block.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 模擬考排程 */}
        <section className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" />
              <span>定期模擬考排程與目標</span>
            </h2>
            <button
              onClick={() => onNavigate('practice')}
              className="text-xs font-semibold text-sky-600 hover:text-sky-700 inline-flex items-center gap-1 cursor-pointer"
            >
              <span>進入模擬考場</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3 flex-1">
            {MOCK_EXAMS.map((exam) => (
              <div
                key={exam.id}
                className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 flex items-start justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-[#0B2545] text-white">
                      {exam.when}
                    </span>
                    <h3 className="font-bold text-sm text-slate-900">{exam.name}</h3>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">{exam.scope}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{exam.format}</p>
                </div>
                <span className="shrink-0 text-xs font-bold px-2.5 py-1 rounded-lg bg-amber-100 text-amber-800">
                  目標 {exam.target}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 p-3 rounded-xl bg-sky-50 border border-sky-200 text-xs text-sky-900">
            <strong>檢討鐵律（考 1 小時、檢討 1.5 小時）：</strong>
            觀念空白重讀 PDF、名詞混淆做雙欄閃卡、非選漏字補進檢查清單。
          </div>
        </section>
      </div>
    </div>
  );
}
