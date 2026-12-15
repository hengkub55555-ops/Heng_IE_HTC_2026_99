export type ImageSide = 'before' | 'after' | 'idea';

export type FitMode = 'contain' | 'cover';

export type SaveStatusTone = 'ready' | 'saved' | 'unsaved';

export type ToastType = 'success' | 'info' | 'warning';

export type AppLanguage = 'th' | 'zh' | 'en';

export type AppViewMode = 'editor' | 'summary' | 'weekly' | 'showcase';

export type KaizenStatus =
  | 'แนวคิด / เสนอแนะ (Proposal)'
  | 'กำลังดำเนินการ (In Progress)'
  | 'ทดลองหน้างาน (Trial)'
  | 'มาตรฐานแล้ว (Standardized)';

export type AttachmentCategory =
  | 'CAD / Drawing'
  | 'SOP / WI'
  | 'Time Study / Excel'
  | 'Evidence / Photo'
  | 'Other';

export interface KaizenAttachment {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  category: AttachmentCategory;
  dataUrl: string;
  addedAt: number;
}

export interface ToastItem {
  id: string;
  message: string;
  type: ToastType;
}

export interface KaizenReport {
  id: string;
  title: string;
  projectTitle?: string;
  line: string;
  process: string;
  date: string;
  owner: string;
  status?: KaizenStatus;
  problem: string;
  countermeasure: string;
  ideaPrinciple?: string;
  ideaSpec?: string;
  ideaNote?: string;
  kpiCt: string;
  kpiMotion: string;
  kpiSpace: string;
  kpiSafety: string;
  kpiSaving?: string;
  result: string;
  categories: string[];
  wastes?: string[];
  attachments?: KaizenAttachment[];
  showKpiBar: boolean;
  showIdeaPanel?: boolean;
  imgBefore: string;
  fitBefore: FitMode;
  imgAfter: string;
  fitAfter: FitMode;
  imgIdea?: string;
  fitIdea?: FitMode;
  updatedAt: number;
}

export interface KaizenDraft extends KaizenReport {
  activeReportId: string | null;
}

export const DEFAULT_SLIDE_TITLE = 'รายงานการปรับปรุงกิจกรรม 6ส (6S Kaizen Before & After)';

export const SIX_S_PILLARS: readonly string[] = [
  'สะสาง (Seiri)',
  'สะดวก (Seiton)',
  'สะอาด (Seiso)',
  'สุขลักษณะ (Seiketsu)',
  'สร้างนิสัย (Shitsuke)',
  'ปลอดภัย (Safety)',
] as const;

export const SEVEN_WASTES: readonly string[] = [
  'Motion (เคลื่อนไหวเกินจำเป็น)',
  'Waiting (รอคอย)',
  'Transportation (ขนย้าย)',
  'Inventory (สต็อกเกิน)',
  'Overproduction (ผลิตเกิน)',
  'Over-processing (ขั้นตอนซ้ำซ้อน)',
  'Defects (ของเสีย/ชำรุด)',
] as const;

export const ENGINEERING_PRINCIPLES: readonly string[] = [
  'ECRS: Eliminate (กำจัดความสูญเปล่า)',
  'ECRS: Combine (รวมขั้นตอนงาน)',
  'ECRS: Rearrange (จัดลำดับ/ผังงานใหม่)',
  'ECRS: Simplify (ทำให้ง่าย/ลดแรงงาน)',
  'Gravity Flow / FIFO Automation',
  'Poka-Yoke (ป้องกันความผิดพลาด)',
  'Ergonomics & Motion Economy',
  'Visual Control / Shadow Board',
] as const;

export const KAIZEN_STATUSES: readonly KaizenStatus[] = [
  'แนวคิด / เสนอแนะ (Proposal)',
  'กำลังดำเนินการ (In Progress)',
  'ทดลองหน้างาน (Trial)',
  'มาตรฐานแล้ว (Standardized)',
] as const;

export const ATTACHMENT_CATEGORIES: readonly AttachmentCategory[] = [
  'CAD / Drawing',
  'SOP / WI',
  'Time Study / Excel',
  'Evidence / Photo',
  'Other',
] as const;

export function detectAttachmentCategory(fileName: string, mimeType: string): AttachmentCategory {
  const lower = fileName.toLowerCase();
  if (
    lower.endsWith('.dwg') ||
    lower.endsWith('.dxf') ||
    lower.endsWith('.step') ||
    lower.endsWith('.stp') ||
    lower.endsWith('.pdf')
  ) {
    if (lower.includes('sop') || lower.includes('wi') || lower.includes('opl')) {
      return 'SOP / WI';
    }
    return 'CAD / Drawing';
  }
  if (
    lower.endsWith('.xlsx') ||
    lower.endsWith('.xls') ||
    lower.endsWith('.csv') ||
    mimeType.includes('spreadsheet') ||
    mimeType.includes('excel')
  ) {
    return 'Time Study / Excel';
  }
  if (
    lower.endsWith('.doc') ||
    lower.endsWith('.docx') ||
    lower.endsWith('.ppt') ||
    lower.endsWith('.pptx')
  ) {
    return 'SOP / WI';
  }
  if (mimeType.startsWith('image/')) {
    return 'Evidence / Photo';
  }
  return 'Other';
}

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function createEmptyReport(dateStr?: string): KaizenReport {
  const today =
    dateStr ??
    new Date().toLocaleDateString('th-TH', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });

  return {
    id: `kaizen_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    title: DEFAULT_SLIDE_TITLE,
    projectTitle: '',
    line: '',
    process: '',
    date: today,
    owner: '',
    status: 'กำลังดำเนินการ (In Progress)',
    problem: '',
    countermeasure: '',
    ideaPrinciple: '',
    ideaSpec: '',
    ideaNote: '',
    kpiCt: '',
    kpiMotion: '',
    kpiSpace: '',
    kpiSafety: '',
    kpiSaving: '',
    result: '',
    categories: [],
    wastes: [],
    attachments: [],
    showKpiBar: true,
    showIdeaPanel: true,
    imgBefore: '',
    fitBefore: 'contain',
    imgAfter: '',
    fitAfter: 'contain',
    imgIdea: '',
    fitIdea: 'contain',
    updatedAt: Date.now(),
  };
}
