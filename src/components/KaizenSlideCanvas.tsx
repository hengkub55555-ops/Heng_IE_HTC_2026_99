import { useRef, useState } from 'react';
import {
  AlertCircle,
  Camera,
  CheckCircle2,
  Compass,
  Languages,
  Lightbulb,
  Loader2,
  RotateCcw,
} from 'lucide-react';
import { localizeSixS, localizeStatus, localizeWaste, Translations } from '../i18n/translations';
import {
  AppLanguage,
  ENGINEERING_PRINCIPLES,
  ImageSide,
  KAIZEN_STATUSES,
  KaizenReport,
  KaizenStatus,
  SEVEN_WASTES,
  SIX_S_PILLARS,
} from '../types/kaizen';

interface KaizenSlideCanvasProps {
  lang: AppLanguage;
  t: Translations;
  report: KaizenReport;
  isTranslating: boolean;
  hasOriginalSnapshot: boolean;
  onTranslateAllContent: (targetLang: AppLanguage) => void;
  onRevertTranslation: () => void;
  onFieldChange: <K extends keyof KaizenReport>(field: K, value: KaizenReport[K]) => void;
  onToggleCategory: (pillar: string) => void;
  onToggleWaste: (waste: string) => void;
  onImageFileSelected: (file: File, side: ImageSide) => void;
  onToggleFitMode: (side: ImageSide) => void;
  onClearImage: (side: ImageSide) => void;
  onHoverSide: (side: ImageSide) => void;
}

