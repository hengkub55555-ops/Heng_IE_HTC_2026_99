import { useMemo, useState } from 'react';
import {
  ArrowUpDown,
  Award,
  CalendarRange,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Download,
  Layers,
  PenSquare,
  Plus,
  Printer,
  Search,
} from 'lucide-react';
import { localizeStatus, Translations } from '../i18n/translations';
import {
  AppLanguage,
  KAIZEN_STATUSES,
  KaizenReport,
  KaizenStatus,
} from '../types/kaizen';
import {
  aggregateWeeklyReports,
  formatWeekRange,
  parseReportDate,
} from '../utils/weeklyUtils';

interface WeeklySummaryViewProps {
  lang: AppLanguage;
  t: Translations;
  reports: KaizenReport[];
  onOpenInEditor: (id: string) => void;
  onUpdateReportStatus: (id: string, nextStatus: KaizenStatus) => void;
  onCreateNew: () => void;
}

function getStatusBadgeClass(status?: KaizenStatus): string {
  switch (status) {
    case 'มาตรฐานแล้ว (Standardized)':
      return 'bg-emerald-50 text-emerald-800 border-emerald-300';
    case 'ทดลองหน้างาน (Trial)':
      return 'bg-sky-50 text-sky-800 border-sky-300';
    case 'แนวคิด / เสนอแนะ (Proposal)':
      return 'bg-violet-50 text-violet-800 border-violet-300';
    default:
      return 'bg-amber-50 text-amber-800 border-amber-300';
  }
}

