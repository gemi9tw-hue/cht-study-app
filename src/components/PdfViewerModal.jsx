import React from 'react';
import { ExternalLink, X, CheckCircle2, AlertCircle } from 'lucide-react';

export default function PdfViewerModal({
  resource,
  isRead,
  onToggleRead,
  onClose,
}) {
  if (!resource) return null;

  const isPlaceholder =
    resource.previewUrl?.includes('REPLACE_WITH_FILE_ID') ||
    resource.previewUrl?.includes('your-r2-domain.example.com');

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl h-[90vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="px-4 sm:px-6 py-3.5 border-b border-slate-200 flex items-center justify-between gap-3 bg-slate-50">
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-2 py-0.5 text-xs font-semibold rounded-md bg-sky-100 text-sky-800">
                {resource.type}
              </span>
              <span className="text-xs text-slate-500">{resource.week} · {resource.pages}</span>
            </div>
            <h3 className="font-bold text-slate-900 truncate mt-0.5">{resource.title}</h3>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => onToggleRead(resource.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                isRead
                  ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isRead ? '已精讀完成' : '標記為已讀'}</span>
            </button>

            <a
              href={resource.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#0B2545] text-white hover:bg-slate-800 transition"
            >
              <span>另開雲端原檔</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={onClose}
              aria-label="關閉預覽"
              className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200 hover:text-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Viewer Body */}
        <div className="flex-1 bg-slate-100 relative">
          {isPlaceholder ? (
            <div className="h-full flex flex-col items-center justify-center p-6 text-center max-w-lg mx-auto">
              <AlertCircle className="w-12 h-12 text-amber-500 mb-3" />
              <h4 className="text-lg font-bold text-slate-800">尚未填入您的外部雲端 PDF 網址</h4>
              <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                目前的連結為設定範本（<code className="px-1.5 py-0.5 bg-slate-200 rounded text-xs">{resource.provider === 'gdrive' ? 'Google Drive' : 'Cloudflare R2'}</code>）。
                請將您的 PDF 上傳至雲端後，打開專案中的{' '}
                <code className="px-1.5 py-0.5 bg-slate-200 rounded text-xs">public/data/data.json</code>，
                替換 <code className="px-1.5 py-0.5 bg-slate-200 rounded text-xs">previewUrl</code> 與{' '}
                <code className="px-1.5 py-0.5 bg-slate-200 rounded text-xs">externalUrl</code> 即可直接在此嵌入閱讀！
              </p>
            </div>
          ) : (
            <iframe
              src={resource.previewUrl}
              title={resource.title}
              className="w-full h-full border-0"
              allow="autoplay"
            />
          )}
        </div>
      </div>
    </div>
  );
}