export function KaizenSlideCanvas({
  lang,
  t,
  report,
  isTranslating,
  hasOriginalSnapshot,
  onTranslateAllContent,
  onRevertTranslation,
  onFieldChange,
  onToggleCategory,
  onToggleWaste,
  onImageFileSelected,
  onToggleFitMode,
  onClearImage,
  onHoverSide,
}: KaizenSlideCanvasProps) {
  const beforeInputRef = useRef<HTMLInputElement | null>(null);
  const afterInputRef = useRef<HTMLInputElement | null>(null);
  const ideaInputRef = useRef<HTMLInputElement | null>(null);
  const [dragOverSide, setDragOverSide] = useState<ImageSide | null>(null);

  const showIdeaPanel = Boolean(report.showIdeaPanel);
  const selectedWastes = report.wastes || [];

  const renderPhotoDropzone = (side: ImageSide) => {
    const src =
      side === 'before'
        ? report.imgBefore
        : side === 'after'
          ? report.imgAfter
          : report.imgIdea || '';
    const fit =
      side === 'before'
        ? report.fitBefore
        : side === 'after'
          ? report.fitAfter
          : report.fitIdea || 'contain';
    const inputRef =
      side === 'before'
        ? beforeInputRef
        : side === 'after'
          ? afterInputRef
          : ideaInputRef;
    const isDragOver = dragOverSide === side;

    const placeholderText =
      side === 'before'
        ? t.slide.beforePhotoPlaceholder
        : side === 'after'
          ? t.slide.afterPhotoPlaceholder
          : t.slide.ideaPhotoPlaceholder;

    const altText =
      side === 'before'
        ? t.slide.beforeBadge
        : side === 'after'
          ? t.slide.afterBadge
          : t.slide.ideaBadge;

    const iconHoverColor =
      side === 'before'
        ? 'group-hover:text-[#005aaa]'
        : side === 'after'
          ? 'group-hover:text-emerald-600'
          : 'group-hover:text-violet-600';

    return (
      <div
        tabIndex={0}
        onClick={() => {
          onHoverSide(side);
          inputRef.current?.click();
        }}
        onMouseEnter={() => onHoverSide(side)}
        onFocus={() => onHoverSide(side)}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOverSide(side);
        }}
        onDragLeave={() => setDragOverSide(null)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOverSide(null);
          const dropped = e.dataTransfer.files?.[0];
          if (dropped) {
            onImageFileSelected(dropped, side);
          }
        }}
        className={`photo-box group relative w-full h-60 sm:h-72 rounded-lg border-2 border-slate-300 bg-slate-50 hover:bg-slate-100/80 transition flex items-center justify-center overflow-hidden cursor-pointer select-none ${
          src ? 'border-solid' : 'border-dashed'
        } ${isDragOver ? 'dropzone-hover' : ''}`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              onImageFileSelected(file, side);
            }
            e.target.value = '';
          }}
        />

        {!src ? (
          <div className="flex flex-col items-center justify-center text-center p-4 text-slate-400">
            {side === 'idea' ? (
              <Compass
                className={`w-12 h-12 mb-2 text-slate-400 transition ${iconHoverColor}`}
                strokeWidth={1.6}
              />
            ) : (
              <Camera
                className={`w-12 h-12 mb-2 text-slate-400 transition ${iconHoverColor}`}
                strokeWidth={1.6}
              />
            )}
            <span className="font-heading font-semibold text-sm text-slate-600">
              {placeholderText}
            </span>
            <span className="text-xs text-slate-400 mt-1">{t.slide.dropOrPasteHint}</span>
          </div>
        ) : (
          <>
            <img
              src={src}
              alt={altText}
              referrerPolicy="no-referrer"
              className={`w-full h-full ${fit === 'cover' ? 'object-cover' : 'object-contain'}`}
            />
            <div className="no-print absolute top-2 right-2 flex items-center gap-1.5 bg-[#002855]/85 backdrop-blur-xs text-white px-2 py-1 rounded-lg shadow">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFitMode(side);
                }}
                className="text-[11px] font-medium px-2 py-0.5 rounded bg-white/15 hover:bg-white/25 transition cursor-pointer whitespace-nowrap"
              >
                {fit === 'cover' ? t.slide.fitContain : t.slide.fitCover}
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onClearImage(side);
                }}
                className="text-[11px] font-medium px-2 py-0.5 rounded bg-rose-600 hover:bg-rose-500 transition cursor-pointer whitespace-nowrap"
              >
                {t.slide.deletePhoto}
              </button>
            </div>
          </>
        )}
      </div>
    );
  };

  return (
    <div className="slide-wrapper">
      {/* 16:9 HAIER THAILAND IE KAIZEN REPORT SLIDE CANVAS */}
      <div id="kaizen-slide" className="slide-canvas flex flex-col">
        {/* Top Precision Cyan-Blue Accent Rule */}
        <div className="h-1 w-full bg-gradient-to-r from-[#00a0e9] via-[#005aaa] to-[#002855]" />

        {/* 1. Haier Corporate Header Banner & Metadata Strip */}
        <div className="haier-header-bg px-4 sm:px-6 pt-3.5 pb-3.5 text-white">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 mb-2.5">
            {/* Haier Thailand Brand Lockup + Slide Title */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 flex-1 min-w-0">
              <div className="flex items-center gap-2 shrink-0 justify-center sm:justify-start">
                <span className="font-heading font-extrabold text-lg sm:text-xl tracking-tight text-white">
                  Haier
                </span>
                <span className="text-sky-300/60" aria-hidden="true">
                  |
                </span>
                <span className="text-[11px] font-heading font-semibold text-sky-100 whitespace-nowrap">
                  {t.brandSlideLockup}
                </span>
              </div>

              <span className="hidden sm:inline text-white/25" aria-hidden="true">
                /
              </span>

              <input
                type="text"
                aria-label="Report Title"
                value={report.title}
                onChange={(e) => onFieldChange('title', e.target.value)}
                placeholder={t.slide.titlePlaceholder}
                className="w-full min-w-0 font-heading font-bold text-lg sm:text-xl lg:text-[23px] tracking-wide text-center sm:text-left outline-none focus:bg-white/10 rounded px-1.5 py-0.5 bg-transparent text-white"
              />
            </div>

            <div className="flex items-center justify-center lg:justify-end gap-2 shrink-0">
              <select
                aria-label="Kaizen Status"
                value={report.status || 'กำลังดำเนินการ (In Progress)'}
                onChange={(e) => onFieldChange('status', e.target.value as KaizenStatus)}
                className="text-[11px] font-heading font-semibold text-white bg-white/15 hover:bg-white/20 border border-sky-200/30 rounded-lg px-3 py-1 outline-none cursor-pointer"
              >
                {KAIZEN_STATUSES.map((st) => (
                  <option key={st} value={st} className="text-slate-900 bg-white">
                    {localizeStatus(st, lang)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* On-Form 1-Click All-Fields Content Language Translator */}
          <div className="no-print mb-2.5 bg-[#002855]/70 border border-sky-300/25 rounded-xl px-3.5 py-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-heading font-semibold text-sky-100">
              {isTranslating ? (
                <Loader2 className="w-4 h-4 text-[#00a0e9] animate-spin shrink-0" />
              ) : (
                <Languages className="w-4 h-4 text-[#00a0e9] shrink-0" />
              )}
              <span>
                {isTranslating ? t.toolbar.translatingContent : t.slide.translateBarLabel}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { code: 'th' as AppLanguage, label: 'ไทย (TH)' },
                  { code: 'zh' as AppLanguage, label: '中文 (ZH)' },
                  { code: 'en' as AppLanguage, label: 'English (EN)' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  disabled={isTranslating}
                  onClick={() => onTranslateAllContent(opt.code)}
                  className={`whitespace-nowrap px-2.5 py-1 rounded-lg text-xs font-heading font-bold border transition cursor-pointer disabled:opacity-50 ${
                    lang === opt.code
                      ? 'bg-[#00a0e9] text-[#002855] border-[#7dd3fc] shadow-xs'
                      : 'bg-white/10 hover:bg-white/20 text-white border-white/20'
                  }`}
                >
                  {opt.label}
                </button>
              ))}

              {hasOriginalSnapshot && (
                <button
                  type="button"
                  disabled={isTranslating}
                  onClick={onRevertTranslation}
                  className="whitespace-nowrap px-2.5 py-1 rounded-lg text-xs font-heading font-semibold bg-amber-400/20 hover:bg-amber-400/30 text-amber-100 border border-amber-300/40 flex items-center gap-1 transition cursor-pointer disabled:opacity-50"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t.slide.revertOriginal}</span>
                </button>
              )}
            </div>
          </div>

          {/* Metadata Fields Strip */}
          <div className="bg-slate-50 text-slate-900 rounded-xl px-3.5 py-2.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5 shadow-inner border border-sky-100">
            <div className="sm:col-span-2 lg:col-span-12 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 pb-2 border-b border-sky-200/80">
              <label
                htmlFor="input-project-title"
                className="font-heading font-bold text-xs sm:text-sm text-[#003b73] whitespace-nowrap shrink-0"
              >
                {t.slide.projectLabel}
              </label>
              <input
                id="input-project-title"
                type="text"
                value={report.projectTitle || ''}
                onChange={(e) => onFieldChange('projectTitle', e.target.value)}
                placeholder={t.slide.projectPlaceholder}
                className="w-full bg-white rounded-lg border border-sky-200 focus:border-[#005aaa] focus:ring-2 focus:ring-sky-200/70 px-2.5 py-1 text-xs sm:text-sm font-bold text-[#002855] outline-none transition"
              />
            </div>

            <div className="lg:col-span-4 flex items-center gap-1.5">
              <label
                htmlFor="input-line"
                className="font-heading font-bold text-xs sm:text-sm text-[#003b73] whitespace-nowrap"
              >
                {t.slide.lineLabel}
              </label>
              <input
                id="input-line"
                type="text"
                value={report.line}
                onChange={(e) => onFieldChange('line', e.target.value)}
                placeholder={t.slide.linePlaceholder}
                className="w-full bg-transparent border-b border-slate-300 focus:border-[#005aaa] px-1.5 py-0.5 text-xs sm:text-sm font-semibold text-slate-900 outline-none"
              />
            </div>

            <div className="lg:col-span-3 flex items-center gap-1.5">
              <label
                htmlFor="input-process"
                className="font-heading font-bold text-xs sm:text-sm text-[#003b73] whitespace-nowrap"
              >
                {t.slide.processLabel}
              </label>
              <input
                id="input-process"
                type="text"
                value={report.process}
                onChange={(e) => onFieldChange('process', e.target.value)}
                placeholder={t.slide.processPlaceholder}
                className="w-full bg-transparent border-b border-slate-300 focus:border-[#005aaa] px-1.5 py-0.5 text-xs sm:text-sm font-semibold text-slate-900 outline-none"
              />
            </div>

            <div className="lg:col-span-2 flex items-center gap-1.5">
              <label
                htmlFor="input-date"
                className="font-heading font-bold text-xs sm:text-sm text-[#003b73] whitespace-nowrap"
              >
                {t.slide.dateLabel}
              </label>
              <input
                id="input-date"
                type="text"
                value={report.date}
                onChange={(e) => onFieldChange('date', e.target.value)}
                placeholder={t.slide.datePlaceholder}
                className="w-full tabular-nums bg-transparent border-b border-slate-300 focus:border-[#005aaa] px-1.5 py-0.5 text-xs sm:text-sm font-semibold text-slate-900 outline-none"
              />
            </div>

            <div className="lg:col-span-3 flex items-center gap-1.5">
              <label
                htmlFor="input-owner"
                className="font-heading font-bold text-xs sm:text-sm text-[#003b73] whitespace-nowrap"
              >
                {t.slide.ownerLabel}
              </label>
              <input
                id="input-owner"
                type="text"
                value={report.owner}
                onChange={(e) => onFieldChange('owner', e.target.value)}
                placeholder={t.slide.ownerPlaceholder}
                className="w-full bg-transparent border-b border-slate-300 focus:border-[#005aaa] px-1.5 py-0.5 text-xs sm:text-sm font-semibold text-slate-900 outline-none"
              />
            </div>
          </div>
        </div>

        {/* 2. Side-by-Side Comparison Panels (BEFORE vs AFTER + IDEA IMPROVE) */}
        <div
          className={`bg-[#003b73] px-4 sm:px-6 pb-3 grid grid-cols-1 gap-4 ${
            showIdeaPanel ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
          }`}
        >
          {/* LEFT PANEL: BEFORE */}
          <div className="bg-white rounded-xl p-3 sm:p-3.5 flex flex-col shadow-md border border-slate-200 relative">
            <div className="flex justify-center -mt-1 mb-2.5">
              <div className="bg-[#d94e34] text-white font-heading font-bold text-sm sm:text-base px-5 py-1.5 rounded-lg shadow-sm tracking-wide">
                {t.slide.beforeBadge}
              </div>
            </div>

            {renderPhotoDropzone('before')}

            <div className="mt-3 border border-slate-300 rounded-lg p-2.5 bg-rose-50/30 flex-1 flex flex-col">
              <label
                htmlFor="input-problem"
                className="font-heading font-bold text-xs sm:text-sm text-[#b91c1c] mb-1 flex items-center gap-1.5"
              >
                <AlertCircle className="w-4 h-4 text-[#d94e34] shrink-0" />
                <span>{t.slide.problemLabel}</span>
              </label>
              <textarea
                id="input-problem"
                rows={4}
                value={report.problem}
                onChange={(e) => onFieldChange('problem', e.target.value)}
                placeholder={t.slide.problemPlaceholder}
                className="w-full flex-1 bg-transparent resize-none text-xs sm:text-sm text-slate-800 leading-relaxed outline-none"
              />
            </div>
          </div>

          {/* MIDDLE PANEL: AFTER */}
          <div className="bg-white rounded-xl p-3 sm:p-3.5 flex flex-col shadow-md border border-slate-200 relative">
            <div className="flex justify-center -mt-1 mb-2.5">
              <div className="bg-[#0e9f6e] text-white font-heading font-bold text-sm sm:text-base px-5 py-1.5 rounded-lg shadow-sm tracking-wide">
                {t.slide.afterBadge}
              </div>
            </div>

            {renderPhotoDropzone('after')}

            <div className="mt-3 border border-slate-300 rounded-lg p-2.5 bg-emerald-50/30 flex-1 flex flex-col">
              <label
                htmlFor="input-countermeasure"
                className="font-heading font-bold text-xs sm:text-sm text-[#047857] mb-1 flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4 text-[#0e9f6e] shrink-0" />
                <span>{t.slide.countermeasureLabel}</span>
              </label>
              <textarea
                id="input-countermeasure"
                rows={4}
                value={report.countermeasure}
                onChange={(e) => onFieldChange('countermeasure', e.target.value)}
                placeholder={t.slide.countermeasurePlaceholder}
                className="w-full flex-1 bg-transparent resize-none text-xs sm:text-sm text-slate-800 leading-relaxed outline-none"
              />
            </div>
          </div>

          {/* 3RD PANEL: IDEA IMPROVE (STRUCTURED ENGINEERING SOLUTION) */}
          {showIdeaPanel && (
            <div className="bg-white rounded-xl p-3 sm:p-3.5 flex flex-col shadow-md border border-slate-200 relative">
              <div className="flex justify-center -mt-1 mb-2.5">
                <div className="bg-[#6d28d9] text-white font-heading font-bold text-sm sm:text-base px-4 py-1.5 rounded-lg shadow-sm tracking-wide flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4 text-amber-200 shrink-0" />
                  <span>{t.slide.ideaBadge}</span>
                </div>
              </div>

              {renderPhotoDropzone('idea')}

              <div className="mt-3 border border-violet-200 rounded-lg p-2.5 bg-violet-50/40 flex-1 flex flex-col gap-1.5">
                <div className="grid grid-cols-1 gap-1.5 pb-1.5 border-b border-violet-200/80">
                  <div className="flex items-center gap-1.5">
                    <label
                      htmlFor="input-idea-principle"
                      className="font-heading font-bold text-[11px] text-[#5b21b6] whitespace-nowrap shrink-0"
                    >
                      {t.slide.ideaPrincipleLabel}
                    </label>
                    <input
                      id="input-idea-principle"
                      type="text"
                      list="engineering-principles-list"
                      value={report.ideaPrinciple || ''}
                      onChange={(e) => onFieldChange('ideaPrinciple', e.target.value)}
                      placeholder={t.slide.ideaPrinciplePlaceholder}
                      className="w-full bg-white/85 rounded border border-violet-200 focus:border-[#6d28d9] px-2 py-0.5 text-[11px] sm:text-xs font-semibold text-[#4c1d95] outline-none"
                    />
                    <datalist id="engineering-principles-list">
                      {ENGINEERING_PRINCIPLES.map((p) => (
                        <option key={p} value={p} />
                      ))}
                    </datalist>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <label
                      htmlFor="input-idea-spec"
                      className="font-heading font-bold text-[11px] text-[#5b21b6] whitespace-nowrap shrink-0"
                    >
                      {t.slide.ideaSpecLabel}
                    </label>
                    <input
                      id="input-idea-spec"
                      type="text"
                      value={report.ideaSpec || ''}
                      onChange={(e) => onFieldChange('ideaSpec', e.target.value)}
                      placeholder={t.slide.ideaSpecPlaceholder}
                      className="w-full tabular-nums bg-white/85 rounded border border-violet-200 focus:border-[#6d28d9] px-2 py-0.5 text-[11px] sm:text-xs font-medium text-slate-800 outline-none"
                    />
                  </div>
                </div>

                <div className="flex-1 flex flex-col">
                  <label
                    htmlFor="input-idea-note"
                    className="font-heading font-bold text-xs text-[#5b21b6] mb-0.5 flex items-center gap-1.5"
                  >
                    <Lightbulb className="w-3.5 h-3.5 text-[#6d28d9] shrink-0" />
                    <span>{t.slide.ideaSolutionLabel}</span>
                  </label>
                  <textarea
                    id="input-idea-note"
                    rows={2}
                    value={report.ideaNote || ''}
                    onChange={(e) => onFieldChange('ideaNote', e.target.value)}
                    placeholder={t.slide.ideaSolutionPlaceholder}
                    className="w-full flex-1 bg-transparent resize-none text-xs sm:text-sm text-slate-800 leading-relaxed outline-none"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 3. Optional / Toggleable 5-Dimension IE Quantitative KPI Bar */}
        {report.showKpiBar && (
          <div className="bg-[#003b73] px-4 sm:px-6 pb-3">
            <div className="bg-sky-50 border border-sky-200 rounded-xl px-3.5 py-2.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
              <div className="bg-white rounded-lg px-2.5 py-1.5 border border-slate-200">
                <label
                  htmlFor="kpi-ct"
                  className="block font-heading font-bold text-[11px] text-[#003b73]"
                >
                  {t.slide.kpiCtLabel}
                </label>
                <input
                  id="kpi-ct"
                  type="text"
                  value={report.kpiCt}
                  onChange={(e) => onFieldChange('kpiCt', e.target.value)}
                  placeholder={t.slide.kpiCtPlaceholder}
                  className="w-full tabular-nums text-xs sm:text-sm font-semibold text-emerald-700 bg-transparent outline-none mt-0.5"
                />
              </div>

              <div className="bg-white rounded-lg px-2.5 py-1.5 border border-slate-200">
                <label
                  htmlFor="kpi-motion"
                  className="block font-heading font-bold text-[11px] text-[#003b73]"
                >
                  {t.slide.kpiMotionLabel}
                </label>
                <input
                  id="kpi-motion"
                  type="text"
                  value={report.kpiMotion}
                  onChange={(e) => onFieldChange('kpiMotion', e.target.value)}
                  placeholder={t.slide.kpiMotionPlaceholder}
                  className="w-full tabular-nums text-xs sm:text-sm font-semibold text-[#005aaa] bg-transparent outline-none mt-0.5"
                />
              </div>

              <div className="bg-white rounded-lg px-2.5 py-1.5 border border-slate-200">
                <label
                  htmlFor="kpi-space"
                  className="block font-heading font-bold text-[11px] text-[#003b73]"
                >
                  {t.slide.kpiSpaceLabel}
                </label>
                <input
                  id="kpi-space"
                  type="text"
                  value={report.kpiSpace}
                  onChange={(e) => onFieldChange('kpiSpace', e.target.value)}
                  placeholder={t.slide.kpiSpacePlaceholder}
                  className="w-full tabular-nums text-xs sm:text-sm font-semibold text-indigo-700 bg-transparent outline-none mt-0.5"
                />
              </div>

              <div className="bg-white rounded-lg px-2.5 py-1.5 border border-slate-200">
                <label
                  htmlFor="kpi-safety"
                  className="block font-heading font-bold text-[11px] text-[#003b73]"
                >
                  {t.slide.kpiSafetyLabel}
                </label>
                <input
                  id="kpi-safety"
                  type="text"
                  value={report.kpiSafety}
                  onChange={(e) => onFieldChange('kpiSafety', e.target.value)}
                  placeholder={t.slide.kpiSafetyPlaceholder}
                  className="w-full tabular-nums text-xs sm:text-sm font-semibold text-amber-700 bg-transparent outline-none mt-0.5"
                />
              </div>

              <div className="bg-white rounded-lg px-2.5 py-1.5 border border-slate-200">
                <label
                  htmlFor="kpi-saving"
                  className="block font-heading font-bold text-[11px] text-[#003b73]"
                >
                  {t.slide.kpiSavingLabel}
                </label>
                <input
                  id="kpi-saving"
                  type="text"
                  value={report.kpiSaving || ''}
                  onChange={(e) => onFieldChange('kpiSaving', e.target.value)}
                  placeholder={t.slide.kpiSavingPlaceholder}
                  className="w-full tabular-nums text-xs sm:text-sm font-semibold text-violet-700 bg-transparent outline-none mt-0.5"
                />
              </div>
            </div>
          </div>
        )}

        {/* 4. Bottom Summary Bar, 6S Pillars, 7 Wastes & Haier Attribution */}
        <div className="bg-[#f1f6fc] px-4 sm:px-6 py-3 flex flex-col gap-2.5 border-t border-sky-200">
          <div className="flex flex-col sm:flex-row sm:items-start gap-2">
            <label
              htmlFor="input-result"
              className="font-heading font-bold text-xs sm:text-sm text-[#003b73] whitespace-nowrap pt-1"
            >
              {t.slide.resultLabel}
            </label>
            <textarea
              id="input-result"
              rows={2}
              value={report.result}
              onChange={(e) => onFieldChange('result', e.target.value)}
              placeholder={t.slide.resultPlaceholder}
              className="w-full bg-white rounded-lg border border-slate-300 focus:border-[#005aaa] px-2.5 py-1.5 text-xs sm:text-sm font-medium text-slate-900 resize-none outline-none"
            />
          </div>

          {/* 6S Checkboxes + Corporate Attribution Stamp */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-slate-300/70">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
              <span className="font-heading font-bold text-xs text-[#003b73]">
                {t.slide.sixSLabel}
              </span>
              {SIX_S_PILLARS.map((pillar) => {
                const checked = report.categories.includes(pillar);
                return (
                  <label
                    key={pillar}
                    className="inline-flex items-center gap-1.5 cursor-pointer select-none text-xs sm:text-sm font-heading font-semibold text-slate-800"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => onToggleCategory(pillar)}
                      className="w-4 h-4 rounded accent-[#005aaa] cursor-pointer"
                    />
                    <span>{localizeSixS(pillar, lang)}</span>
                  </label>
                );
              })}
            </div>

            <div className="text-[11px] font-heading font-semibold text-[#005aaa] whitespace-nowrap">
              {t.brandLockup} · Haier Thailand
            </div>
          </div>

          {/* 7 Wastes Eliminated Multi-Dimension Controls */}
          <div className="no-print flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-slate-300/70">
            <span className="font-heading font-bold text-xs text-[#003b73]">
              {t.slide.wastesLabel}
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {SEVEN_WASTES.map((waste) => {
                const active = selectedWastes.includes(waste);
                return (
                  <button
                    key={waste}
                    type="button"
                    onClick={() => onToggleWaste(waste)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-heading font-semibold border transition cursor-pointer ${
                      active
                        ? 'bg-[#0e9f6e] text-white border-[#0e9f6e] shadow-2xs'
                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {localizeWaste(waste, lang)}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
