import {
  Archive,
  BarChart3,
  CheckCircle2,
  Clock,
  FileEdit,
  FilePlus2,
  ImageDown,
  Lightbulb,
  Plus,
  Presentation,
  Printer,
  Save,
  Upload,
} from 'lucide-react';
import { AppViewMode, SaveStatusTone } from '../types/kaizen';

interface ToolbarProps {
  viewMode: AppViewMode;
  saveStatusText: string;
  saveStatusTone: SaveStatusTone;
  activeReportId: string | null;
  lineName: string;
  savedCount: number;
  showKpiBar: boolean;
  showIdeaPanel: boolean;
  isSaving: boolean;
  isExporting: boolean;
  onChangeViewMode: (mode: AppViewMode) => void;
  onCreateNew: () => void;
  onSaveReport: () => void;
  onOpenDrawer: () => void;
  onToggleKpiBar: () => void;
  onToggleIdeaPanel: () => void;
  onExportPng: () => void;
  onPrint: () => void;
}

export function Toolbar({
  viewMode,
  saveStatusText,
  saveStatusTone,
  activeReportId,
  lineName,
  savedCount,
  showKpiBar,
  showIdeaPanel,
  isSaving,
  isExporting,
  onChangeViewMode,
  onCreateNew,
  onSaveReport,
  onOpenDrawer,
  onToggleKpiBar,
  onToggleIdeaPanel,
  onExportPng,
  onPrint,
}: ToolbarProps) {
  const pillClasses =
    saveStatusTone === 'saved'
      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
      : saveStatusTone === 'unsaved'
        ? 'bg-amber-50 text-amber-700 border-amber-200'
        : 'bg-sky-50 text-sky-700 border-sky-200';

  const trimmedLine = lineName.trim();

  return (
    <header className="no-print bg-white border-b border-slate-300 sticky top-0 z-40 shadow-sm">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
        {/* Brand & View Mode Switcher */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#0f294a] text-white flex items-center justify-center font-heading font-bold text-lg shadow-sm shrink-0">
            6S
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="font-heading font-bold text-slate-900 text-base sm:text-lg leading-tight">
                6S Kaizen IE Studio
              </h1>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${pillClasses}`}
              >
                {saveStatusTone === 'saved' ? (
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                ) : saveStatusTone === 'unsaved' ? (
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                ) : (
                  <FilePlus2 className="w-3.5 h-3.5 shrink-0" />
                )}
                <span>{saveStatusText}</span>
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              <span
                className={`font-semibold ${activeReportId ? 'text-emerald-700' : 'text-blue-700'}`}
              >
                {activeReportId
                  ? `โหมด: กำลังแก้ไขรายการบันทึก${trimmedLine ? ` (${trimmedLine})` : ''}`
                  : 'โหมด: สร้างรายงานใหม่'}
              </span>
              <span className="hidden xl:inline">
                {' '}
                • คลิกกรอบรูป, ลากวาง, วางภาพ (Ctrl+V) หรือแนบเอกสารวิศวกรรมด้านล่าง
              </span>
            </p>
          </div>

          {/* Segmented Mode Switch */}
          <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 border border-slate-200">
            <button
              type="button"
              onClick={() => onChangeViewMode('editor')}
              className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-heading font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                viewMode === 'editor'
                  ? 'bg-[#0f294a] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileEdit className="w-3.5 h-3.5" />
              <span>แก้ไขสไลด์ &amp; แนบไฟล์</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeViewMode('summary')}
              className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-heading font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                viewMode === 'summary'
                  ? 'bg-[#0f294a] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Presentation className="w-3.5 h-3.5" />
              <span>สรุปผล &amp; นำเสนอ IE</span>
            </button>
          </div>
        </div>

        {/* Toolbar Buttons */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onCreateNew}
            className="whitespace-nowrap shrink-0 px-3 py-2 text-xs sm:text-sm font-semibold rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 transition flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4 text-slate-600" />
            <span>สร้างใหม่</span>
          </button>

          {viewMode === 'editor' && (
            <button
              type="button"
              onClick={onSaveReport}
              disabled={isSaving}
              className="whitespace-nowrap shrink-0 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white shadow-sm transition flex items-center gap-1.5 cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{isSaving ? 'กำลังบันทึก...' : 'บันทึกลงเว็บ'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenDrawer}
            className="whitespace-nowrap shrink-0 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-300 transition flex items-center gap-1.5 cursor-pointer"
          >
            <Archive className="w-4 h-4 text-amber-600" />
            <span>ประวัติที่บันทึก</span>
            <span className="tabular-nums px-2 py-0.5 rounded-full text-xs font-bold bg-amber-600 text-white">
              {savedCount}
            </span>
          </button>

          {viewMode === 'editor' && (
            <>
              <button
                type="button"
                onClick={onToggleIdeaPanel}
                title="แสดง/ซ่อนช่องแนวคิดและผังอ้างอิง (Improvement Idea)"
                className={`whitespace-nowrap shrink-0 px-3 py-2 text-xs sm:text-sm font-medium rounded-lg border transition flex items-center gap-1.5 cursor-pointer ${
                  showIdeaPanel
                    ? 'border-violet-300 bg-violet-50 text-violet-800 hover:bg-violet-100'
                    : 'border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-700'
                }`}
              >
                <Lightbulb className="w-4 h-4 text-violet-600" />
                <span className="hidden md:inline">
                  {showIdeaPanel ? 'ซ่อนผังแนวคิด' : 'แสดงผังแนวคิด'}
                </span>
              </button>

              <button
                type="button"
                onClick={onToggleKpiBar}
                title="แสดง/ซ่อนแถบตัวชี้วัดวิศวกรรมอุตสาหการ (IE KPI)"
                className="whitespace-nowrap shrink-0 px-3 py-2 text-xs sm:text-sm font-medium rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-700 transition flex items-center gap-1.5 cursor-pointer"
              >
                <BarChart3 className="w-4 h-4 text-indigo-600" />
                <span className="hidden md:inline">
                  {showKpiBar ? 'ซ่อนแถบ IE KPI' : 'แสดงแถบ IE KPI'}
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
                <span>{isExporting ? 'กำลังสร้าง PNG...' : 'ส่งออก PNG'}</span>
              </button>

              <button
                type="button"
                onClick={onPrint}
                className="whitespace-nowrap shrink-0 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-[#0f294a] hover:bg-slate-800 text-white shadow-sm transition flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>พิมพ์ / PDF</span>
              </button>
            </>
          )}

          <button
            type="button"
            onClick={onOpenDrawer}
            title="สำรองข้อมูลและกู้คืนไฟล์ JSON"
            className="whitespace-nowrap shrink-0 px-2.5 py-2 text-xs sm:text-sm font-medium rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 transition flex items-center gap-1 cursor-pointer"
          >
            <Upload className="w-4 h-4 text-slate-600" />
            <span className="hidden xl:inline">สำรองข้อมูล JSON</span>
          </button>
        </div>
      </div>
    </header>
  );
}
