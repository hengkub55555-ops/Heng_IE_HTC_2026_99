import { useMemo, useRef, useState } from 'react';
import {
  Archive,
  ArrowRight,
  Download,
  Search,
  Upload,
  X,
} from 'lucide-react';
import { localizeSixS, localizeStatus, Translations } from '../i18n/translations';
import { AppLanguage, KaizenReport, SIX_S_PILLARS } from '../types/kaizen';

interface SavedReportsDrawerProps {
  lang: AppLanguage;
  t: Translations;
  isOpen: boolean;
  reports: KaizenReport[];
  activeReportId: string | null;
  onClose: () => void;
  onLoadReport: (id: string) => void;
  onDuplicateReport: (id: string) => void;
  onRequestDelete: (id: string) => void;
  onExportBackupJson: () => void;
  onImportBackupJson: (file: File) => void;
}

export function SavedReportsDrawer({
  lang,
  t,
  isOpen,
  reports,
  activeReportId,
  onClose,
  onLoadReport,
  onDuplicateReport,
  onRequestDelete,
  onExportBackupJson,
  onImportBackupJson,
}: SavedReportsDrawerProps) {
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const filteredReports = useMemo(() => {
    const kw = searchKeyword.trim().toLowerCase();
    return reports.filter((item) => {
      const matchText =
        !kw ||
        [
          item.projectTitle || '',
          item.title,
          item.line,
          item.process,
          item.owner,
          item.date,
          item.problem,
          item.countermeasure,
          item.ideaNote || '',
          item.result,
        ].some((v) => (v || '').toLowerCase().includes(kw));

      const matchTag =
        !selectedTag ||
        (Array.isArray(item.categories) && item.categories.includes(selectedTag));

      return matchText && matchTag;
    });
  }, [reports, searchKeyword, selectedTag]);

  if (!isOpen) return null;

  const localeCode = lang === 'zh' ? 'zh-CN' : lang === 'en' ? 'en-US' : 'th-TH';

  return (
    <div className="no-print fixed inset-0 z-50">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
      />

      {/* Drawer Content */}
      <div className="fixed inset-y-0 right-0 max-w-2xl w-full bg-slate-50 shadow-2xl border-l border-slate-200 flex flex-col z-10">
        {/* Drawer Header */}
        <div className="bg-[#003b73] text-white px-5 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
              <Archive className="w-5 h-5 text-amber-300" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-lg leading-tight">
                {t.drawer.title}
              </h3>
              <p className="text-xs text-slate-300">{t.drawer.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search, Filter & JSON Backup Controls */}
        <div className="bg-white p-4 border-b border-slate-200 flex flex-col gap-3 shrink-0">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
            <div className="sm:col-span-7 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                placeholder={t.drawer.searchPlaceholder}
                className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <div className="sm:col-span-5">
              <select
                value={selectedTag}
                onChange={(e) => setSelectedTag(e.target.value)}
                aria-label={t.drawer.allSixS}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="">{t.drawer.allSixS}</option>
                {SIX_S_PILLARS.map((pillar) => (
                  <option key={pillar} value={pillar}>
                    {localizeSixS(pillar, lang)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
            <span className="tabular-nums font-semibold text-slate-600">
              {t.drawer.showingCount(filteredReports.length, reports.length)}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onExportBackupJson}
                className="whitespace-nowrap shrink-0 px-3 py-1.5 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold flex items-center gap-1.5 transition cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-[#005aaa]" />
                <span>{t.drawer.exportJson}</span>
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="whitespace-nowrap shrink-0 px-3 py-1.5 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold flex items-center gap-1.5 transition cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5 text-emerald-600" />
                <span>{t.drawer.importJson}</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    onImportBackupJson(file);
                  }
                  e.target.value = '';
                }}
              />
            </div>
          </div>
        </div>

        {/* Saved Items Container */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {filteredReports.length === 0 ? (
            <div className="bg-white rounded-xl border border-dashed border-slate-300 p-8 text-center my-4">
              <p className="font-heading font-bold text-slate-700 text-base">
                {t.drawer.emptyTitle}
              </p>
              <p className="text-xs text-slate-500 mt-1">{t.drawer.emptySubtitle}</p>
            </div>
          ) : (
            filteredReports.map((item) => {
              const isCurrent = item.id === activeReportId;
              const timeText = item.updatedAt
                ? new Date(item.updatedAt).toLocaleString(localeCode, {
                    dateStyle: 'short',
                    timeStyle: 'short',
                  })
                : '';

              return (
                <div
                  key={item.id}
                  className={`bg-white rounded-xl border ${
                    isCurrent ? 'border-blue-500 ring-2 ring-blue-100' : 'border-slate-200'
                  } p-3.5 shadow-xs hover:shadow-md transition flex flex-col gap-3`}
                >
                  <div className="flex flex-col sm:flex-row gap-3">
                    <div className="flex items-center gap-1.5 shrink-0">
                      <div className="relative w-20 h-20 rounded-lg overflow-hidden border border-slate-200">
                        <span className="absolute top-1 left-1 bg-[#d94e34] text-white text-[9px] font-bold px-1 rounded">
                          BEFORE
                        </span>
                        {item.imgBefore ? (
                          <img
                            src={item.imgBefore}
                            alt="Before"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[10px] text-slate-400 bg-slate-100">
                            {t.slide.noPhotoText}
                          </div>
                        )}
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <div className="relative w-20 h-20 rounded-lg overflow-hidden border border-slate-200">
                        <span className="absolute top-1 left-1 bg-[#0e9f6e] text-white text-[9px] font-bold px-1 rounded">
                          AFTER
                        </span>
                        {item.imgAfter ? (
                          <img
                            src={item.imgAfter}
                            alt="After"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[10px] text-slate-400 bg-slate-100">
                            {t.slide.noPhotoText}
                          </div>
                        )}
                      </div>
                      {item.imgIdea && (
                        <div className="relative w-20 h-20 rounded-lg overflow-hidden border border-slate-200">
                          <span className="absolute top-1 left-1 bg-[#6d28d9] text-white text-[9px] font-bold px-1 rounded">
                            IDEA
                          </span>
                          <img
                            src={item.imgIdea}
                            alt="Improvement Idea"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-heading font-bold text-slate-900 text-sm sm:text-base truncate">
                          {item.projectTitle || item.line || t.drawer.untitledLine}
                        </h4>
                        <div className="flex items-center gap-2 shrink-0 text-[11px] font-semibold">
                          {item.attachments && item.attachments.length > 0 && (
                            <span className="tabular-nums text-violet-700">
                              {t.drawer.attachedFiles(item.attachments.length)}
                            </span>
                          )}
                          {isCurrent && (
                            <span className="text-[#005aaa] font-bold">
                              · {t.drawer.currentlyOpen}
                            </span>
                          )}
                        </div>
                      </div>
                      <p className="text-xs font-medium text-slate-700 truncate mt-0.5">
                        {item.projectTitle && (
                          <span className="font-semibold text-[#003b73]">
                            {item.line || t.drawer.untitledLine} ·{' '}
                          </span>
                        )}
                        {t.drawer.processPrefix}{' '}
                        <span className="text-slate-600">{item.process || '-'}</span>
                        {item.status && (
                          <span className="text-slate-400">
                            {' '}
                            · {localizeStatus(item.status, lang)}
                          </span>
                        )}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        {t.drawer.ownerPrefix}{' '}
                        <strong className="text-slate-700">{item.owner || '-'}</strong> ·{' '}
                        {t.drawer.datePrefix}{' '}
                        <span className="tabular-nums">{item.date || '-'}</span>
                      </p>
                      {item.kpiCt && (
                        <p className="tabular-nums text-[11px] font-semibold text-emerald-700 mt-1">
                          Cycle Time: {item.kpiCt}
                        </p>
                      )}
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {item.categories && item.categories.length > 0 ? (
                          item.categories.map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 rounded text-[11px] font-heading font-semibold bg-slate-100 text-[#003b73] border border-slate-200"
                            >
                              {localizeSixS(tag, lang)}
                            </span>
                          ))
                        ) : (
                          <span className="text-[11px] text-slate-400">{t.drawer.noSixS}</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-slate-100">
                    <span className="tabular-nums text-[11px] text-slate-400">
                      {t.drawer.savedAt} {timeText}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onLoadReport(item.id)}
                        className="whitespace-nowrap px-3 py-1.5 rounded-lg bg-[#003b73] hover:bg-slate-800 text-white text-xs font-semibold transition flex items-center gap-1 cursor-pointer"
                      >
                        <span>{t.drawer.openEdit}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onDuplicateReport(item.id)}
                        className="whitespace-nowrap px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition cursor-pointer"
                      >
                        {t.drawer.duplicate}
                      </button>
                      <button
                        type="button"
                        onClick={() => onRequestDelete(item.id)}
                        className="whitespace-nowrap px-2.5 py-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold transition cursor-pointer"
                      >
                        {t.drawer.deleteBtn}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
