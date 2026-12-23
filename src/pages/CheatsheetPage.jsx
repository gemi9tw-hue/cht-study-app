import React from 'react';
import { COMPARISONS, MUST_KNOW_NUMBERS } from '../data/comparisons';

export default function CheatsheetPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">十大高頻對決表與必背數字速查</h1>
        <p className="text-sm text-slate-600 mt-1">
          考前最後一週（W8）與考前一夜專用：濃縮最容易混淆的雙邊比較與高頻數字埠號。
        </p>
      </div>

      {/* 必背數字與埠號 */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-slate-900">🔢 必背數字、頻率與埠號清單</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {MUST_KNOW_NUMBERS.map((item) => (
            <div
              key={item.label}
              className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs"
            >
              <div className="text-xs font-semibold text-slate-500">{item.label}</div>
              <div className="text-base font-extrabold text-sky-700 mt-1">{item.value}</div>
              <div className="text-xs text-slate-600 mt-1">{item.note}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 十大對決表 */}
      <section className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">⚔️ 十大高頻比較對決表</h2>
        <div className="grid lg:grid-cols-2 gap-4">
          {COMPARISONS.map((cmp) => (
            <div
              key={cmp.id}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs"
            >
              <div className="px-4 py-3 bg-[#0B2545] text-white flex items-center justify-between gap-2">
                <h3 className="font-bold text-sm">{cmp.title}</h3>
                <span className="text-[11px] px-2 py-0.5 rounded bg-white/15 text-sky-100">
                  {cmp.tag}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
                    <tr>
                      <th className="px-3 py-2 font-bold w-24">比較維度</th>
                      <th className="px-3 py-2 font-bold">{cmp.leftTitle}</th>
                      <th className="px-3 py-2 font-bold">{cmp.rightTitle}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {cmp.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-slate-50/70">
                        <td className="px-3 py-2 font-semibold text-slate-700">{row[0]}</td>
                        <td className="px-3 py-2 text-slate-600">{row[1]}</td>
                        <td className="px-3 py-2 text-slate-600">{row[2]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
