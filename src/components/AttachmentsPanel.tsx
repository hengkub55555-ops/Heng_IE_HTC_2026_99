import { useRef, useState } from 'react';
import {
  Compass,
  Download,
  Eye,
  FileSpreadsheet,
  FileText,
  Image as ImageIcon,
  Paperclip,
  Plus,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import {
  ATTACHMENT_CATEGORIES,
  AttachmentCategory,
  formatFileSize,
  KaizenAttachment,
} from '../types/kaizen';

interface AttachmentsPanelProps {
  attachments: KaizenAttachment[];
  onAddFiles: (files: FileList | File[]) => void;
  onUpdateCategory: (attachmentId: string, category: AttachmentCategory) => void;
  onRemoveAttachment: (attachmentId: string) => void;
  onPreviewAttachment: (attachment: KaizenAttachment) => void;
}

function getAttachmentIcon(att: KaizenAttachment) {
  switch (att.category) {
    case 'CAD / Drawing':
      return <Compass className="w-4 h-4 text-violet-700" />;
    case 'Time Study / Excel':
      return <FileSpreadsheet className="w-4 h-4 text-emerald-700" />;
    case 'Evidence / Photo':
      return <ImageIcon className="w-4 h-4 text-sky-700" />;
    case 'SOP / WI':
      return <FileText className="w-4 h-4 text-blue-700" />;
    default:
      return <Paperclip className="w-4 h-4 text-slate-600" />;
  }
}

export function AttachmentsPanel({
  attachments,
  onAddFiles,
  onUpdateCategory,
  onRemoveAttachment,
  onPreviewAttachment,
}: AttachmentsPanelProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  return (
    <section className="no-print slide-wrapper mt-4">
      <div className="bg-white rounded-xl border border-slate-300 shadow-sm overflow-hidden">
        {/* Header Bar */}
        <div className="px-4 sm:px-5 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#0f294a] text-white flex items-center justify-center shrink-0">
              <Paperclip className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-heading font-bold text-sm sm:text-base text-slate-900">
                  เอกสารแนบวิศวกรรมประกอบรายงาน (Engineering Attachments)
                </h3>
                <span className="tabular-nums px-2 py-0.5 rounded-full text-xs font-bold bg-slate-200 text-slate-800">
                  {attachments.length} ไฟล์
                </span>
              </div>
              <p className="text-xs text-slate-500">
                แนบไฟล์ CAD/PDF แบบร่าง, Time Study (Excel/CSV), SOP/WI หรือภาพหลักฐานเพิ่มเติมเพื่อเก็บลงเว็บและนำเสนอ
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="whitespace-nowrap shrink-0 px-3.5 py-2 rounded-lg bg-[#0f294a] hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>แนบไฟล์เอกสาร</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept=".pdf,.xlsx,.xls,.csv,.doc,.docx,.ppt,.pptx,.dwg,.dxf,.step,.stp,.txt,.json,image/*"
            className="hidden"
            onChange={(e) => {
              if (e.target.files && e.target.files.length > 0) {
                onAddFiles(e.target.files);
              }
              e.target.value = '';
            }}
          />
        </div>

        {/* Dropzone + File List */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
              onAddFiles(e.dataTransfer.files);
            }
          }}
          className={`p-4 transition ${isDragging ? 'bg-blue-50/70' : 'bg-white'}`}
        >
          {attachments.length === 0 ? (
            <div
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition ${
                isDragging
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-slate-300 bg-slate-50/70 hover:bg-slate-100/70'
              }`}
            >
              <UploadCloud className="w-8 h-8 text-slate-400 mx-auto mb-2" />
              <p className="font-heading font-semibold text-sm text-slate-700">
                คลิกเพื่อเลือกไฟล์ หรือลากไฟล์มาวางที่นี่เพื่อแนบลงเว็บ
              </p>
              <p className="text-xs text-slate-500 mt-1">
                รองรับ PDF, Excel/CSV (Time Study), Word/PowerPoint, แบบร่าง CAD (DWG/DXF) และรูปภาพ (สูงสุด 15 MB/ไฟล์)
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {attachments.map((att) => (
                  <div
                    key={att.id}
                    className="rounded-lg border border-slate-200 bg-slate-50/60 hover:bg-white p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 transition"
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0 mt-0.5">
                        {getAttachmentIcon(att)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p
                          className="font-heading font-semibold text-xs sm:text-sm text-slate-900 truncate"
                          title={att.name}
                        >
                          {att.name}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 mt-1">
                          <select
                            value={att.category}
                            onChange={(e) =>
                              onUpdateCategory(att.id, e.target.value as AttachmentCategory)
                            }
                            aria-label={`หมวดหมู่ไฟล์ ${att.name}`}
                            className="text-[11px] font-semibold text-slate-700 bg-white border border-slate-300 rounded px-1.5 py-0.5 outline-none focus:border-blue-600"
                          >
                            {ATTACHMENT_CATEGORIES.map((cat) => (
                              <option key={cat} value={cat}>
                                {cat}
                              </option>
                            ))}
                          </select>
                          <span className="tabular-nums text-[11px] text-slate-500">
                            {formatFileSize(att.size)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
                      <button
                        type="button"
                        onClick={() => onPreviewAttachment(att)}
                        title="ดูตัวอย่างเอกสาร"
                        className="px-2.5 py-1.5 rounded-md border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold flex items-center gap-1 transition cursor-pointer whitespace-nowrap"
                      >
                        <Eye className="w-3.5 h-3.5 text-blue-600" />
                        <span>เปิดดู</span>
                      </button>
                      <a
                        href={att.dataUrl}
                        download={att.name}
                        title="ดาวน์โหลดไฟล์"
                        className="p-1.5 rounded-md border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 transition"
                      >
                        <Download className="w-3.5 h-3.5 text-emerald-700" />
                      </a>
                      <button
                        type="button"
                        onClick={() => onRemoveAttachment(att.id)}
                        title="ลบไฟล์แนบ"
                        className="p-1.5 rounded-md border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 transition cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div
                onClick={() => fileInputRef.current?.click()}
                className="border border-dashed border-slate-300 rounded-lg py-2 px-3 text-center text-xs text-slate-500 hover:bg-slate-50 cursor-pointer transition"
              >
                + คลิกหรือลากไฟล์มาวางเพื่อแนบเอกสารเพิ่ม
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
