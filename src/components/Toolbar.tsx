import {
  Archive,
  BarChart3,
  CalendarRange,
  CheckCircle2,
  Clock,
  FileEdit,
  FilePlus2,
  Globe,
  ImageDown,
  Languages,
  Lightbulb,
  Loader2,
  Plus,
  Presentation,
  Printer,
  Save,
  Sparkles,
  Upload,
} from 'lucide-react';
import { Translations } from '../i18n/translations';
import { AppLanguage, AppViewMode, SaveStatusTone } from '../types/kaizen';

interface ToolbarProps {
  lang: AppLanguage;
  t: Translations;
  viewMode: AppViewMode;
  saveStatusText: string;
  saveStatusTone: SaveStatusTone;
  activeReportId: string | null;
  projectTitle: string;
  lineName: string;
  savedCount: number;
  showKpiBar: boolean;
  showIdeaPanel: boolean;
  isSaving: boolean;
  isExporting: boolean;
  isTranslating: boolean;
  onChangeLang: (lang: AppLanguage) => void;
  onTranslateContent: (targetLang: AppLanguage) => void;
  onChangeViewMode: (mode: AppViewMode) => void;
  onCreateNew: () => void;
  onSaveReport: () => void;
  onOpenDrawer: () => void;
  onToggleKpiBar: () => void;
  onToggleIdeaPanel: () => void;
  onExportPng: () => void;
  onPrint: () => void;
}

const LANG_OPTIONS: { code: AppLanguage; label: string }[] = [
  { code: 'th', label: 'ไทย' },
  { code: 'zh', label: '中文' },
  { code: 'en', label: 'EN' },
];

