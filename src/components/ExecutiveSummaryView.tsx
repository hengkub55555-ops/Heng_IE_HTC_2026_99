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
  Layers,
  Maximize2,
  Paperclip,
  PenSquare,
  Presentation,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  KAIZEN_STATUSES,
  KaizenAttachment,
  KaizenReport,
  SEVEN_WASTES,
  SIX_S_PILLARS,
} from '../types/kaizen';

interface ExecutiveSummaryViewProps {
  reports: KaizenReport[];
  onOpenInEditor: (id: string) => void;
  onPreviewAttachment: (attachment: KaizenAttachment) => void;
  onExportReportPng: (report: KaizenReport) => void;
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

  const filteredReports = useMemo(() => {
    const kw = searchTerm.trim().toLowerCase();
    return reports.filter((item) => {
      const matchText =
        !kw ||
        [
          item.title,
          item.line,
          item.process,
          item.owner,
          item.problem,
          item.countermeasure,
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

  const currentSlideReport =
    presentingIndex !== null && filteredReports[presentingIndex]
      ? filteredReports[presentingIndex]
      : null;

  return (
    <main className="flex-1 py-5 px-3 sm:px-6 max-w-[1440px] w-full mx-auto space-y-5">
      {/* Executive Header Banner */}
      <div className="bg-[#0f294a] text-white rounded-2xl px-5 py-4 sm:px-6 sm:py-5 border border-[#0f294a] shadow-md flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sky-200 text-xs font-heading font-semibold uppercase tracking-wider">
            <Award className="w-4 h-4 text-amber-300" />
            <span>IE Kaizen Portfolio &amp; Executive Presentation</span>
          </div>
          <h2 className="font-heading font-bold text-xl sm:text-2xl mt-1">
            สรุปผลงานการปรับปรุงกิจกรรม 6ส และวิศวกรรมอุตสาหการ (IE Summary)
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            รวบรวมตัวชี้วัดเชิงปริมาณ ความสูญเปล่า 7 ประการ เอกสารวิศวกรรมแนบ และโหมดนำเสนอสไลด์แบบครบมิติ
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={filteredReports.length === 0}
            onClick={() => setPresentingIndex(0)}
            className="whitespace-nowrap px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-50 text-slate-950 font-heading font-bold text-sm flex items-center gap-2 shadow-sm transition cursor-pointer"
          >
            <Presentation className="w-4 h-4" />
            <span>เริ่มนำเสนอเต็มจอ ({filteredReports.length} สไลด์)</span>
          </button>
        </div>
      </div>

      {/* 4-Card Portfolio Metrics Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center justify-between text-slate-500 text-xs font-heading font-semibold">
            <span>โครงการ Kaizen ที่บันทึก</span>
            <Layers className="w-4 h-4 text-[#0f294a]" />
          </div>
          <p className="tabular-nums font-heading font-bold text-2xl text-slate-900 mt-1.5">
            {metrics.total}{' '}
            <span className="text-sm font-medium text-slate-500">รายการ</span>
          </p>
          <p className="tabular-nums text-xs text-slate-500 mt-1">
            ครอบคลุม {metrics.uniqueLines} สายการผลิต / พื้นที่งาน
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center justify-between text-slate-500 text-xs font-heading font-semibold">
            <span>กำหนดเป็นมาตรฐานแล้ว</span>
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
          </div>
          <p className="tabular-nums font-heading font-bold text-2xl text-emerald-700 mt-1.5">
            {metrics.standardizedCount}{' '}
            <span className="text-sm font-medium text-slate-500">
              / {metrics.total} ({metrics.standardizedPct}%)
            </span>
          </p>
          <p className="text-xs text-slate-500 mt-1">
            สถานะ Standardized พร้อมขยายผลหน้างาน
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center justify-between text-slate-500 text-xs font-heading font-semibold">
            <span>มิติการลด 7 Wastes</span>
            <CheckCircle2 className="w-4 h-4 text-blue-600" />
          </div>
          <p className="tabular-nums font-heading font-bold text-2xl text-blue-700 mt-1.5">
            {metrics.wasteCounts.filter((w) => w.count > 0).length}{' '}
            <span className="text-sm font-medium text-slate-500">/ 7 ประเภท</span>
          </p>
          <p className="text-xs text-slate-500 mt-1 truncate">
            เด่นสุด:{' '}
            {metrics.wasteCounts[0]?.count > 0
              ? metrics.wasteCounts[0].name
              : 'ยังไม่ได้ระบุ Waste'}
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="flex items-center justify-between text-slate-500 text-xs font-heading font-semibold">
            <span>เอกสารแนบวิศวกรรม</span>
            <Paperclip className="w-4 h-4 text-violet-600" />
          </div>
          <p className="tabular-nums font-heading font-bold text-2xl text-violet-700 mt-1.5">
            {metrics.totalAttachments}{' '}
            <span className="text-sm font-medium text-slate-500">ไฟล์</span>
          </p>
          <p className="text-xs text-slate-500 mt-1">
            CAD, PDF, Time Study และ SOP ประกอบรายงาน
          </p>
        </div>
      </div>

      {/* 2-Column Dimension Charts: 6S Pillars & 7 Wastes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5">
          <h3 className="font-heading font-bold text-sm sm:text-base text-[#0f294a] mb-3">
            สัดส่วนการปรับปรุงตามเสาหลัก 6ส (6S Pillars Coverage)
          </h3>
          <div className="space-y-2.5">
            {metrics.pillarCounts.map((item) => {
              const pct =
                metrics.total > 0 ? Math.round((item.count / metrics.total) * 100) : 0;
              return (
                <div key={item.name} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700">{item.name}</span>
                    <span className="tabular-nums font-bold text-[#0f294a]">
                      {item.count} โครงการ ({pct}%)
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#0f294a] transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5">
          <h3 className="font-heading font-bold text-sm sm:text-base text-[#0f294a] mb-3">
            ความสูญเปล่า 7 ประการที่ลดได้ (7 Wastes Eliminated)
          </h3>
          <div className="space-y-2.5">
            {metrics.wasteCounts.map((item) => {
              const pct =
                metrics.total > 0 ? Math.round((item.count / metrics.total) * 100) : 0;
              return (
                <div key={item.name} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-700">{item.name}</span>
                    <span className="tabular-nums font-bold text-emerald-700">
                      {item.count} โครงการ ({pct}%)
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
              ตารางสรุปผลงานและเอกสารอ้างอิงทุกโครงการ
            </h3>
            <p className="text-xs text-slate-500">
              คลิก &quot;นำเสนอ&quot; เพื่อเปิดสไลด์แบบเต็มจอ หรือเปิดดูเอกสารวิศวกรรมที่แนบไว้ได้ทันที
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="ค้นหาไลน์, กระบวนการ, KPI..."
                className="w-full pl-9 pr-3 py-1.5 text-xs sm:text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <select
              value={pillarFilter}
              onChange={(e) => setPillarFilter(e.target.value)}
              aria-label="กรองตามหมวด 6ส"
              className="px-3 py-1.5 text-xs sm:text-sm border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="">ทุกหมวดหมู่ 6ส</option>
              {SIX_S_PILLARS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="กรองตามสถานะ"
              className="px-3 py-1.5 text-xs sm:text-sm border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 outline-none"
            >
              <option value="">ทุกสถานะโครงการ</option>
              {KAIZEN_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
        </div>

        {filteredReports.length === 0 ? (
          <div className="p-10 text-center">
            <p className="font-heading font-bold text-slate-700 text-base">
              ไม่พบรายการโครงการตามเงื่อนไขที่กรอง
            </p>
            <p className="text-xs text-slate-500 mt-1">
              ลองล้างตัวกรองหรือกลับไปสร้างและบันทึกรายงานใหม่ในโหมดแก้ไข
            </p>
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
                          ไม่มีรูป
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
                          ไม่มีรูป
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
                        {item.line || 'ไม่ระบุไลน์การผลิต'} — {item.process || 'ไม่ระบุกระบวนการ'}
                      </h4>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${getStatusBadgeStyle(
                          item.status
                        )}`}
                      >
                        {item.status || 'กำลังดำเนินการ (In Progress)'}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600">
                      <strong className="text-slate-800">{item.title}</strong> • ผู้รับผิดชอบ:{' '}
                      <strong className="text-slate-800">{item.owner || '-'}</strong> • วันที่:{' '}
                      <span className="tabular-nums">{item.date || '-'}</span>
                    </p>

                    <p className="text-xs sm:text-sm text-slate-700 line-clamp-2">
                      {item.result || item.countermeasure || item.problem || '-'}
                    </p>

                    {/* Quantitative KPI Pills + 6S + Attachments */}
                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      {item.kpiCt && (
                        <span className="tabular-nums px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-semibold">
                          CT: {item.kpiCt}
                        </span>
                      )}
                      {item.kpiMotion && (
                        <span className="tabular-nums px-2 py-0.5 rounded-md bg-sky-50 text-sky-800 border border-sky-200 text-[11px] font-semibold">
                          ระยะทาง: {item.kpiMotion}
                        </span>
                      )}
                      {item.kpiSaving && (
                        <span className="tabular-nums px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-800 border border-indigo-200 text-[11px] font-semibold">
                          ผลลัพธ์หลัก: {item.kpiSaving}
                        </span>
                      )}
                      {(item.categories || []).map((cat) => (
                        <span
                          key={cat}
                          className="px-2 py-0.5 rounded-md bg-slate-100 text-[#0f294a] border border-slate-200 text-[11px] font-semibold"
                        >
                          {cat}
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
                      className="whitespace-nowrap px-3.5 py-2 rounded-lg bg-[#0f294a] hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
                    >
                      <Presentation className="w-3.5 h-3.5 text-emerald-400" />
                      <span>นำเสนอสไลด์นี้</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenInEditor(item.id)}
                      className="whitespace-nowrap px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
                    >
                      <PenSquare className="w-3.5 h-3.5 text-blue-600" />
                      <span>เปิดแก้ไข / แนบไฟล์</span>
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
          <div className="px-4 sm:px-6 py-3 bg-[#0f294a] border-b border-white/10 text-white flex flex-wrap items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <span className="tabular-nums px-2.5 py-1 rounded-lg bg-white/15 font-heading font-bold text-xs sm:text-sm shrink-0">
                สไลด์ {presentingIndex + 1} / {filteredReports.length}
              </span>
              <div className="min-w-0">
                <h3 className="font-heading font-bold text-sm sm:text-base truncate">
                  {currentSlideReport.title}
                </h3>
                <p className="text-xs text-sky-200 truncate">
                  {currentSlideReport.line || '-'} • {currentSlideReport.process || '-'} •{' '}
                  {currentSlideReport.owner || '-'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                disabled={presentingIndex <= 0}
                onClick={() => setPresentingIndex((i) => (i !== null ? Math.max(0, i - 1) : 0))}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-35 text-white text-xs font-semibold flex items-center gap-1 transition cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>ก่อนหน้า</span>
              </button>
              <button
                type="button"
                disabled={presentingIndex >= filteredReports.length - 1}
                onClick={() =>
                  setPresentingIndex((i) =>
                    i !== null ? Math.min(filteredReports.length - 1, i + 1) : 0
                  )
                }
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-35 text-white text-xs font-semibold flex items-center gap-1 transition cursor-pointer"
              >
                <span>ถัดไป</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onExportReportPng(currentSlideReport)}
                className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition cursor-pointer"
              >
                ส่งออก PNG
              </button>
              <button
                type="button"
                onClick={() => setPresentingIndex(null)}
                className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold flex items-center gap-1 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
                <span>ปิดนำเสนอ</span>
              </button>
            </div>
          </div>

          {/* Slide Body */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            <div className="max-w-7xl mx-auto bg-white rounded-2xl overflow-hidden shadow-2xl border border-slate-700 flex flex-col">
              {/* Slide Banner */}
              <div className="bg-[#0f294a] text-white px-5 py-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-heading font-bold text-xl sm:text-2xl">
                    {currentSlideReport.title}
                  </h2>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs sm:text-sm text-sky-100 mt-1.5">
                    <span>
                      ไลน์ผลิต: <strong>{currentSlideReport.line || '-'}</strong>
                    </span>
                    <span>
                      กระบวนการ: <strong>{currentSlideReport.process || '-'}</strong>
                    </span>
                    <span className="tabular-nums">
                      วันที่: <strong>{currentSlideReport.date || '-'}</strong>
                    </span>
                    <span>
                      ผู้รับผิดชอบ: <strong>{currentSlideReport.owner || '-'}</strong>
                    </span>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusBadgeStyle(
                    currentSlideReport.status
                  )}`}
                >
                  {currentSlideReport.status || 'กำลังดำเนินการ (In Progress)'}
                </span>
              </div>

              {/* Visual Panels */}
              <div
                className={`p-4 sm:p-5 bg-slate-100 grid grid-cols-1 gap-4 ${
                  currentSlideReport.showIdeaPanel || currentSlideReport.imgIdea
                    ? 'lg:grid-cols-3'
                    : 'lg:grid-cols-2'
                }`}
              >
                {/* BEFORE */}
                <div className="bg-white rounded-xl border border-slate-200 p-3.5 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="bg-[#d94e34] text-white font-heading font-bold text-xs sm:text-sm px-3 py-1 rounded-md">
                      ก่อนปรับปรุง (BEFORE)
                    </span>
                    {currentSlideReport.imgBefore && (
                      <button
                        type="button"
                        onClick={() =>
                          setZoomedImage({
                            src: currentSlideReport.imgBefore,
                            label: 'ก่อนปรับปรุง (BEFORE)',
                          })
                        }
                        className="text-xs font-semibold text-slate-600 hover:text-[#0f294a] flex items-center gap-1 cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>ขยายภาพ</span>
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
                            label: 'ก่อนปรับปรุง (BEFORE)',
                          })
                        }
                        className={`w-full h-full cursor-zoom-in ${
                          currentSlideReport.fitBefore === 'cover'
                            ? 'object-cover'
                            : 'object-contain'
                        }`}
                      />
                    ) : (
                      <span className="text-xs text-slate-400">ไม่มีรูปภาพ</span>
                    )}
                  </div>
                  <div className="rounded-lg border border-rose-200 bg-rose-50/50 p-3 flex-1">
                    <p className="font-heading font-bold text-xs text-[#b91c1c] mb-1">
                      ปัญหาที่พบ (Problem)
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
                      หลังปรับปรุง (AFTER)
                    </span>
                    {currentSlideReport.imgAfter && (
                      <button
                        type="button"
                        onClick={() =>
                          setZoomedImage({
                            src: currentSlideReport.imgAfter,
                            label: 'หลังปรับปรุง (AFTER)',
                          })
                        }
                        className="text-xs font-semibold text-slate-600 hover:text-[#0f294a] flex items-center gap-1 cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>ขยายภาพ</span>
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
                            label: 'หลังปรับปรุง (AFTER)',
                          })
                        }
                        className={`w-full h-full cursor-zoom-in ${
                          currentSlideReport.fitAfter === 'cover'
                            ? 'object-cover'
                            : 'object-contain'
                        }`}
                      />
                    ) : (
                      <span className="text-xs text-slate-400">ไม่มีรูปภาพ</span>
                    )}
                  </div>
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-3 flex-1">
                    <p className="font-heading font-bold text-xs text-[#047857] mb-1">
                      แนวทางแก้ไข (Countermeasure)
                    </p>
                    <p className="text-xs sm:text-sm text-slate-800 whitespace-pre-line leading-relaxed">
                      {currentSlideReport.countermeasure || '-'}
                    </p>
                  </div>
                </div>

                {/* IDEA */}
                {(currentSlideReport.showIdeaPanel || currentSlideReport.imgIdea) && (
                  <div className="bg-white rounded-xl border border-slate-200 p-3.5 flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="bg-[#6d28d9] text-white font-heading font-bold text-xs sm:text-sm px-3 py-1 rounded-md">
                        แนวคิด / ผังอ้างอิง (IDEA)
                      </span>
                      {currentSlideReport.imgIdea && (
                        <button
                          type="button"
                          onClick={() =>
                            setZoomedImage({
                              src: currentSlideReport.imgIdea || '',
                              label: 'แนวคิด / ผังอ้างอิง (IDEA)',
                            })
                          }
                          className="text-xs font-semibold text-slate-600 hover:text-[#0f294a] flex items-center gap-1 cursor-pointer"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>ขยายภาพ</span>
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
                              label: 'แนวคิด / ผังอ้างอิง (IDEA)',
                            })
                          }
                          className={`w-full h-full cursor-zoom-in ${
                            currentSlideReport.fitIdea === 'cover'
                              ? 'object-cover'
                              : 'object-contain'
                          }`}
                        />
                      ) : (
                        <span className="text-xs text-slate-400">ไม่มีรูปภาพ</span>
                      )}
                    </div>
                    <div className="rounded-lg border border-violet-200 bg-violet-50/50 p-3 flex-1">
                      <p className="font-heading font-bold text-xs text-[#5b21b6] mb-1">
                        แนวคิดการปรับปรุง / แบบร่าง (Idea)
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
                    <span className="text-[11px] font-heading font-bold text-[#0f294a] block">
                      Cycle Time
                    </span>
                    <span className="tabular-nums text-xs sm:text-sm font-bold text-emerald-700">
                      {currentSlideReport.kpiCt || '-'}
                    </span>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                    <span className="text-[11px] font-heading font-bold text-[#0f294a] block">
                      ระยะทางเดิน/หยิบ
                    </span>
                    <span className="tabular-nums text-xs sm:text-sm font-bold text-blue-700">
                      {currentSlideReport.kpiMotion || '-'}
                    </span>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                    <span className="text-[11px] font-heading font-bold text-[#0f294a] block">
                      พื้นที่ประหยัดได้
                    </span>
                    <span className="tabular-nums text-xs sm:text-sm font-bold text-indigo-700">
                      {currentSlideReport.kpiSpace || '-'}
                    </span>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                    <span className="text-[11px] font-heading font-bold text-[#0f294a] block">
                      Safety / Ergonomics
                    </span>
                    <span className="tabular-nums text-xs sm:text-sm font-bold text-amber-700">
                      {currentSlideReport.kpiSafety || '-'}
                    </span>
                  </div>
                  <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                    <span className="text-[11px] font-heading font-bold text-[#0f294a] block">
                      Productivity / Cost Saving
                    </span>
                    <span className="tabular-nums text-xs sm:text-sm font-bold text-violet-700">
                      {currentSlideReport.kpiSaving || '-'}
                    </span>
                  </div>
                </div>

                <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-2">
                  <p className="font-heading font-bold text-xs sm:text-sm text-[#0f294a]">
                    ผลลัพธ์การเปลี่ยนแปลง / ตัวชี้วัด (Result &amp; KPI Impact)
                  </p>
                  <p className="text-xs sm:text-sm text-slate-800 whitespace-pre-line leading-relaxed">
                    {currentSlideReport.result || '-'}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200">
                    {(currentSlideReport.categories || []).map((c) => (
                      <span
                        key={c}
                        className="px-2.5 py-0.5 rounded-md bg-[#0f294a] text-white text-xs font-semibold"
                      >
                        {c}
                      </span>
                    ))}
                    {(currentSlideReport.wastes || []).map((w) => (
                      <span
                        key={w}
                        className="px-2.5 py-0.5 rounded-md bg-emerald-100 text-emerald-900 border border-emerald-200 text-xs font-semibold"
                      >
                        ลด {w}
                      </span>
                    ))}
                  </div>
                </div>

                {(currentSlideReport.attachments || []).length > 0 && (
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="font-heading font-bold text-xs text-slate-600 flex items-center gap-1">
                      <FileText className="w-3.5 h-3.5" />
                      <span>เอกสารแนบประกอบการนำเสนอ:</span>
                    </span>
                    {(currentSlideReport.attachments || []).map((att) => (
                      <button
                        key={att.id}
                        type="button"
                        onClick={() => onPreviewAttachment(att)}
                        className="px-3 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-xs font-semibold text-slate-800 inline-flex items-center gap-1.5 cursor-pointer transition"
                      >
                        <Eye className="w-3.5 h-3.5 text-blue-600" />
                        <span>{att.name}</span>
                      </button>
                    ))}
                  </div>
                )}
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
                  <span>กลับสู่สไลด์</span>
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
