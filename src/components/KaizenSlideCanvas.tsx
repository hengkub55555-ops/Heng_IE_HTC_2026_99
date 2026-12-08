import { useRef, useState } from 'react';
import { AlertCircle, Camera, CheckCircle2, Lightbulb } from 'lucide-react';
import {
  ImageSide,
  KAIZEN_STATUSES,
  KaizenReport,
  KaizenStatus,
  SEVEN_WASTES,
  SIX_S_PILLARS,
} from '../types/kaizen';

interface KaizenSlideCanvasProps {
  report: KaizenReport;
  onFieldChange: <K extends keyof KaizenReport>(field: K, value: KaizenReport[K]) => void;
  onToggleCategory: (pillar: string) => void;
  onToggleWaste: (waste: string) => void;
  onImageFileSelected: (file: File, side: ImageSide) => void;
  onToggleFitMode: (side: ImageSide) => void;
  onClearImage: (side: ImageSide) => void;
  onHoverSide: (side: ImageSide) => void;
}

export function KaizenSlideCanvas({
  report,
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
        ? 'คลิกเพื่อเลือกรูปภาพ (ก่อนปรับปรุง)'
        : side === 'after'
          ? 'คลิกเพื่อเลือกรูปภาพ (หลังปรับปรุง)'
          : 'คลิกเพื่อเลือกรูปภาพ (แนวคิด / ผังอ้างอิง)';

    const altText =
      side === 'before'
        ? 'ภาพก่อนปรับปรุง'
        : side === 'after'
          ? 'ภาพหลังปรับปรุง'
          : 'ภาพแนวคิดและผังอ้างอิง';

    const iconHoverColor =
      side === 'before'
        ? 'group-hover:text-blue-600'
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
            <Camera
              className={`w-12 h-12 mb-2 text-slate-400 transition ${iconHoverColor}`}
              strokeWidth={1.6}
            />
            <span className="font-heading font-semibold text-sm text-slate-600">
              {placeholderText}
            </span>
            <span className="text-xs text-slate-400 mt-1">
              หรือลากไฟล์มาวาง / กด Ctrl+V เพื่อวางภาพ
            </span>
          </div>
        ) : (
          <>
            <img
              src={src}
              alt={altText}
              referrerPolicy="no-referrer"
              className={`w-full h-full ${fit === 'cover' ? 'object-cover' : 'object-contain'}`}
            />
            <div className="no-print absolute top-2 right-2 flex items-center gap-1.5 bg-slate-900/80 backdrop-blur-xs text-white px-2 py-1 rounded-lg shadow">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFitMode(side);
                }}
                className="text-[11px] font-medium px-2 py-0.5 rounded bg-white/15 hover:bg-white/25 transition cursor-pointer whitespace-nowrap"
              >
                {fit === 'cover' ? 'พอดีภาพ (Contain)' : 'เต็มกรอบ (Cover)'}
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onClearImage(side);
                }}
                className="text-[11px] font-medium px-2 py-0.5 rounded bg-rose-600 hover:bg-rose-500 transition cursor-pointer whitespace-nowrap"
              >
                ลบรูป
              </button>
            </div>
          </>
        )}
      </div>
    );
  };

  return (
    <div className="slide-wrapper">
      {/* 16:9 IE KAIZEN REPORT SLIDE CANVAS */}
      <div id="kaizen-slide" className="slide-canvas flex flex-col">
        {/* 1. Navy Header Banner & Metadata Strip */}
        <div className="bg-[#0f294a] px-4 sm:px-6 pt-4 pb-3.5 text-white">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
            <input
              type="text"
              aria-label="หัวข้อรายงาน"
              value={report.title}
              onChange={(e) => onFieldChange('title', e.target.value)}
              placeholder="รายงานการปรับปรุงกิจกรรม 6ส (6S Kaizen Before & After)"
              className="w-full font-heading font-bold text-xl sm:text-2xl lg:text-[26px] tracking-wide text-center sm:text-left outline-none focus:bg-white/10 rounded px-1.5 py-0.5 bg-transparent text-white"
            />
            <div className="flex items-center justify-center sm:justify-end gap-2 shrink-0">
              <select
                aria-label="สถานะโครงการ Kaizen"
                value={report.status || 'กำลังดำเนินการ (In Progress)'}
                onChange={(e) => onFieldChange('status', e.target.value as KaizenStatus)}
                className="text-[11px] font-heading font-semibold text-white bg-white/15 hover:bg-white/20 border border-white/20 rounded-full px-3 py-1 outline-none cursor-pointer"
              >
                {KAIZEN_STATUSES.map((st) => (
                  <option key={st} value={st} className="text-slate-900 bg-white">
                    {st}
                  </option>
                ))}
              </select>
              <span className="no-print hidden lg:inline text-[11px] text-sky-200 bg-white/10 px-2.5 py-1 rounded-full shrink-0">
                IE Standard Visual Kaizen Sheet
              </span>
            </div>
          </div>

          {/* Metadata Fields Strip */}
          <div className="bg-slate-100 text-slate-900 rounded-xl px-3.5 py-2.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5 shadow-inner">
            <div className="lg:col-span-4 flex items-center gap-1.5">
              <label
                htmlFor="input-line"
                className="font-heading font-bold text-xs sm:text-sm text-[#0f294a] whitespace-nowrap"
              >
                ชื่อไลน์การผลิต:
              </label>
              <input
                id="input-line"
                type="text"
                value={report.line}
                onChange={(e) => onFieldChange('line', e.target.value)}
                placeholder="ระบุชื่อไลน์ผลิต..."
                className="w-full bg-transparent border-b border-slate-400 focus:border-blue-600 px-1.5 py-0.5 text-xs sm:text-sm font-semibold text-slate-900 outline-none"
              />
            </div>

            <div className="lg:col-span-3 flex items-center gap-1.5">
              <label
                htmlFor="input-process"
                className="font-heading font-bold text-xs sm:text-sm text-[#0f294a] whitespace-nowrap"
              >
                กระบวนการ:
              </label>
              <input
                id="input-process"
                type="text"
                value={report.process}
                onChange={(e) => onFieldChange('process', e.target.value)}
                placeholder="ระบุสถานี/ขั้นตอน..."
                className="w-full bg-transparent border-b border-slate-400 focus:border-blue-600 px-1.5 py-0.5 text-xs sm:text-sm font-semibold text-slate-900 outline-none"
              />
            </div>

            <div className="lg:col-span-2 flex items-center gap-1.5">
              <label
                htmlFor="input-date"
                className="font-heading font-bold text-xs sm:text-sm text-[#0f294a] whitespace-nowrap"
              >
                วันที่:
              </label>
              <input
                id="input-date"
                type="text"
                value={report.date}
                onChange={(e) => onFieldChange('date', e.target.value)}
                placeholder="วว/ดด/ปปปป"
                className="w-full tabular-nums bg-transparent border-b border-slate-400 focus:border-blue-600 px-1.5 py-0.5 text-xs sm:text-sm font-semibold text-slate-900 outline-none"
              />
            </div>

            <div className="lg:col-span-3 flex items-center gap-1.5">
              <label
                htmlFor="input-owner"
                className="font-heading font-bold text-xs sm:text-sm text-[#0f294a] whitespace-nowrap"
              >
                ผู้ดำเนินการรับผิดชอบ:
              </label>
              <input
                id="input-owner"
                type="text"
                value={report.owner}
                onChange={(e) => onFieldChange('owner', e.target.value)}
                placeholder="ชื่อผู้รับผิดชอบ..."
                className="w-full bg-transparent border-b border-slate-400 focus:border-blue-600 px-1.5 py-0.5 text-xs sm:text-sm font-semibold text-slate-900 outline-none"
              />
            </div>
          </div>
        </div>

        {/* 2. Side-by-Side Comparison Panels (BEFORE vs AFTER + optional IDEA) */}
        <div
          className={`bg-[#0f294a] px-4 sm:px-6 pb-3 grid grid-cols-1 gap-4 ${
            showIdeaPanel ? 'lg:grid-cols-3' : 'lg:grid-cols-2'
          }`}
        >
          {/* LEFT PANEL: BEFORE */}
          <div className="bg-white rounded-xl p-3 sm:p-3.5 flex flex-col shadow-md border border-slate-200 relative">
            <div className="flex justify-center -mt-1 mb-2.5">
              <div className="bg-[#d94e34] text-white font-heading font-bold text-sm sm:text-base px-5 py-1.5 rounded-lg shadow-sm tracking-wide">
                ก่อนปรับปรุง (BEFORE)
              </div>
            </div>

            {renderPhotoDropzone('before')}

            <div className="mt-3 border border-slate-300 rounded-lg p-2.5 bg-rose-50/30 flex-1 flex flex-col">
              <label
                htmlFor="input-problem"
                className="font-heading font-bold text-xs sm:text-sm text-[#b91c1c] mb-1 flex items-center gap-1.5"
              >
                <AlertCircle className="w-4 h-4 text-[#d94e34] shrink-0" />
                <span>ปัญหาที่พบ (Problem):</span>
              </label>
              <textarea
                id="input-problem"
                rows={3}
                value={report.problem}
                onChange={(e) => onFieldChange('problem', e.target.value)}
                placeholder="อธิบายปัญหา ความไม่เป็นระเบียบ ความสูญเปล่า (Waste) หรือจุดเสี่ยงอันตราย..."
                className="w-full flex-1 bg-transparent resize-none text-xs sm:text-sm text-slate-800 leading-relaxed outline-none"
              />
            </div>
          </div>

          {/* MIDDLE/RIGHT PANEL: AFTER */}
          <div className="bg-white rounded-xl p-3 sm:p-3.5 flex flex-col shadow-md border border-slate-200 relative">
            <div className="flex justify-center -mt-1 mb-2.5">
              <div className="bg-[#0e9f6e] text-white font-heading font-bold text-sm sm:text-base px-5 py-1.5 rounded-lg shadow-sm tracking-wide">
                หลังปรับปรุง (AFTER)
              </div>
            </div>

            {renderPhotoDropzone('after')}

            <div className="mt-3 border border-slate-300 rounded-lg p-2.5 bg-emerald-50/30 flex-1 flex flex-col">
              <label
                htmlFor="input-countermeasure"
                className="font-heading font-bold text-xs sm:text-sm text-[#047857] mb-1 flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4 text-[#0e9f6e] shrink-0" />
                <span>แนวทางแก้ไข (Countermeasure):</span>
              </label>
              <textarea
                id="input-countermeasure"
                rows={3}
                value={report.countermeasure}
                onChange={(e) => onFieldChange('countermeasure', e.target.value)}
                placeholder="ระบุวิธีการปรับปรุง เช่น ทำ Shadow Board, ตีเส้นแบ่งพื้นที่, ติดป้าย Visual Control, จัดเรียง FIFO..."
                className="w-full flex-1 bg-transparent resize-none text-xs sm:text-sm text-slate-800 leading-relaxed outline-none"
              />
            </div>
          </div>

          {/* OPTIONAL 3RD PANEL: IMPROVEMENT IDEA */}
          {showIdeaPanel && (
            <div className="bg-white rounded-xl p-3 sm:p-3.5 flex flex-col shadow-md border border-slate-200 relative">
              <div className="flex justify-center -mt-1 mb-2.5">
                <div className="bg-[#6d28d9] text-white font-heading font-bold text-sm sm:text-base px-5 py-1.5 rounded-lg shadow-sm tracking-wide">
                  แนวคิด / ผังอ้างอิง (IDEA)
                </div>
              </div>

              {renderPhotoDropzone('idea')}

              <div className="mt-3 border border-slate-300 rounded-lg p-2.5 bg-violet-50/40 flex-1 flex flex-col">
                <label
                  htmlFor="input-idea-note"
                  className="font-heading font-bold text-xs sm:text-sm text-[#5b21b6] mb-1 flex items-center gap-1.5"
                >
                  <Lightbulb className="w-4 h-4 text-[#6d28d9] shrink-0" />
                  <span>แนวคิดการปรับปรุง / แบบร่าง (Idea):</span>
                </label>
                <textarea
                  id="input-idea-note"
                  rows={3}
                  value={report.ideaNote || ''}
                  onChange={(e) => onFieldChange('ideaNote', e.target.value)}
                  placeholder="ระบุแนวคิดการปรับปรุง แบบร่าง หรือมาตรฐานอ้างอิง..."
                  className="w-full flex-1 bg-transparent resize-none text-xs sm:text-sm text-slate-800 leading-relaxed outline-none"
                />
              </div>
            </div>
          )}
        </div>

        {/* 3. Optional / Toggleable 5-Dimension IE Quantitative KPI Bar */}
        {report.showKpiBar && (
          <div className="bg-[#0f294a] px-4 sm:px-6 pb-3">
            <div className="bg-sky-50 border border-sky-200 rounded-xl px-3.5 py-2.5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
              <div className="bg-white rounded-lg px-2.5 py-1.5 border border-slate-200">
                <label
                  htmlFor="kpi-ct"
                  className="block font-heading font-bold text-[11px] text-[#0f294a]"
                >
                  Cycle Time: ก่อน → หลัง
                </label>
                <input
                  id="kpi-ct"
                  type="text"
                  value={report.kpiCt}
                  onChange={(e) => onFieldChange('kpiCt', e.target.value)}
                  placeholder="เช่น 45s → 30s (-33%)"
                  className="w-full tabular-nums text-xs sm:text-sm font-semibold text-emerald-700 bg-transparent outline-none mt-0.5"
                />
              </div>

              <div className="bg-white rounded-lg px-2.5 py-1.5 border border-slate-200">
                <label
                  htmlFor="kpi-motion"
                  className="block font-heading font-bold text-[11px] text-[#0f294a]"
                >
                  ระยะทางเดิน/หยิบ (เมตร)
                </label>
                <input
                  id="kpi-motion"
                  type="text"
                  value={report.kpiMotion}
                  onChange={(e) => onFieldChange('kpiMotion', e.target.value)}
                  placeholder="เช่น 5.0m → 0.5m (-90%)"
                  className="w-full tabular-nums text-xs sm:text-sm font-semibold text-blue-700 bg-transparent outline-none mt-0.5"
                />
              </div>

              <div className="bg-white rounded-lg px-2.5 py-1.5 border border-slate-200">
                <label
                  htmlFor="kpi-space"
                  className="block font-heading font-bold text-[11px] text-[#0f294a]"
                >
                  พื้นที่ประหยัดได้ (ตร.ม.)
                </label>
                <input
                  id="kpi-space"
                  type="text"
                  value={report.kpiSpace}
                  onChange={(e) => onFieldChange('kpiSpace', e.target.value)}
                  placeholder="เช่น คืนพื้นที่ 2.5 ตร.ม."
                  className="w-full tabular-nums text-xs sm:text-sm font-semibold text-indigo-700 bg-transparent outline-none mt-0.5"
                />
              </div>

              <div className="bg-white rounded-lg px-2.5 py-1.5 border border-slate-200">
                <label
                  htmlFor="kpi-safety"
                  className="block font-heading font-bold text-[11px] text-[#0f294a]"
                >
                  Safety / Ergonomics
                </label>
                <input
                  id="kpi-safety"
                  type="text"
                  value={report.kpiSafety}
                  onChange={(e) => onFieldChange('kpiSafety', e.target.value)}
                  placeholder="เช่น ลดจุดเสี่ยงสะดุด 100%"
                  className="w-full tabular-nums text-xs sm:text-sm font-semibold text-amber-700 bg-transparent outline-none mt-0.5"
                />
              </div>

              <div className="bg-white rounded-lg px-2.5 py-1.5 border border-slate-200">
                <label
                  htmlFor="kpi-saving"
                  className="block font-heading font-bold text-[11px] text-[#0f294a]"
                >
                  Productivity / Cost Saving
                </label>
                <input
                  id="kpi-saving"
                  type="text"
                  value={report.kpiSaving || ''}
                  onChange={(e) => onFieldChange('kpiSaving', e.target.value)}
                  placeholder="เช่น +22% UPH / ประหยัดต้นทุน"
                  className="w-full tabular-nums text-xs sm:text-sm font-semibold text-violet-700 bg-transparent outline-none mt-0.5"
                />
              </div>
            </div>
          </div>
        )}

        {/* 4. Bottom Summary Bar, 6S Pillars & 7 Wastes Eliminated */}
        <div className="bg-slate-200 px-4 sm:px-6 py-3 flex flex-col gap-2.5 border-t border-slate-300">
          <div className="flex flex-col sm:flex-row sm:items-start gap-2">
            <label
              htmlFor="input-result"
              className="font-heading font-bold text-xs sm:text-sm text-[#0f294a] whitespace-nowrap pt-1"
            >
              ผลลัพธ์การเปลี่ยนแปลง / ตัวชี้วัด (Result / KPI Impact):
            </label>
            <textarea
              id="input-result"
              rows={2}
              value={report.result}
              onChange={(e) => onFieldChange('result', e.target.value)}
              placeholder="สรุปผลลัพธ์เชิงปริมาณและคุณภาพที่เกิดขึ้นหลังการปรับปรุง..."
              className="w-full bg-white/80 rounded-lg border border-slate-300 focus:border-blue-600 px-2.5 py-1.5 text-xs sm:text-sm font-medium text-slate-900 resize-none outline-none"
            />
          </div>

          {/* 6S Checkboxes */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-slate-300/80">
            <span className="font-heading font-bold text-xs text-slate-700">
              หมวดหมู่กิจกรรม 6ส (6S Pillars):
            </span>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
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
                      className="w-4 h-4 rounded accent-[#0f294a] cursor-pointer"
                    />
                    <span>{pillar}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* 7 Wastes Eliminated Multi-Dimension Chips */}
          <div className="no-print flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-slate-300/80">
            <span className="font-heading font-bold text-xs text-slate-700">
              ลดความสูญเปล่า 7 ประการ (7 Wastes Eliminated):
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
                        : 'bg-white/90 text-slate-700 border-slate-300 hover:bg-white'
                    }`}
                  >
                    {waste}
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