function escapeCsvCell(val: string | number): string {
  const s = String(val ?? '');
  if (s.includes(',') || s.includes('"') || s.includes('\n')) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export function WeeklySummaryView({
  lang,
  t,
  reports,
  onOpenInEditor,
  onUpdateReportStatus,
  onCreateNew,
}: WeeklySummaryViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [lineFilter, setLineFilter] = useState('');
  const [yearFilter, setYearFilter] = useState('');
  const [onlyPending, setOnlyPending] = useState(false);
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');
  const [expandedWeeks, setExpandedWeeks] = useState<Record<string, boolean>>({});

  const availableLines = useMemo(() => {
    const set = new Set<string>();
    for (const r of reports) {
      const l = (r.line || '').trim();
      if (l) set.add(l);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [reports]);

  const availableYears = useMemo(() => {
    const set = new Set<number>();
    for (const r of reports) {
      const dt = parseReportDate(r.date, r.updatedAt);
      set.add(dt.getFullYear());
    }
    return Array.from(set).sort((a, b) => b - a);
  }, [reports]);

  const filteredReports = useMemo(() => {
    const kw = searchTerm.trim().toLowerCase();
    return reports.filter((item) => {
      const matchLine = !lineFilter || (item.line || '').trim() === lineFilter;
      const dt = parseReportDate(item.date, item.updatedAt);
      const matchYear = !yearFilter || String(dt.getFullYear()) === yearFilter;
      const matchSearch =
        !kw ||
        [
          item.projectTitle || '',
          item.title,
          item.line,
          item.process,
          item.owner,
          item.result,
          item.kpiCt,
        ].some((v) => (v || '').toLowerCase().includes(kw));
      return matchLine && matchYear && matchSearch;
    });
  }, [reports, lineFilter, yearFilter, searchTerm]);

  const weeklyBuckets = useMemo(() => {
    const all = aggregateWeeklyReports(filteredReports, sortOrder);
    return onlyPending ? all.filter((w) => w.pending > 0) : all;
  }, [filteredReports, sortOrder, onlyPending]);

  const totals = useMemo(() => {
    let total = 0;
    let completed = 0;
    let pending = 0;
    let proposal = 0;
    let inProgress = 0;
    let trial = 0;

    for (const w of weeklyBuckets) {
      total += w.total;
      completed += w.completed;
      pending += w.pending;
      proposal += w.proposal;
      inProgress += w.inProgress;
      trial += w.trial;
    }

    const weeksCount = weeklyBuckets.length;
    const avgPerWeek = weeksCount > 0 ? (total / weeksCount).toFixed(1) : '0.0';
    const completionPct = total > 0 ? Math.round((completed / total) * 100) : 0;

    return {
      weeksCount,
      avgPerWeek,
      total,
      completed,
      pending,
      proposal,
      inProgress,
      trial,
      completionPct,
    };
  }, [weeklyBuckets]);

  const chartBuckets = useMemo(() => {
    // Show chronological order (oldest -> newest) up to 12 most recent weeks in chart
    const chrono = [...weeklyBuckets].sort(
      (a, b) => a.weekStart.getTime() - b.weekStart.getTime()
    );
    return chrono.slice(-12);
  }, [weeklyBuckets]);

  const maxChartCases = useMemo(() => {
    return Math.max(1, ...chartBuckets.map((b) => b.total));
  }, [chartBuckets]);

  const toggleWeekExpand = (weekKey: string) => {
    setExpandedWeeks((prev) => ({
      ...prev,
      [weekKey]: !prev[weekKey],
    }));
  };

  const handleExportCsv = () => {
    if (weeklyBuckets.length === 0) return;

    const headers = [
      t.weekly.colWeek,
      t.weekly.colDateRange,
      t.weekly.colTotalCases,
      t.weekly.colCompleted,
      t.weekly.colPendingTotal,
      t.weekly.colProposal,
      t.weekly.colInProgress,
      t.weekly.colTrial,
      t.weekly.colRate,
      t.weekly.colLines,
    ];

    const rows = weeklyBuckets.map((w) => [
      w.weekKey,
      formatWeekRange(w.weekStart, w.weekEnd, lang),
      w.total,
      w.completed,
      w.pending,
      w.proposal,
      w.inProgress,
      w.trial,
      `${w.completionRate}%`,
      w.lines.join(' / ') || '-',
    ]);

    rows.push([
      t.weekly.totalRowLabel,
      '-',
      totals.total,
      totals.completed,
      totals.pending,
      totals.proposal,
      totals.inProgress,
      totals.trial,
      `${totals.completionPct}%`,
      '-',
    ]);

    const csvContent =
      '\uFEFF' +
      [headers, ...rows]
        .map((row) => row.map(escapeCsvCell).join(','))
        .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `IE_Weekly_Kaizen_Summary_${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="flex-1 py-5 px-3 sm:px-6 max-w-[1440px] w-full mx-auto space-y-5">
      {/* Header Banner - Haier Thailand IE */}
      <section className="haier-header-bg text-white rounded-2xl px-5 py-4 sm:px-6 sm:py-5 border border-[#005aaa] border-b-2 border-b-[#00a0e9]/70 shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-sky-200 text-xs font-heading font-semibold">
            <Award className="w-4 h-4 text-[#00a0e9]" />
            <span className="text-white font-bold">Haier Thailand</span>
            <span aria-hidden="true">·</span>
            <span>{t.brandLockup}</span>
            <span aria-hidden="true">·</span>
            <span>{t.weekly.kicker}</span>
          </div>
          <h2 className="font-heading font-bold text-xl sm:text-2xl mt-1 text-balance">
            {t.weekly.title}
          </h2>
          <p className="text-xs sm:text-sm text-sky-100/90 mt-1">{t.weekly.subtitle}</p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={weeklyBuckets.length === 0}
            onClick={handleExportCsv}
            className="whitespace-nowrap px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-heading font-bold text-xs sm:text-sm flex items-center gap-1.5 shadow-sm transition cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>{t.weekly.exportCsvBtn}</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="whitespace-nowrap px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/25 font-heading font-semibold text-xs sm:text-sm flex items-center gap-1.5 transition cursor-pointer"
          >
            <Printer className="w-4 h-4 text-sky-200" />
            <span>{t.weekly.printBtn}</span>
          </button>
          <button
            type="button"
            onClick={onCreateNew}
            className="whitespace-nowrap px-3.5 py-2 rounded-xl bg-[#00a0e9] hover:bg-sky-400 text-[#002855] font-heading font-bold text-xs sm:text-sm flex items-center gap-1.5 shadow-sm transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{t.weekly.newCaseBtn}</span>
          </button>
        </div>
      </section>

      {/* 4-Card Weekly KPI Overview */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center justify-between text-slate-500 text-xs font-heading font-semibold">
            <span>{t.weekly.cardWeeksTitle}</span>
            <CalendarRange className="w-4 h-4 text-[#005aaa]" />
          </div>
          <p className="tabular-nums font-heading font-bold text-2xl text-[#003b73] mt-1.5">
            {totals.weeksCount}{' '}
            <span className="text-sm font-medium text-slate-500">
              {t.weekly.cardWeeksUnit}
            </span>
          </p>
          <p className="tabular-nums text-xs text-slate-500 mt-1">
            {t.weekly.cardWeeksSub(totals.avgPerWeek)}
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center justify-between text-slate-500 text-xs font-heading font-semibold">
            <span>{t.weekly.cardTotalCasesTitle}</span>
            <Layers className="w-4 h-4 text-[#003b73]" />
          </div>
          <p className="tabular-nums font-heading font-bold text-2xl text-slate-900 mt-1.5">
            {totals.total}{' '}
            <span className="text-sm font-medium text-slate-500">
              {t.weekly.cardTotalCasesUnit}
            </span>
          </p>
          <p className="text-xs text-slate-500 mt-1">{t.weekly.cardTotalCasesSub}</p>
        </div>

        <div className="bg-white rounded-xl border border-emerald-200 p-4">
          <div className="flex items-center justify-between text-emerald-700 text-xs font-heading font-semibold">
            <span>{t.weekly.cardCompletedTitle}</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="tabular-nums font-heading font-bold text-2xl text-emerald-700 mt-1.5">
            {totals.completed}{' '}
            <span className="text-sm font-medium text-slate-500">
              {t.weekly.cardCompletedUnit}
            </span>
          </p>
          <p className="tabular-nums text-xs text-emerald-700/80 mt-1 font-medium">
            {t.weekly.cardCompletedSub(totals.completionPct)}
          </p>
        </div>

        <div className="bg-white rounded-xl border border-amber-200 p-4">
          <div className="flex items-center justify-between text-amber-800 text-xs font-heading font-semibold">
            <span>{t.weekly.cardPendingTitle}</span>
            <Clock className="w-4 h-4 text-amber-600" />
          </div>
          <p className="tabular-nums font-heading font-bold text-2xl text-amber-700 mt-1.5">
            {totals.pending}{' '}
            <span className="text-sm font-medium text-slate-500">
              {t.weekly.cardPendingUnit}
            </span>
          </p>
          <p className="tabular-nums text-xs text-slate-600 mt-1">
            {t.weekly.cardPendingSub(totals.proposal, totals.inProgress, totals.trial)}
          </p>
        </div>
      </section>

      {/* Weekly Velocity Visual Bar Chart */}
      {chartBuckets.length > 0 && (
        <section className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <div>
              <h3 className="font-heading font-bold text-sm sm:text-base text-[#003b73]">
                {t.weekly.chartTitle}
              </h3>
              <p className="text-xs text-slate-500">{t.weekly.chartSubtitle}</p>
            </div>
            <div className="flex items-center gap-4 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 text-emerald-800">
                <span className="w-3 h-3 rounded-xs bg-[#0e9f6e] inline-block" />
                {t.weekly.chartCompletedLegend}
              </span>
              <span className="inline-flex items-center gap-1.5 text-amber-800">
                <span className="w-3 h-3 rounded-xs bg-amber-500 inline-block" />
                {t.weekly.chartPendingLegend}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-3 items-end pt-2">
            {chartBuckets.map((b) => {
              const completedH = Math.round((b.completed / maxChartCases) * 112);
              const pendingH = Math.round((b.pending / maxChartCases) * 112);
              return (
                <div
                  key={b.weekKey}
                  className="flex flex-col items-center gap-1.5 bg-slate-50/70 border border-slate-200/80 rounded-lg p-2"
                >
                  <span className="tabular-nums text-[11px] font-heading font-bold text-[#003b73]">
                    {b.total} {t.weekly.casesUnit}
                  </span>
                  <div className="w-full h-28 flex items-end justify-center gap-1">
                    <div className="w-7 flex flex-col-reverse rounded-t-md overflow-hidden bg-slate-200/60">
                      {b.completed > 0 && (
                        <div
                          style={{ height: `${Math.max(8, completedH)}px` }}
                          className="w-full bg-[#0e9f6e] transition-all duration-300"
                          title={`${t.weekly.colCompleted}: ${b.completed}`}
                        />
                      )}
                      {b.pending > 0 && (
                        <div
                          style={{ height: `${Math.max(8, pendingH)}px` }}
                          className="w-full bg-amber-500 transition-all duration-300"
                          title={`${t.weekly.colPendingTotal}: ${b.pending}`}
                        />
                      )}
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="tabular-nums text-[11px] font-heading font-bold text-slate-800">
                      W{String(b.isoWeek).padStart(2, '0')}
                    </p>
                    <p className="tabular-nums text-[10px] text-slate-500">{b.isoYear}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Weekly Summary Table + Filters */}
      <section className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
        {/* Table Toolbar & Filters */}
        <div className="p-4 border-b border-slate-200 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
          <div>
            <h3 className="font-heading font-bold text-base text-[#003b73]">
              {t.weekly.tableTitle}
            </h3>
            <p className="text-xs text-slate-500">{t.weekly.tableSubtitle}</p>
          </div>

          <div className="no-print flex flex-wrap items-center gap-2">
            <div className="relative min-w-[200px] flex-1 sm:flex-initial">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={t.weekly.searchPlaceholder}
                className="w-full pl-9 pr-3 py-1.5 text-xs sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <select
              value={lineFilter}
              onChange={(e) => setLineFilter(e.target.value)}
              aria-label={t.weekly.allLines}
              className="px-3 py-1.5 text-xs sm:text-sm border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="">{t.weekly.allLines}</option>
              {availableLines.map((line) => (
                <option key={line} value={line}>
                  {line}
                </option>
              ))}
            </select>

            <select
              value={yearFilter}
              onChange={(e) => setYearFilter(e.target.value)}
              aria-label={t.weekly.allYears}
              className="px-3 py-1.5 text-xs sm:text-sm border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="">{t.weekly.allYears}</option>
              {availableYears.map((yr) => (
                <option key={yr} value={String(yr)}>
                  {yr}
                </option>
              ))}
            </select>

            <label className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={onlyPending}
                onChange={(e) => setOnlyPending(e.target.checked)}
                className="w-3.5 h-3.5 accent-[#005aaa] cursor-pointer"
              />
              <span>{t.weekly.pendingOnlyLabel}</span>
            </label>

            <button
              type="button"
              onClick={() => setSortOrder((prev) => (prev === 'desc' ? 'asc' : 'desc'))}
              className="whitespace-nowrap px-3 py-1.5 text-xs font-heading font-semibold rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-[#003b73] flex items-center gap-1.5 cursor-pointer"
            >
              <ArrowUpDown className="w-3.5 h-3.5" />
              <span>{sortOrder === 'desc' ? t.weekly.sortNewest : t.weekly.sortOldest}</span>
            </button>
          </div>
        </div>

        {weeklyBuckets.length === 0 ? (
          <div className="p-10 text-center">
            <p className="font-heading font-bold text-slate-700 text-base">
              {t.weekly.emptyTitle}
            </p>
            <p className="text-xs text-slate-500 mt-1">{t.weekly.emptySubtitle}</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#003b73] text-white text-xs font-heading font-bold">
                  <th className="py-3 px-3.5 whitespace-nowrap">{t.weekly.colWeek}</th>
                  <th className="py-3 px-3.5 whitespace-nowrap">{t.weekly.colDateRange}</th>
                  <th className="py-3 px-3 text-center whitespace-nowrap">
                    {t.weekly.colTotalCases}
                  </th>
                  <th className="py-3 px-3 text-center whitespace-nowrap bg-emerald-900/40">
                    {t.weekly.colCompleted}
                  </th>
                  <th className="py-3 px-3 text-center whitespace-nowrap bg-amber-900/40">
                    {t.weekly.colPendingTotal}
                  </th>
                  <th className="py-3 px-2.5 text-center whitespace-nowrap text-sky-200 font-semibold">
                    {t.weekly.colProposal}
                  </th>
                  <th className="py-3 px-2.5 text-center whitespace-nowrap text-sky-200 font-semibold">
                    {t.weekly.colInProgress}
                  </th>
                  <th className="py-3 px-2.5 text-center whitespace-nowrap text-sky-200 font-semibold">
                    {t.weekly.colTrial}
                  </th>
                  <th className="py-3 px-3.5 whitespace-nowrap">{t.weekly.colRate}</th>
                  <th className="py-3 px-3.5">{t.weekly.colLines}</th>
                  <th className="no-print py-3 px-3.5 text-right whitespace-nowrap">
                    {t.weekly.colAction}
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                {weeklyBuckets.map((w, idx) => {
                  const isExpanded =
                    expandedWeeks[w.weekKey] ?? (idx === 0 && weeklyBuckets.length <= 8);

                  return (
                    <FragmentRow
                      key={w.weekKey}
                      bucket={w}
                      lang={lang}
                      t={t}
                      isExpanded={isExpanded}
                      onToggle={() => toggleWeekExpand(w.weekKey)}
                      onOpenInEditor={onOpenInEditor}
                      onUpdateReportStatus={onUpdateReportStatus}
                    />
                  );
                })}
              </tbody>

              <tfoot>
                <tr className="bg-[#f1f6fc] border-t-2 border-[#003b73]/30 font-heading font-bold text-xs sm:text-sm text-[#003b73]">
                  <td className="py-3 px-3.5 whitespace-nowrap">{t.weekly.totalRowLabel}</td>
                  <td className="py-3 px-3.5 tabular-nums text-slate-600">
                    {totals.weeksCount} {t.weekly.cardWeeksUnit}
                  </td>
                  <td className="py-3 px-3 text-center tabular-nums text-slate-900 text-base">
                    {totals.total}
                  </td>
                  <td className="py-3 px-3 text-center tabular-nums text-emerald-700 text-base">
                    {totals.completed}
                  </td>
                  <td className="py-3 px-3 text-center tabular-nums text-amber-700 text-base">
                    {totals.pending}
                  </td>
                  <td className="py-3 px-2.5 text-center tabular-nums text-violet-700">
                    {totals.proposal}
                  </td>
                  <td className="py-3 px-2.5 text-center tabular-nums text-amber-700">
                    {totals.inProgress}
                  </td>
                  <td className="py-3 px-2.5 text-center tabular-nums text-sky-700">
                    {totals.trial}
                  </td>
                  <td className="py-3 px-3.5 tabular-nums">
                    <span className="text-emerald-700 font-bold">{totals.completionPct}%</span>
                  </td>
                  <td className="py-3 px-3.5 text-slate-500 font-normal">
                    {availableLines.length} {t.weekly.colLines}
                  </td>
                  <td className="no-print py-3 px-3.5" />
                </tr>
              </tfoot>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}

interface FragmentRowProps {
  bucket: ReturnType<typeof aggregateWeeklyReports>[number];
  lang: AppLanguage;
  t: Translations;
  isExpanded: boolean;
  onToggle: () => void;
  onOpenInEditor: (id: string) => void;
  onUpdateReportStatus: (id: string, nextStatus: KaizenStatus) => void;
}

function FragmentRow({
  bucket,
  lang,
  t,
  isExpanded,
  onToggle,
  onOpenInEditor,
  onUpdateReportStatus,
}: FragmentRowProps) {
  return (
    <>
      <tr
        onClick={onToggle}
        className={`cursor-pointer transition ${
          isExpanded ? 'bg-sky-50/70' : 'hover:bg-slate-50'
        }`}
      >
        <td className="py-3 px-3.5 whitespace-nowrap">
          <div className="flex items-center gap-2">
            {isExpanded ? (
              <ChevronDown className="w-4 h-4 text-[#005aaa] shrink-0" />
            ) : (
              <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
            )}
            <span className="tabular-nums font-heading font-bold text-[#003b73] bg-sky-100 border border-sky-200 px-2 py-0.5 rounded-md text-xs">
              {bucket.weekKey}
            </span>
          </div>
        </td>

        <td className="py-3 px-3.5 whitespace-nowrap tabular-nums text-xs text-slate-600 font-medium">
          {formatWeekRange(bucket.weekStart, bucket.weekEnd, lang)}
        </td>

        <td className="py-3 px-3 text-center whitespace-nowrap">
          <span className="tabular-nums font-heading font-bold text-slate-900 text-sm">
            {bucket.total}
          </span>
        </td>

        <td className="py-3 px-3 text-center whitespace-nowrap bg-emerald-50/40">
          <span className="tabular-nums inline-flex items-center justify-center min-w-[2rem] px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-200 font-heading font-bold text-xs">
            {bucket.completed}
          </span>
        </td>

        <td className="py-3 px-3 text-center whitespace-nowrap bg-amber-50/40">
          <span
            className={`tabular-nums inline-flex items-center justify-center min-w-[2rem] px-2 py-0.5 rounded-md font-heading font-bold text-xs border ${
              bucket.pending > 0
                ? 'bg-amber-100 text-amber-900 border-amber-300'
                : 'bg-slate-100 text-slate-400 border-slate-200'
            }`}
          >
            {bucket.pending}
          </span>
        </td>

        <td className="py-3 px-2.5 text-center tabular-nums text-xs text-violet-700 font-semibold">
          {bucket.proposal}
        </td>

        <td className="py-3 px-2.5 text-center tabular-nums text-xs text-amber-700 font-semibold">
          {bucket.inProgress}
        </td>

        <td className="py-3 px-2.5 text-center tabular-nums text-xs text-sky-700 font-semibold">
          {bucket.trial}
        </td>

        <td className="py-3 px-3.5 whitespace-nowrap">
          <div className="flex items-center gap-2 min-w-[110px]">
            <div className="flex-1 h-2 rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#0e9f6e] transition-all duration-300"
                style={{ width: `${bucket.completionRate}%` }}
              />
            </div>
            <span className="tabular-nums text-xs font-heading font-bold text-slate-700 w-9 text-right">
              {bucket.completionRate}%
            </span>
          </div>
        </td>

        <td className="py-3 px-3.5 text-xs text-slate-600 max-w-[220px]">
          <span className="line-clamp-1">{bucket.lines.join(', ') || '-'}</span>
        </td>

        <td className="no-print py-3 px-3.5 text-right whitespace-nowrap">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggle();
            }}
            className="px-2.5 py-1 rounded-md border border-sky-200 bg-white hover:bg-sky-50 text-[#003b73] text-xs font-heading font-semibold cursor-pointer transition"
          >
            {isExpanded ? t.weekly.collapseCases : t.weekly.expandCases}
          </button>
        </td>
      </tr>

      {isExpanded && (
        <tr className="bg-slate-50/90">
          <td colSpan={11} className="px-4 sm:px-6 py-3.5 border-t border-sky-200">
            <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-2xs">
              <div className="px-4 py-2 bg-[#f8fbff] border-b border-slate-200 flex items-center justify-between">
                <span className="font-heading font-bold text-xs text-[#003b73]">
                  {t.weekly.drilldownHeader(bucket.weekKey, bucket.total)}
                </span>
                <span className="tabular-nums text-[11px] font-semibold text-slate-500">
                  {formatWeekRange(bucket.weekStart, bucket.weekEnd, lang)}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-100 text-slate-600 text-[11px] font-heading font-bold border-b border-slate-200">
                      <th className="py-2 px-3">#</th>
                      <th className="py-2 px-3">{t.weekly.colProject}</th>
                      <th className="py-2 px-3">{t.weekly.colLineProcess}</th>
                      <th className="py-2 px-3 whitespace-nowrap">{t.weekly.colOwner}</th>
                      <th className="py-2 px-3 whitespace-nowrap">{t.weekly.colDate}</th>
                      <th className="py-2 px-3 whitespace-nowrap">{t.weekly.colStatus}</th>
                      <th className="py-2 px-3">{t.weekly.colKpi}</th>
                      <th className="no-print py-2 px-3 text-right whitespace-nowrap">
                        {t.weekly.colManage}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs">
                    {bucket.reports.map((rep, rIdx) => {
                      const currentStatus =
                        rep.status || 'กำลังดำเนินการ (In Progress)';
                      return (
                        <tr key={rep.id} className="hover:bg-slate-50/80">
                          <td className="py-2.5 px-3 tabular-nums text-slate-400 font-semibold">
                            {rIdx + 1}
                          </td>
                          <td className="py-2.5 px-3 font-heading font-semibold text-slate-900 max-w-[260px]">
                            <span className="line-clamp-2">
                              {rep.projectTitle || rep.title}
                            </span>
                          </td>
                          <td className="py-2.5 px-3 text-slate-700">
                            <span className="font-semibold text-[#003b73]">
                              {rep.line || '-'}
                            </span>
                            {rep.process && (
                              <span className="text-slate-500"> · {rep.process}</span>
                            )}
                          </td>
                          <td className="py-2.5 px-3 text-slate-600 whitespace-nowrap">
                            {rep.owner || '-'}
                          </td>
                          <td className="py-2.5 px-3 tabular-nums text-slate-600 whitespace-nowrap">
                            {rep.date || '-'}
                          </td>
                          <td className="py-2.5 px-3 whitespace-nowrap">
                            <select
                              aria-label={t.weekly.colStatus}
                              value={currentStatus}
                              onChange={(e) =>
                                onUpdateReportStatus(
                                  rep.id,
                                  e.target.value as KaizenStatus
                                )
                              }
                              className={`px-2 py-1 rounded-md border text-[11px] font-heading font-semibold outline-none cursor-pointer ${getStatusBadgeClass(
                                currentStatus
                              )}`}
                            >
                              {KAIZEN_STATUSES.map((st) => (
                                <option
                                  key={st}
                                  value={st}
                                  className="bg-white text-slate-900"
                                >
                                  {localizeStatus(st, lang)}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="py-2.5 px-3 text-slate-700 max-w-[240px]">
                            <span className="line-clamp-2 tabular-nums">
                              {rep.kpiCt || rep.kpiSaving || rep.result || '-'}
                            </span>
                          </td>
                          <td className="no-print py-2.5 px-3 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => onOpenInEditor(rep.id)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-slate-300 bg-white hover:bg-slate-100 text-[#003b73] font-heading font-semibold text-[11px] cursor-pointer transition"
                            >
                              <PenSquare className="w-3 h-3" />
                              <span>{t.weekly.openEditorShort}</span>
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  );
}
