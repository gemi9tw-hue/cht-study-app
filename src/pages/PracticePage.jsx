import React, { useState, useMemo } from 'react';
import {
  CheckCircle2,
  XCircle,
  Eye,
  EyeOff,
  RotateCcw,
  Timer,
  AlertTriangle,
  PenLine,
} from 'lucide-react';
import { MODULES } from '../data/topics';
import { QUIZZES } from '../data/quizzes';
import { ESSAY_QUESTIONS } from '../data/studyPlan';

export default function PracticePage({
  mistakes,
  essayNotes,
  onRecordQuiz,
  onSaveEssayNote,
}) {
  const [mode, setMode] = useState('mcq'); // 'mcq' | 'essay'
  const [moduleFilter, setModuleFilter] = useState('all');
  const [onlyMistakes, setOnlyMistakes] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [revealedEssays, setRevealedEssays] = useState({});

  const filteredQuizzes = useMemo(() => {
    return QUIZZES.filter((q) => {
      const matchMod = moduleFilter === 'all' || q.module === moduleFilter;
      const matchMistake = !onlyMistakes || mistakes.includes(q.id);
      return matchMod && matchMistake;
    });
  }, [moduleFilter, onlyMistakes, mistakes]);

  const filteredEssays = useMemo(() => {
    return ESSAY_QUESTIONS.filter(
      (e) => moduleFilter === 'all' || e.module === moduleFilter
    );
  }, [moduleFilter]);

  const handleSelectOption = (quiz, idx) => {
    if (selectedAnswers[quiz.id] !== undefined) return;
    setSelectedAnswers((prev) => ({ ...prev, [quiz.id]: idx }));
    onRecordQuiz(quiz.id, idx === quiz.answer);
  };

  const resetCurrentMcqSession = () => {
    setSelectedAnswers({});
  };

  const toggleEssayAnswer = (id) => {
    setRevealedEssays((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      {/* 標題與模式切換 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">考古題與模擬測驗練習區</h1>
          <p className="text-sm text-slate-600 mt-1">
            支援「選擇題即時批改（含錯題收錄）」與「非選申論／情境題（擬答與關鍵字檢查切換）」。
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-slate-200/80 p-1 self-start">
          <button
            onClick={() => setMode('mcq')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              mode === 'mcq' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            選擇題實戰 ({QUIZZES.length})
          </button>
          <button
            onClick={() => setMode('essay')}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              mode === 'essay' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
            }`}
          >
            非選情境特訓 ({ESSAY_QUESTIONS.length})
          </button>
        </div>
      </div>

      {/* 模組篩選列 */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3 shadow-xs">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setModuleFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
              moduleFilter === 'all'
                ? 'bg-[#0B2545] text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            全範圍
          </button>
          {MODULES.map((m) => (
            <button
              key={m.id}
              onClick={() => setModuleFilter(m.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer ${
                moduleFilter === m.id
                  ? 'bg-[#0B2545] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {m.isWeak ? '🔴 ' : ''}
              {m.shortName}
            </button>
          ))}
        </div>

        {mode === 'mcq' && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => setOnlyMistakes((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                onlyMistakes
                  ? 'bg-rose-600 text-white'
                  : 'bg-rose-50 text-rose-700 hover:bg-rose-100'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>只看錯題本 ({mistakes.length})</span>
            </button>
            <button
              onClick={resetCurrentMcqSession}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>重作本頁</span>
            </button>
          </div>
        )}
      </div>

      {/* 選擇題列表 */}
      {mode === 'mcq' && (
        <div className="space-y-4">
          {filteredQuizzes.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-500 text-sm">
              目前沒有符合條件的題目（若剛清空錯題本，恭喜您！）。
            </div>
          ) : (
            filteredQuizzes.map((q, qIdx) => {
              const chosen = selectedAnswers[q.id];
              const isAnswered = chosen !== undefined;
              const modInfo = MODULES.find((m) => m.id === q.module);

              return (
                <div
                  key={q.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                        Q{qIdx + 1}
                      </span>
                      <span className="font-semibold text-sky-700">
                        {modInfo?.code} · {q.page}
                      </span>
                    </div>
                    {mistakes.includes(q.id) && (
                      <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 font-bold">
                        錯題紀錄中
                      </span>
                    )}
                  </div>

                  <h3 className="font-bold text-slate-900 leading-relaxed">{q.question}</h3>

                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, idx) => {
                      const isCorrectOpt = idx === q.answer;
                      const isChosenOpt = idx === chosen;
                      let btnStyle =
                        'border-slate-200 bg-slate-50 hover:border-sky-400 hover:bg-sky-50/40 text-slate-800';

                      if (isAnswered) {
                        if (isCorrectOpt) {
                          btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                        } else if (isChosenOpt && !isCorrectOpt) {
                          btnStyle = 'border-rose-400 bg-rose-50 text-rose-900';
                        } else {
                          btnStyle = 'border-slate-200 bg-slate-50/50 text-slate-400';
                        }
                      }

                      return (
                        <button
                          key={idx}
                          disabled={isAnswered}
                          onClick={() => handleSelectOption(q, idx)}
                          className={`text-left px-3.5 py-2.5 rounded-xl border text-sm transition flex items-center justify-between gap-2 ${
                            isAnswered ? 'cursor-default' : 'cursor-pointer'
                          } ${btnStyle}`}
                        >
                          <span>
                            <strong className="mr-1.5">{String.fromCharCode(65 + idx)}.</strong>
                            {opt}
                          </span>
                          {isAnswered && isCorrectOpt && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                          )}
                          {isAnswered && isChosenOpt && !isCorrectOpt && (
                            <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div className="mt-2 p-3.5 rounded-xl bg-sky-50 border border-sky-200 text-xs text-slate-700 leading-relaxed">
                      <span className="font-bold text-sky-900">💡 詳解與排除邏輯：</span>
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}

      {/* 非選申論／情境題列表 */}
      {mode === 'essay' && (
        <div className="space-y-5">
          {filteredEssays.map((item, idx) => {
            const isRevealed = !!revealedEssays[item.id];
            const modInfo = MODULES.find((m) => m.id === item.module);

            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-[#0B2545] text-white text-xs font-bold">
                      非選 {idx + 1}
                    </span>
                    <span className="text-xs font-semibold text-sky-700">
                      {modInfo?.code} · {item.page}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-lg">
                    <Timer className="w-3.5 h-3.5" />
                    建議作答時間：{item.timeLimitMin} 分鐘
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-extrabold text-slate-900">{item.title}</h3>
                  <p className="text-sm text-slate-700 mt-1.5 leading-relaxed">{item.prompt}</p>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-500 flex items-center gap-1 mb-1.5">
                    <PenLine className="w-3.5 h-3.5" />
                    <span>我的擬答草稿區（自動儲存於本機）</span>
                  </label>
                  <textarea
                    rows={4}
                    value={essayNotes[item.id] || ''}
                    onChange={(e) => onSaveEssayNote(item.id, e.target.value)}
                    placeholder="先用條列式寫出破題結論、專有名詞與實務佐證，再點下方切換對答案..."
                    className="w-full rounded-xl border border-slate-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 bg-slate-50/50"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <button
                    onClick={() => toggleEssayAnswer(item.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-sky-600 text-white hover:bg-sky-700 transition cursor-pointer"
                  >
                    {isRevealed ? (
                      <>
                        <EyeOff className="w-4 h-4" />
                        <span>隱藏標準擬答與關鍵字</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-4 h-4" />
                        <span>顯示標準擬答與閱卷關鍵字</span>
                      </>
                    )}
                  </button>
                </div>

                {isRevealed && (
                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-3">
                    <div>
                      <div className="text-xs font-bold text-slate-700 mb-1.5">
                        ✅ 閱卷老師必看給分關鍵字檢查清單：
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {item.keywords.map((kw) => (
                          <span
                            key={kw}
                            className="px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-800 text-xs font-bold"
                          >
                            {kw}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-200">
                      <div className="text-xs font-bold text-slate-700 mb-1">📝 高分參考擬答：</div>
                      <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-slate-800 leading-relaxed">
                        {item.modelAnswer}
                      </pre>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
