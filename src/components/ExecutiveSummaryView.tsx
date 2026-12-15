import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  FileText,
  Languages,
  Layers,
  Loader2,
  Maximize2,
  Paperclip,
  PenSquare,
  Presentation,
  RotateCcw,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  localizeSixS,
  localizeStatus,
  localizeWaste,
  TRANSLATIONS,
  Translations,
} from '../i18n/translations';
import {
  AppLanguage,
  KAIZEN_STATUSES,
  KaizenAttachment,
  KaizenReport,
  SEVEN_WASTES,
  SIX_S_PILLARS,
} from '../types/kaizen';
import { translateKaizenReportFields } from '../utils/translateReport';

interface ExecutiveSummaryViewProps {
  lang: AppLanguage;
  t: Translations;
  reports: KaizenReport[];
  onOpenInEditor: (id: string) => void;
  onPreviewAttachment: (attachment: KaizenAttachment) => void;
  onExportReportPng: (report: KaizenReport, exportLang?: AppLanguage) => void;
}

function getStatusBadgeStyle(status?: string): string {
  switch (status) {
    case 'มาตรฐานแล้ว (Standardized)':
      return 'bg-emerald-50 text-emerald-800 border-emerald-200';
    case 'ทดลองหน้างาน (Trial)':
      return 'bg-sky-50 text-sky-800 border-sky-200';
    case 'แนวคิด / เสนอแนะ (Proposal)':
      return 'bg-violet-50 text-violet-800 border-violet-200';
    default:
      return 'bg-amber-50 text-amber-800 border-amber-200';
  }
}