export function Toolbar({
  lang,
  t,
  viewMode,
  saveStatusText,
  saveStatusTone,
  activeReportId,
  projectTitle,
  lineName,
  savedCount,
  showKpiBar,
  showIdeaPanel,
  isSaving,
  isExporting,
  isTranslating,
  onChangeLang,
  onTranslateContent,
  onChangeViewMode,
  onCreateNew,
  onSaveReport,
  onOpenDrawer,
  onToggleKpiBar,
  onToggleIdeaPanel,
  onExportPng,
  onPrint,
}: ToolbarProps) {
  const statusColor =
    saveStatusTone === 'saved'
      ? 'text-emerald-700'
      : saveStatusTone === 'unsaved'
        ? 'text-amber-700'
        : 'text-[#005aaa]';

  const activeDisplayName = projectTitle.trim() || lineName.trim();

  return (
    <header className="no-print bg-white/95 backdrop-blur-md border-b border-slate-200/90 sticky top-0 z-40 shadow-sm">
      {/* Top Haier Signature Corporate Accent Bar */}
      <div className="h-1 w-full bg-gradient-to-r from-[#002855] via-[#005aaa] to-[#00a0e9]" />

      <div className="max-w-[1440px] mx-auto px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
        {/* Brand & View Mode Switcher */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="h-10 px-3 rounded-xl haier-header-bg text-white flex flex-col items-center justify-center shadow-sm border border-[#00a0e9]/30 shrink-0">
              <span className="font-heading font-extrabold text-[15px] tracking-tight leading-none">
                Haier
              </span>
              <span className="text-[9px] font-semibold tracking-wider text-sky-200 leading-none mt-0.5">
                THAILAND
              </span>
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <h1 className="font-heading font-bold text-[#003b73] text-base sm:text-lg leading-tight whitespace-nowrap">
                  6S Kaizen IE Studio
                </h1>
                <span className="text-slate-300 hidden sm:inline" aria-hidden="true">
                  ·
                </span>
                <span className="text-xs font-heading font-semibold text-[#005aaa] whitespace-nowrap">
                  {t.brandLockup}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 mt-0.5">
                <span className={`inline-flex items-center gap-1 font-semibold ${statusColor}`}>
                  {saveStatusTone === 'saved' ? (
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  ) : saveStatusTone === 'unsaved' ? (
                    <Clock className="w-3.5 h-3.5 shrink-0" />
                  ) : (
                    <FilePlus2 className="w-3.5 h-3.5 shrink-0" />
                  )}
                  <span>{saveStatusText}</span>
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-slate-600 max-w-[260px] sm:max-w-[340px] truncate">
                  {activeReportId
                    ? `${t.toolbar.modeEditing}${activeDisplayName ? `: ${activeDisplayName}` : ''}`
                    : activeDisplayName
                      ? `${t.toolbar.modeCreating}: ${activeDisplayName}`
                      : t.toolbar.modeCreating}
                </span>
              </div>
            </div>
          </div>

          {/* 4-Tab Segmented Mode Switch */}
          <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 border border-slate-200">
            <button
              type="button"
              onClick={() => onChangeViewMode('editor')}
              className={`whitespace-nowrap shrink-0 px-3 py-1.5 rounded-lg text-xs font-heading font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                viewMode === 'editor'
                  ? 'bg-[#003b73] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#003b73]'
              }`}
            >
              <FileEdit className="w-3.5 h-3.5" />
              <span>{t.nav.editor}</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeViewMode('summary')}
              className={`whitespace-nowrap shrink-0 px-3 py-1.5 rounded-lg text-xs font-heading font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                viewMode === 'summary'
                  ? 'bg-[#003b73] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#003b73]'
              }`}
            >
              <Presentation className="w-3.5 h-3.5" />
              <span>{t.nav.summary}</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeViewMode('weekly')}
              className={`whitespace-nowrap shrink-0 px-3 py-1.5 rounded-lg text-xs font-heading font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                viewMode === 'weekly'
                  ? 'bg-[#003b73] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#003b73]'
              }`}
            >
              <CalendarRange className="w-3.5 h-3.5" />
              <span>{t.nav.weekly}</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeViewMode('showcase')}
              className={`whitespace-nowrap shrink-0 px-3 py-1.5 rounded-lg text-xs font-heading font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                viewMode === 'showcase'
                  ? 'bg-[#005aaa] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#005aaa]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.nav.showcase}</span>
            </button>
          </div>
        </div>

        {/* Toolbar Action Controls + Language Switcher */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {/* Language Switcher (ไทย / 中文 / EN) */}
          <div
            className="inline-flex items-center p-0.5 rounded-lg bg-slate-100 border border-slate-200"
            role="group"
            aria-label="Language switcher"
          >
            <Globe className="w-3.5 h-3.5 text-[#005aaa] mx-1.5 shrink-0" />
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => onChangeLang(opt.code)}
                className={`whitespace-nowrap shrink-0 px-2 py-1 rounded-md text-xs font-heading font-bold transition cursor-pointer ${
                  lang === opt.code
                    ? 'bg-[#003b73] text-white shadow-2xs'
                    : 'text-slate-600 hover:text-[#003b73]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {viewMode === 'editor' && (
            <button
              type="button"
              disabled={isTranslating}
              onClick={() => onTranslateContent(lang)}
              title={t.toolbar.translateContentBtn}
              className="whitespace-nowrap shrink-0 px-3 py-2 text-xs sm:text-sm font-semibold rounded-lg border border-sky-300 bg-sky-50 hover:bg-sky-100 disabled:opacity-60 text-[#003b73] transition flex items-center gap-1.5 cursor-pointer"
            >
              {isTranslating ? (
                <Loader2 className="w-4 h-4 text-[#005aaa] animate-spin" />
              ) : (
                <Languages className="w-4 h-4 text-[#005aaa]" />
              )}
              <span>
                {isTranslating ? t.toolbar.translatingContent : t.toolbar.translateContentBtn}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={onCreateNew}
            className="whitespace-nowrap shrink-0 px-3 py-2 text-xs sm:text-sm font-semibold rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 transition flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4 text-[#005aaa]" />
            <span>{t.toolbar.newReport}</span>
          </button>

          {viewMode === 'editor' && (
            <button
              type="button"
              onClick={onSaveReport}
              disabled={isSaving}
              className="whitespace-nowrap shrink-0 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-[#005aaa] hover:bg-[#004687] disabled:opacity-60 text-white shadow-sm transition flex items-center gap-1.5 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{isSaving ? t.toolbar.saving : t.toolbar.save}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenDrawer}
            className="whitespace-nowrap shrink-0 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-sky-50 hover:bg-sky-100 text-[#003b73] border border-sky-200 transition flex items-center gap-1.5 cursor-pointer"
          >
            <Archive className="w-4 h-4 text-[#005aaa]" />
            <span>{t.toolbar.savedList}</span>
            <span className="tabular-nums font-bold text-[#005aaa]">({savedCount})</span>
          </button>

          {viewMode === 'editor' && (
            <>
              <button
                type="button"
                onClick={onToggleIdeaPanel}
                title={t.toolbar.showIdea}
                className={`whitespace-nowrap shrink-0 px-3 py-2 text-xs sm:text-sm font-medium rounded-lg border transition flex items-center gap-1.5 cursor-pointer ${
                  showIdeaPanel
                    ? 'border-violet-300 bg-violet-50 text-violet-800 hover:bg-violet-100'
                    : 'border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-700'
                }`}
              >
                <Lightbulb className="w-4 h-4 text-violet-600" />
                <span className="hidden md:inline">
                  {showIdeaPanel ? t.toolbar.hideIdea : t.toolbar.showIdea}
                </span>
              </button>

              <button
                type="button"
                onClick={onToggleKpiBar}
                title={t.toolbar.showKpi}
                className="whitespace-nowrap shrink-0 px-3 py-2 text-xs sm:text-sm font-medium rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-700 transition flex items-center gap-1.5 cursor-pointer"
              >
                <BarChart3 className="w-4 h-4 text-[#005aaa]" />
                <span className="hidden md:inline">
                  {showKpiBar ? t.toolbar.hideKpi : t.toolbar.showKpi}
                </span>
              </button>

              <div className="h-6 w-px bg-slate-300 hidden lg:block" />

              <button
                type="button"
                onClick={onExportPng}
                disabled={isExporting}
                className="whitespace-nowrap shrink-0 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-60 text-white shadow-sm transition flex items-center gap-1.5 cursor-pointer"
              >
                <ImageDown className="w-4 h-4" />
                <span>{isExporting ? t.toolbar.exportingPng : t.toolbar.exportPng}</span>
              </button>

              <button
                type="button"
                onClick={onPrint}
                className="whitespace-nowrap shrink-0 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-[#003b73] hover:bg-[#002855] text-white shadow-sm transition flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>{t.toolbar.printPdf}</span>
              </button>
            </>
          )}

          <button
            type="button"
            onClick={onOpenDrawer}
            title={t.toolbar.backupJson}
            className="whitespace-nowrap shrink-0 px-2.5 py-2 text-xs sm:text-sm font-medium rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 transition flex items-center gap-1 cursor-pointer"
          >
            <Upload className="w-4 h-4 text-[#005aaa]" />
            <span className="hidden xl:inline">{t.toolbar.backupJson}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
