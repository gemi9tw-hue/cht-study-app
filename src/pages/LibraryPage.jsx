import React, { useState, useEffect, useMemo } from 'react';
import {
  FileText,
  Search,
  ExternalLink,
  Eye,
  CheckCircle2,
  Circle,
  Filter,
} from 'lucide-react';
import { MODULES } from '../data/topics';
import PdfViewerModal from '../components/PdfViewerModal';

export default function LibraryPage({ readPdfs, onToggleReadPdf }) {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [moduleFilter, setModuleFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [activeResource, setActiveResource] = useState(null);

  useEffect(() => {
    fetch('./data/data.json')
      .then((res) => {
        if (!res.ok) throw new Error('無法載入教材設定檔 data.json');
        return res.json();
      })
      .then((json) => {
        setResources(json.resources || []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const filtered = useMemo(() => {
    return resources.filter((item) => {
      const matchModule = moduleFilter === 'all' || item.module === moduleFilter;
      const matchType = typeFilter === 'all' || item.type === typeFilter;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.chapter.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));
      return matchModule && matchType && matchQuery;
    });
  }, [resources, moduleFilter, typeFilter, query]);

  const readCount = resources.filter((r) => readPdfs[r.id]).length;

  return (
    <div className="space-y-6">
      {/* 標題與說明 */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">PDF 教材與考古題閱讀區</h1>
          <p className="text-sm text-slate-600 mt-1">
            所有檔案皆透過 <code className="px-1.5 py-0.5 bg-slate-200 rounded text-xs">public/data/data.json</code> 掛載外部雲端（Cloudflare R2 / Google Drive），支援內嵌預覽與外開閱讀。
          </p>
        </div>
        <div className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 shrink-0">
          精讀進度：{readCount} / {resources.length} 份
        </div>
      </div>

      {/* 篩選與搜尋列 */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜尋章節、標題或標籤（例如：OSI、5G、考古題）..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <Filter className="w-4 h-4 text-slate-400 hidden sm:block" />
            <select
              value={moduleFilter}
              onChange={(e) => setModuleFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
            >
              <option value="all">全部模組</option>
              {MODULES.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.code}：{m.shortName}
                </option>
              ))}
            </select>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
            >
              <option value="all">全部類型</option>
              <option value="教材講義">教材講義</option>
              <option value="考古題">考古題</option>
              <option value="速查表">速查表</option>
            </select>
          </div>
        </div>
      </div>

      {/* 內容列表 */}
      {loading ? (
        <div className="text-center py-12 text-slate-500 text-sm">載入外部教材清單中...</div>
      ) : error ? (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">
          {error}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 text-slate-500 text-sm">
          找不到符合條件的教材或考古題。
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map((item) => {
            const isRead = !!readPdfs[item.id];
            return (
              <div
                key={item.id}
                className={`rounded-2xl border p-5 transition flex flex-col justify-between bg-white ${
                  isRead ? 'border-emerald-200 bg-emerald-50/20' : 'border-slate-200 hover:border-sky-300'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2 py-0.5 text-xs font-bold rounded-md bg-sky-100 text-sky-800">
                        {item.type}
                      </span>
                      <span className="px-2 py-0.5 text-xs font-semibold rounded-md bg-slate-100 text-slate-700">
                        {item.week}
                      </span>
                      <span className="text-xs text-slate-400">{item.pages}</span>
                    </div>

                    <button
                      onClick={() => onToggleReadPdf(item.id)}
                      title={isRead ? '取消已讀標記' : '標記為已精讀'}
                      className="text-slate-400 hover:text-emerald-600 cursor-pointer shrink-0"
                    >
                      {isRead ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      ) : (
                        <Circle className="w-5 h-5" />
                      )}
                    </button>
                  </div>

                  <div className="text-xs font-semibold text-slate-500 mt-2.5">{item.chapter}</div>
                  <h3 className="font-bold text-slate-900 mt-0.5 flex items-start gap-2">
                    <FileText className="w-4 h-4 text-sky-600 shrink-0 mt-1" />
                    <span>{item.title}</span>
                  </h3>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">{item.description}</p>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`px-2 py-0.5 rounded-full text-[11px] font-medium ${
                          tag.includes('弱項')
                            ? 'bg-rose-100 text-rose-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2">
                  <button
                    onClick={() => setActiveResource(item)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-[#0B2545] text-white hover:bg-slate-800 transition cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>內嵌預覽閱讀</span>
                  </button>
                  <a
                    href={item.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border border-slate-200 text-slate-700 hover:bg-slate-100 transition"
                  >
                    <span>外部開啟</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <PdfViewerModal
        resource={activeResource}
        isRead={activeResource ? !!readPdfs[activeResource.id] : false}
        onToggleRead={onToggleReadPdf}
        onClose={() => setActiveResource(null)}
      />
    </div>
  );
}