export function ExecutiveSummaryView({
  lang,
  t,
  reports,
  onOpenInEditor,
  onPreviewAttachment,
  onExportReportPng,
}: ExecutiveSummaryViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [pillarFilter, setPillarFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [presentingIndex, setPresentingIndex] = useState<number | null>(null);
  const [zoomedImage, setZoomedImage] = useState<{ src: string; label: string } | null>(null);
  const [translatedSlides, setTranslatedSlides] = useState<
    Record<string, { report: KaizenReport; lang: AppLanguage }>
  >({});
  const [isTranslatingSlide, setIsTranslatingSlide] = useState(false);
  const [slideTranslateError, setSlideTranslateError] = useState<string | null>(null);

  const filteredReports = useMemo(() => {
    const kw = searchTerm.trim().toLowerCase();
    return reports.filter((item) => {
      const matchText =
        !kw ||
        [
          item.projectTitle || '',
          item.title,
          item.line,
          item.process,
          item.owner,
          item.problem,
          item.countermeasure,
          item.ideaPrinciple || '',
          item.ideaSpec || '',
          item.ideaNote || '',
          item.result,
          item.kpiCt,
          item.kpiSaving || '',
        ].some((v) => (v || '').toLowerCase().includes(kw));
      const matchPillar =
        !pillarFilter || (item.categories || []).includes(pillarFilter);
      const matchStatus =
        !statusFilter ||
        (item.status || 'กำลังดำเนินการ (In Progress)') === statusFilter;
      return matchText && matchPillar && matchStatus;
    });
  }, [reports, searchTerm, pillarFilter, statusFilter]);

  const metrics = useMemo(() => {
    const total = reports.length;
    const standardizedCount = reports.filter(
      (r) => r.status === 'มาตรฐานแล้ว (Standardized)'
    ).length;
    const totalAttachments = reports.reduce(
      (sum, r) => sum + (r.attachments?.length || 0),
      0
    );
    const uniqueLines = new Set(
      reports.map((r) => (r.line || '').trim()).filter(Boolean)
    ).size;

    const pillarCounts = SIX_S_PILLARS.map((pillar) => ({
      name: pillar,
      count: reports.filter((r) => (r.categories || []).includes(pillar)).length,
    }));

    const wasteCounts = SEVEN_WASTES.map((waste) => ({
      name: waste,
      count: reports.filter((r) => (r.wastes || []).includes(waste)).length,
    })).sort((a, b) => b.count - a.count);

    return {
      total,
      standardizedCount,
      standardizedPct: total > 0 ? Math.round((standardizedCount / total) * 100) : 0,
      totalAttachments,
      uniqueLines,
      pillarCounts,
      wasteCounts,
    };
  }, [reports]);

  // Keyboard navigation for fullscreen presenter
  useEffect(() => {
    if (presentingIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomedImage) {
          setZoomedImage(null);
        } else {
          setPresentingIndex(null);
        }
      } else if (e.key === 'ArrowRight' && filteredReports.length > 0) {
        setPresentingIndex((prev) =>
          prev === null ? null : Math.min(filteredReports.length - 1, prev + 1)
        );
      } else if (e.key === 'ArrowLeft' && filteredReports.length > 0) {
        setPresentingIndex((prev) => (prev === null ? null : Math.max(0, prev - 1)));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [presentingIndex, filteredReports.length, zoomedImage]);

  const baseSlideReport =
    presentingIndex !== null && filteredReports[presentingIndex]
      ? filteredReports[presentingIndex]
      : null;

  const translatedSlideEntry = baseSlideReport
    ? translatedSlides[baseSlideReport.id]
    : undefined;
  const currentSlideReport = translatedSlideEntry?.report || baseSlideReport;
  const deckLang: AppLanguage = translatedSlideEntry?.lang || lang;
  const deckT = TRANSLATIONS[deckLang];

  const handleTranslateSlide = async (targetLang: AppLanguage) => {
    if (!baseSlideReport || isTranslatingSlide) return;
    setIsTranslatingSlide(true);
    setSlideTranslateError(null);
    try {
      const { report: translated } = await translateKaizenReportFields(
        baseSlideReport,
        targetLang
      );
      setTranslatedSlides((prev) => ({
        ...prev,
        [baseSlideReport.id]: { report: translated, lang: targetLang },
      }));
    } catch (err) {
      setSlideTranslateError(
        err instanceof Error ? err.message : 'Translation failed'
      );
    } finally {
      setIsTranslatingSlide(false);
    }
  };

  const handleRevertSlide = () => {
    if (!baseSlideReport) return;
    setSlideTranslateError(null);
    setTranslatedSlides((prev) => {
      const next = { ...prev };
      delete next[baseSlideReport.id];
      return next;
    });
  };

  return (
    <main className="flex-1 py-5 px-3 sm:px-6 max-w-[1440px] w-full mx-auto space-y-5">
      {/* Executive Header Banner - Haier Thailand */}
      <div className="haier-header-bg text-white rounded-2xl px-5 py-4 sm:px-6 sm:py-5 border border-[#005aaa] border-b-2 border-b-[#00a0e9]/70 shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-sky-200 text-xs font-heading font-semibold">
            <Award className="w-4 h-4 text-[#00a0e9]" />
            <span className="text-white font-bold">Haier Thailand</span>
            <span aria-hidden="true">·</span>
            <span>{t.brandLockup}</span>
            <span aria-hidden="true">·</span>
            <span>{t.summary.kicker}</span>
          </div>
          <h2 className="font-heading font-bold text-xl sm:text-2xl mt-1 text-balance">
            {t.summary.title}
          </h2>
          <p className="text-xs sm:text-sm text-sky-100/90 mt-1">{t.summary.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={filteredReports.length === 0}
            onClick={() => setPresentingIndex(0)}
            className="whitespace-nowrap px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-heading font-bold text-sm flex items-center gap-2 shadow-sm transition cursor-pointer"
          >
            <Presentation className="w-4 h-4" />
            <span>{t.summary.presentAllBtn(filteredReports.length)}</span>
          </button>
        </div>
      </div>

      {/* 4-Card Portfolio Metrics Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center justify-between text-slate-500 text-xs font-heading font-semibold">
            <span>{t.summary.cardTotalTitle}</span>
            <Layers className="w-4 h-4 text-[#003b73]" />
          </div>
          <p className="tabular-nums font-heading font-bold text-2xl text-slate-900 mt-1.5">
            {metrics.total}{' '}
            <span className="text-sm font-medium text-slate-500">{t.summary.cardTotalUnit}</span>
          </p>
          <p className="tabular-nums text-xs text-slate-500 mt-1">
            {t.summary.cardTotalSub(metrics.uniqueLines)}
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center justify-between text-slate-500 text-xs font-heading font-semibold">
            <span>{t.summary.cardStdTitle}</span>
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="tabular-nums font-heading font-bold text-2xl text-emerald-700 mt-1.5">
            {metrics.standardizedCount}{' '}
            <span className="text-sm font-medium text-slate-500">
              / {metrics.total} ({metrics.standardizedPct}%)
            </span>
          </p>
          <p className="text-xs text-slate-500 mt-1">{t.summary.cardStdSub}</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center justify-between text-slate-500 text-xs font-heading font-semibold">
            <span>{t.summary.cardWasteTitle}</span>
            <CheckCircle2 className="w-4 h-4 text-blue-600" />
          </div>
          <p className="tabular-nums font-heading font-bold text-2xl text-blue-700 mt-1.5">
            {metrics.wasteCounts.filter((w) => w.count > 0).length}{' '}
            <span className="text-sm font-medium text-slate-500">{t.summary.cardWasteUnit}</span>
          </p>
          <p className="text-xs text-slate-500 mt-1 truncate">
            {t.summary.cardWasteTop}{' '}
            {metrics.wasteCounts[0]?.count > 0
              ? localizeWaste(metrics.wasteCounts[0].name, lang)
              : t.summary.cardWasteNone}
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center justify-between text-slate-500 text-xs font-heading font-semibold">
            <span>{t.summary.cardAttachTitle}</span>
            <Paperclip className="w-4 h-4 text-violet-600" />
          </div>
          <p className="tabular-nums font-heading font-bold text-2xl text-violet-700 mt-1.5">
            {metrics.totalAttachments}{' '}
            <span className="text-sm font-medium text-slate-500">{t.summary.cardAttachUnit}</span>
          </p>
          <p className="text-xs text-slate-500 mt-1">{t.summary.cardAttachSub}</p>
        </div>
      </div>

      {/* 2-Column Dimension Charts: 6S Pillars & 7 Wastes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5">
          <h3 className="font-heading font-bold text-sm sm:text-base text-[#003b73] mb-3">
            {t.summary.chartSixSTitle}
          </h3>
          <div className="space-y-2.5">
            {metrics.pillarCounts.map((item) => {
              const pct =
                metrics.total > 0 ? Math.round((item.count / metrics.total) * 100) : 0;
              return (
                <div key={item.name} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700">
                      {localizeSixS(item.name, lang)}
                    </span>
                    <span className="tabular-nums font-bold text-[#003b73]">
                      {item.count} {t.summary.projectsUnit} ({pct}%)
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#003b73] transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5">
          <h3 className="font-heading font-bold text-sm sm:text-base text-[#003b73] mb-3">
            {t.summary.chartWastesTitle}
          </h3>
          <div className="space-y-2.5">
            {metrics.wasteCounts.map((item) => {
              const pct =
                metrics.total > 0 ? Math.round((item.count / metrics.total) * 100) : 0;
              return (
                <div key={item.name} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700">
                      {localizeWaste(item.name, lang)}
                    </span>
                    <span className="tabular-nums font-bold text-emerald-700">
                      {item.count} {t.summary.projectsUnit} ({pct}%)
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#0e9f6e] transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Filter Toolbar & Executive Summary Matrix */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <h3 className="font-heading font-bold text-base text-slate-900">
              {t.summary.tableTitle}
            </h3>
            <p className="text-xs text-slate-500">{t.summary.tableSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={t.summary.searchPlaceholder}
                className="w-full pl-9 pr-3 py-1.5 text-xs sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <select
              value={pillarFilter}
              onChange={(e) => setPillarFilter(e.target.value)}
              aria-label={t.summary.allSixS}
              className="px-3 py-1.5 text-xs sm:text-sm border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="">{t.summary.allSixS}</option>
              {SIX_S_PILLARS.map((p) => (
                <option key={p} value={p}>
                  {localizeSixS(p, lang)}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label={t.summary.allStatuses}
              className="px-3 py-1.5 text-xs sm:text-sm border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="">{t.summary.allStatuses}</option>
              {KAIZEN_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {localizeStatus(st, lang)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filteredReports.length === 0 ? (
          <div className="p-10 text-center">
            <p className="font-heading font-bold text-slate-700 text-base">
              {t.summary.emptyTitle}
            </p>
            <p className="text-xs text-slate-500 mt-1">{t.summary.emptySubtitle}</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-200">
            {filteredReports.map((item, idx) => {
              const attachments = item.attachments || [];
              return (
                <div
                  key={item.id}
                  className="p-4 hover:bg-slate-50/70 transition flex flex-col xl:flex-row gap-4 justify-between"
                >
                  {/* Visual Thumbnails */}
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="relative w-28 h-20 rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                      <span className="absolute top-1 left-1 bg-[#d94e34] text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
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
                        <div className="w-full h-full flex items-center justify-center text-[10px] text-slate-400">
                          {t.slide.noPhotoText}
                        </div>
                      )}
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                    <div className="relative w-28 h-20 rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                      <span className="absolute top-1 left-1 bg-[#0e9f6e] text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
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
                        <div className="w-full h-full flex items-center justify-center text-[10px] text-slate-400">
                          {t.slide.noPhotoText}
                        </div>
                      )}
                    </div>
                    {item.imgIdea && (
                      <div className="relative w-28 h-20 rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
                        <span className="absolute top-1 left-1 bg-[#6d28d9] text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                          IDEA
                        </span>
                        <img
                          src={item.imgIdea}
                          alt="Idea"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>

                  {/* Details & Dimensions */}
                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-heading font-bold text-slate-900 text-base">
                        {item.projectTitle
                          ? item.projectTitle
                          : `${item.line || t.drawer.untitledLine} — ${item.process || '-'}`}
                      </h4>
                      <span
                        className={`px-2 py-0.5 rounded text-[11px] font-semibold border ${getStatusBadgeStyle(
                          item.status
                        )}`}
                      >
                        {localizeStatus(item.status || 'กำลังดำเนินการ (In Progress)', lang)}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600">
                      <strong className="text-[#003b73]">
                        {item.line || t.drawer.untitledLine}
                      </strong>{' '}
                      · {item.process || '-'} ·{' '}
                      <span className="text-slate-700">{item.title}</span> ·{' '}
                      {t.drawer.ownerPrefix}{' '}
                      <strong className="text-slate-800">{item.owner || '-'}</strong> ·{' '}
                      {t.drawer.datePrefix}{' '}
                      <span className="tabular-nums">{item.date || '-'}</span>
                    </p>

                    <p className="text-xs sm:text-sm text-slate-700 line-clamp-2">
                      {item.result || item.countermeasure || item.problem || '-'}
                    </p>

                    {/* Quantitative KPI Tags + 6S + Attachments */}
                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      {item.kpiCt && (
                        <span className="tabular-nums px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-semibold">
                          CT: {item.kpiCt}
                        </span>
                      )}
                      {item.kpiMotion && (
                        <span className="tabular-nums px-2 py-0.5 rounded-md bg-sky-50 text-sky-800 border border-sky-200 text-[11px] font-semibold">
                          {t.summary.kpiMotionShort} {item.kpiMotion}
                        </span>
                      )}
                      {item.kpiSaving && (
                        <span className="tabular-nums px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-800 border border-indigo-200 text-[11px] font-semibold">
                          {t.summary.kpiResultShort} {item.kpiSaving}
                        </span>
                      )}
                      {item.ideaPrinciple && (
                        <span className="px-2 py-0.5 rounded-md bg-violet-50 text-violet-900 border border-violet-200 text-[11px] font-semibold">
                          {t.summary.ideaTagPrefix} {item.ideaPrinciple}
                        </span>
                      )}
                      {(item.categories || []).map((cat) => (
                        <span
                          key={cat}
                          className="px-2 py-0.5 rounded-md bg-slate-100 text-[#003b73] border border-slate-200 text-[11px] font-semibold"
                        >
                          {localizeSixS(cat, lang)}
                        </span>
                      ))}
                      {attachments.map((att) => (
                        <button
                          key={att.id}
                          type="button"
                          onClick={() => onPreviewAttachment(att)}
                          className="px-2 py-0.5 rounded-md bg-violet-50 hover:bg-violet-100 text-violet-800 border border-violet-200 text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer transition"
                        >
                          <Paperclip className="w-3 h-3" />
                          <span className="max-w-[140px] truncate">{att.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Row Actions */}
                  <div className="flex xl:flex-col items-center xl:items-end justify-end gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setPresentingIndex(idx)}
                      className="whitespace-nowrap px-3.5 py-2 rounded-lg bg-[#003b73] hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
                    >
                      <Presentation className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{t.summary.presentThisBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenInEditor(item.id)}
                      className="whitespace-nowrap px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
                    >
                      <PenSquare className="w-3.5 h-3.5 text-[#005aaa]" />
                      <span>{t.summary.openEditBtn}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* FULLSCREEN PRESENTATION SLIDE DECK MODAL */}
      {currentSlideReport && presentingIndex !== null && (
        <div className="no-print fixed inset-0 z-50 bg-slate-950/95 flex flex-col">
          {/* Top Presenter Control Bar */}
          <div className="px-4 sm:px-6 py-3 bg-[#003b73] border-b border-white/10 text-white flex flex-wrap items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <span className="tabular-nums px-2.5 py-1 rounded-lg bg-white/15 font-heading font-bold text-xs sm:text-sm shrink-0">
                {t.summary.slideCounter(presentingIndex + 1, filteredReports.length)}
              </span>
              <div className="min-w-0">
                <h3 className="font-heading font-bold text-sm sm:text-base truncate">
                  {currentSlideReport.projectTitle || currentSlideReport.title}
                </h3>
                <p className="text-xs text-sky-200 truncate">
                  {currentSlideReport.line || '-'} · {currentSlideReport.process || '-'} ·{' '}
                  {currentSlideReport.owner || '-'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <div className="inline-flex items-center gap-1 bg-white/10 border border-white/15 rounded-lg px-1.5 py-1">
                {isTranslatingSlide ? (
                  <Loader2 className="w-3.5 h-3.5 text-[#00a0e9] animate-spin mx-1" />
                ) : (
                  <Languages className="w-3.5 h-3.5 text-[#00a0e9] mx-1" />
                )}
                {(
                  [
                    { code: 'th' as AppLanguage, label: 'TH' },
                    { code: 'zh' as AppLanguage, label: '中文' },
                    { code: 'en' as AppLanguage, label: 'EN' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    disabled={isTranslatingSlide}
                    onClick={() => void handleTranslateSlide(opt.code)}
                    className={`px-2 py-0.5 rounded text-[11px] font-heading font-bold transition cursor-pointer disabled:opacity-50 ${
                      deckLang === opt.code
                        ? 'bg-[#00a0e9] text-[#002855]'
                        : 'text-white/90 hover:bg-white/15'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
                {translatedSlideEntry && (
                  <button
                    type="button"
                    disabled={isTranslatingSlide}
                    onClick={handleRevertSlide}
                    title={t.slide.revertOriginal}
                    className="px-1.5 py-0.5 rounded text-[11px] font-semibold text-amber-200 hover:bg-white/15 flex items-center gap-0.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                  </button>
                )}
              </div>

              <button
                type="button"
                disabled={presentingIndex <= 0}
                onClick={() => {
                  setSlideTranslateError(null);
                  setPresentingIndex((i) => (i !== null ? Math.max(0, i - 1) : 0));
                }}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-35 text-white text-xs font-semibold flex items-center gap-1 transition cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>{t.summary.prevSlide}</span>
              </button>
              <button
                type="button"
                disabled={presentingIndex >= filteredReports.length - 1}
                onClick={() => {
                  setSlideTranslateError(null);
                  setPresentingIndex((i) =>
                    i !== null ? Math.min(filteredReports.length - 1, i + 1) : 0
                  );
                }}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-35 text-white text-xs font-semibold flex items-center gap-1 transition cursor-pointer"
              >
                <span>{t.summary.nextSlide}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onExportReportPng(currentSlideReport, deckLang)}
                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition cursor-pointer"
              >
                {t.toolbar.exportPng}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSlideTranslateError(null);
                  setPresentingIndex(null);
                }}
                className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold flex items-center gap-1 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
                <span>{t.summary.closePresent}</span>
              </button>
            </div>
          </div>

          {slideTranslateError && (
            <div className="px-4 sm:px-6 py-2 bg-rose-950/90 border-b border-rose-700 text-rose-100 text-xs flex items-center justify-between gap-2 shrink-0">
              <span>{t.toasts.translateError(slideTranslateError)}</span>
              <button
                type="button"
                onClick={() => setSlideTranslateError(null)}
                className="underline cursor-pointer"
              >
                {t.drawer.cancel}
              </button>
            </div>
          )}

          {/* Slide Body */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            <div className="max-w-7xl mx-auto bg-white rounded-2xl overflow-hidden shadow-2xl border border-slate-700 flex flex-col">
              {/* Slide Banner */}
              <div className="bg-[#003b73] text-white px-5 py-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-heading font-bold text-xl sm:text-2xl">
                    {currentSlideReport.title}
                  </h2>
                  {currentSlideReport.projectTitle && (
                    <p className="text-sm sm:text-base font-heading font-semibold text-sky-200 mt-1">
                      {deckT.slide.projectLabel}{' '}
                      <span className="text-white">{currentSlideReport.projectTitle}</span>
                    </p>
                  )}
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs sm:text-sm text-sky-100 mt-1.5">
                    <span>
                      {deckT.slide.lineLabel} <strong>{currentSlideReport.line || '-'}</strong>
                    </span>
                    <span>
                      {deckT.slide.processLabel} <strong>{currentSlideReport.process || '-'}</strong>
                    </span>
                    <span className="tabular-nums">
                      {deckT.slide.dateLabel} <strong>{currentSlideReport.date || '-'}</strong>
                    </span>
                    <span>
                      {deckT.slide.ownerLabel} <strong>{currentSlideReport.owner || '-'}</strong>
                    </span>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded text-xs font-bold border ${getStatusBadgeStyle(
                    currentSlideReport.status
                  )}`}
                >
                  {localizeStatus(
                    currentSlideReport.status || 'กำลังดำเนินการ (In Progress)',
                    deckLang
                  )}
                </span>
              </div>

              {/* Visual Panels */}
              <div
                className={`p-4 sm:p-5 bg-slate-100 grid grid-cols-1 gap-4 ${
                  currentSlideReport.showIdeaPanel ||
                  currentSlideReport.imgIdea ||
                  currentSlideReport.ideaPrinciple ||
                  currentSlideReport.ideaNote
                    ? 'lg:grid-cols-3'
                    : 'lg:grid-cols-2'
                }`}
              >
                {/* BEFORE */}
                <div className="bg-white rounded-xl border border-slate-200 p-3.5 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="bg-[#d94e34] text-white font-heading font-bold text-xs sm:text-sm px-3 py-1 rounded-md">
                      {deckT.slide.beforeBadge}
                    </span>
                    {currentSlideReport.imgBefore && (
                      <button
                        type="button"
                        onClick={() =>
                          setZoomedImage({
                            src: currentSlideReport.imgBefore,
                            label: deckT.slide.beforeBadge,
                          })
                        }
                        className="text-xs font-semibold text-slate-600 hover:text-[#003b73] flex items-center gap-1 cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>{deckT.summary.zoomImage}</span>
                      </button>
                    )}
                  </div>
                  <div className="h-64 rounded-lg border border-slate-200 bg-slate-50 overflow-hidden flex items-center justify-center">
                    {currentSlideReport.imgBefore ? (
                      <img
                        src={currentSlideReport.imgBefore}
                        alt="Before"
                        referrerPolicy="no-referrer"
                        onClick={() =>
                          setZoomedImage({
                            src: currentSlideReport.imgBefore,
                            label: deckT.slide.beforeBadge,
                          })
                        }
                        className={`w-full h-full cursor-zoom-in ${
                          currentSlideReport.fitBefore === 'cover'
                            ? 'object-cover'
                            : 'object-contain'
                        }`}
                      />
                    ) : (
                      <span className="text-xs text-slate-400">{deckT.slide.noPhotoText}</span>
                    )}
                  </div>
                  <div className="rounded-lg border border-rose-200 bg-rose-50/50 p-3 flex-1">
                    <p className="font-heading font-bold text-xs text-[#b91c1c] mb-1">
                      {deckT.slide.problemLabel}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-800 whitespace-pre-line leading-relaxed">
                      {currentSlideReport.problem || '-'}
                    </p>
                  </div>
                </div>

                {/* AFTER */}
                <div className="bg-white rounded-xl border border-slate-200 p-3.5 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="bg-[#0e9f6e] text-white font-heading font-bold text-xs sm:text-sm px-3 py-1 rounded-md">
                      {deckT.slide.afterBadge}
                    </span>
                    {currentSlideReport.imgAfter && (
                      <button
                        type="button"
                        onClick={() =>
                          setZoomedImage({
                            src: currentSlideReport.imgAfter,
                            label: deckT.slide.afterBadge,
                          })
                        }
                        className="text-xs font-semibold text-slate-600 hover:text-[#003b73] flex items-center gap-1 cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>{deckT.summary.zoomImage}</span>
                      </button>
                    )}
                  </div>
                  <div className="h-64 rounded-lg border border-slate-200 bg-slate-50 overflow-hidden flex items-center justify-center">
                    {currentSlideReport.imgAfter ? (
                      <img
                        src={currentSlideReport.imgAfter}
                        alt="After"
                        referrerPolicy="no-referrer"
                        onClick={() =>
                          setZoomedImage({
                            src: currentSlideReport.imgAfter,
                            label: deckT.slide.afterBadge,
                          })
                        }
                        className={`w-full h-full cursor-zoom-in ${
                          currentSlideReport.fitAfter === 'cover'
                            ? 'object-cover'
                            : 'object-contain'
                        }`}
                      />
                    ) : (
                      <span className="text-xs text-slate-400">{deckT.slide.noPhotoText}</span>
                    )}
                  </div>
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-3 flex-1">
                    <p className="font-heading font-bold text-xs text-[#047857] mb-1">
                      {deckT.slide.countermeasureLabel}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-800 whitespace-pre-line leading-relaxed">
                      {currentSlideReport.countermeasure || '-'}
                    </p>
                  </div>
                </div>

                {/* IDEA IMPROVE */}
                {(currentSlideReport.showIdeaPanel ||
                  currentSlideReport.imgIdea ||
                  currentSlideReport.ideaPrinciple ||
                  currentSlideReport.ideaNote) && (
                  <div className="bg-white rounded-xl border border-slate-200 p-3.5 flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="bg-[#6d28d9] text-white font-heading font-bold text-xs sm:text-sm px-3 py-1 rounded-md">
                        {deckT.slide.ideaBadge}
                      </span>
                      {currentSlideReport.imgIdea && (
                        <button
                          type="button"
                          onClick={() =>
                            setZoomedImage({
                              src: currentSlideReport.imgIdea || '',
                              label: deckT.slide.ideaBadge,
                            })
                          }
                          className="text-xs font-semibold text-slate-600 hover:text-[#003b73] flex items-center gap-1 cursor-pointer"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>{deckT.summary.zoomImage}</span>
                        </button>
                      )}
                    </div>
                    <div className="h-64 rounded-lg border border-slate-200 bg-slate-50 overflow-hidden flex items-center justify-center">
                      {currentSlideReport.imgIdea ? (
                        <img
                          src={currentSlideReport.imgIdea}
                          alt="Improvement Idea"
                          referrerPolicy="no-referrer"
                          onClick={() =>
                            setZoomedImage({
                              src: currentSlideReport.imgIdea || '',
                              label: deckT.slide.ideaBadge,
                            })
                          }
                          className={`w-full h-full cursor-zoom-in ${
                            currentSlideReport.fitIdea === 'cover'
                              ? 'object-cover'
                              : 'object-contain'
                          }`}
                        />
                      ) : (
                        <span className="text-xs text-slate-400">{deckT.slide.noPhotoText}</span>
                      )}
                    </div>
                    <div className="rounded-lg border border-violet-200 bg-violet-50/50 p-3 flex-1 space-y-1.5">
                      {currentSlideReport.ideaPrinciple && (
                        <p className="text-xs font-heading font-bold text-[#4c1d95]">
                          {deckT.slide.ideaPrincipleLabel} {currentSlideReport.ideaPrinciple}
                        </p>
                      )}
                      {currentSlideReport.ideaSpec && (
                        <p className="text-xs tabular-nums font-semibold text-slate-700">
                          {deckT.slide.ideaSpecLabel} {currentSlideReport.ideaSpec}
                        </p>
                      )}
                      <p className="font-heading font-bold text-xs text-[#5b21b6] pt-0.5">
                        {deckT.slide.ideaSolutionLabel}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-800 whitespace-pre-line leading-relaxed">
                        {currentSlideReport.ideaNote || '-'}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Quantitative KPIs & Result & Wastes & Attachments */}
              <div className="p-4 sm:p-5 bg-white border-t border-slate-200 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
                  <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                    <span className="text-[11px] font-heading font-bold text-[#003b73] block">
                      {deckT.slide.kpiCtLabel}
                    </span>
                    <span className="tabular-nums text-xs sm:text-sm font-bold text-emerald-700">
                      {currentSlideReport.kpiCt || '-'}
                    </span>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                    <span className="text-[11px] font-heading font-bold text-[#003b73] block">
                      {deckT.slide.kpiMotionLabel}
                    </span>
                    <span className="tabular-nums text-xs sm:text-sm font-bold text-blue-700">
                      {currentSlideReport.kpiMotion || '-'}
                    </span>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                    <span className="text-[11px] font-heading font-bold text-[#003b73] block">
                      {deckT.slide.kpiSpaceLabel}
                    </span>
                    <span className="tabular-nums text-xs sm:text-sm font-bold text-indigo-700">
                      {currentSlideReport.kpiSpace || '-'}
                    </span>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                    <span className="text-[11px] font-heading font-bold text-[#003b73] block">
                      {deckT.slide.kpiSafetyLabel}
                    </span>
                    <span className="tabular-nums text-xs sm:text-sm font-bold text-amber-700">
                      {currentSlideReport.kpiSafety || '-'}
                    </span>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                    <span className="text-[11px] font-heading font-bold text-[#003b73] block">
                      {deckT.slide.kpiSavingLabel}
                    </span>
                    <span className="tabular-nums text-xs sm:text-sm font-bold text-violet-700">
                      {currentSlideReport.kpiSaving || '-'}
                    </span>
                  </div>
                </div>

                <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-2">
                  <p className="font-heading font-bold text-xs sm:text-sm text-[#003b73]">
                    {deckT.slide.resultLabel}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-800 whitespace-pre-line leading-relaxed">
                    {currentSlideReport.result || '-'}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200">
                    {(currentSlideReport.categories || []).map((c) => (
                      <span
                        key={c}
                        className="px-2.5 py-0.5 rounded-md bg-[#003b73] text-white text-xs font-semibold"
                      >
                        {localizeSixS(c, deckLang)}
                      </span>
                    ))}
                    {(currentSlideReport.wastes || []).map((w) => (
                      <span
                        key={w}
                        className="px-2.5 py-0.5 rounded-md bg-emerald-100 text-emerald-900 border border-emerald-200 text-xs font-semibold"
                      >
                        {deckT.summary.reducePrefix} {localizeWaste(w, deckLang)}
                      </span>
                    ))}
                  </div>
                </div>

                {(currentSlideReport.attachments || []).length > 0 && (
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="font-heading font-bold text-xs text-slate-600 flex items-center gap-1">
                      <FileText className="w-3.5 h-3.5" />
                      <span>{deckT.summary.attachHeader}</span>
                    </span>
                    {(currentSlideReport.attachments || []).map((att) => (
                      <button
                        key={att.id}
                        type="button"
                        onClick={() => onPreviewAttachment(att)}
                        className="px-3 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-semibold text-slate-800 inline-flex items-center gap-1.5 cursor-pointer transition"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#005aaa]" />
                        <span>{att.name}</span>
                      </button>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200 text-xs font-heading font-semibold text-[#005aaa]">
                  <span>Haier (Thailand) · Industrial Engineering Standard Presentation</span>
                  <span>{deckT.brandLockup}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Image Lightbox inside Presenter */}
          {zoomedImage && (
            <div
              onClick={() => setZoomedImage(null)}
              className="fixed inset-0 z-60 bg-black/90 flex flex-col items-center justify-center p-4"
            >
              <div className="w-full max-w-6xl flex items-center justify-between text-white mb-3">
                <span className="font-heading font-bold text-sm sm:text-base">
                  {zoomedImage.label}
                </span>
                <button
                  type="button"
                  onClick={() => setZoomedImage(null)}
                  className="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{t.summary.backToSlide}</span>
                </button>
              </div>
              <img
                src={zoomedImage.src}
                alt={zoomedImage.label}
                referrerPolicy="no-referrer"
                onClick={(e) => e.stopPropagation()}
                className="max-w-full max-h-[82vh] object-contain rounded-lg bg-white"
              />
            </div>
          )}
        </div>
      )}
    </main>
  );
}
