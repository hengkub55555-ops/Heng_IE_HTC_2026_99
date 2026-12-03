export type ImageSide = 'before' | 'after' | 'idea';

export type FitMode = 'contain' | 'cover';

export type SaveStatusTone = 'ready' | 'saved' | 'unsaved';

export type ToastType = 'success' | 'info' | 'warning';

export interface ToastItem {
  id: string;
  message: string;
  type: ToastType;
}

export interface KaizenReport {
  id: string;
  title: string;
  line: string;
  process: string;
  date: string;
  owner: string;
  problem: string;
  countermeasure: string;
  ideaNote?: string;
  kpiCt: string;
  kpiMotion: string;
  kpiSpace: string;
  kpiSafety: string;
  result: string;
  categories: string[];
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
    line: '',
    process: '',
    date: today,
    owner: '',
    problem: '',
    countermeasure: '',
    ideaNote: '',
    kpiCt: '',
    kpiMotion: '',
    kpiSpace: '',
    kpiSafety: '',
    result: '',
    categories: [],
    showKpiBar: true,
    showIdeaPanel: false,
    imgBefore: '',
    fitBefore: 'contain',
    imgAfter: '',
    fitAfter: 'contain',
    imgIdea: '',
    fitIdea: 'contain',
    updatedAt: Date.now(),
  };
}
