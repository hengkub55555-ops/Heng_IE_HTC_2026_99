import { AppLanguage, KaizenReport, KaizenStatus } from '../types/kaizen';

export interface WeeklyBucket {
  weekKey: string;
  isoYear: number;
  isoWeek: number;
  weekStart: Date;
  weekEnd: Date;
  total: number;
  completed: number;
  pending: number;
  proposal: number;
  inProgress: number;
  trial: number;
  completionRate: number;
  lines: string[];
  reports: KaizenReport[];
}

export function isReportCompleted(status?: KaizenStatus): boolean {
  return status === 'มาตรฐานแล้ว (Standardized)';
}

export function parseReportDate(dateStr: string | undefined, fallbackTimestamp: number): Date {
  const raw = (dateStr || '').trim();
  if (raw) {
    // Match YYYY-MM-DD or YYYY/MM/DD
    const isoMatch = raw.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/);
    if (isoMatch) {
      let year = Number(isoMatch[1]);
      const month = Number(isoMatch[2]);
      const day = Number(isoMatch[3]);
      if (year >= 2400) year -= 543;
      if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
        return new Date(year, month - 1, day);
      }
    }

    // Match DD/MM/YYYY or DD-MM-YYYY (handles Thai Buddhist Era years e.g. 2569)
    const dmyMatch = raw.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);
    if (dmyMatch) {
      const day = Number(dmyMatch[1]);
      const month = Number(dmyMatch[2]);
      let year = Number(dmyMatch[3]);
      if (year >= 2400) year -= 543;
      if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
        return new Date(year, month - 1, day);
      }
    }

    const parsed = Date.parse(raw);
    if (!Number.isNaN(parsed)) {
      return new Date(parsed);
    }
  }

  return new Date(fallbackTimestamp || Date.now());
}

export function getIsoWeekInfo(date: Date): {
  weekKey: string;
  isoYear: number;
  isoWeek: number;
  weekStart: Date;
  weekEnd: Date;
} {
  // Normalize to local midnight for clean day arithmetic
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const dayOfWeek = d.getDay() || 7; // Mon=1 .. Sun=7

  const weekStart = new Date(d);
  weekStart.setDate(d.getDate() - (dayOfWeek - 1));

  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekStart.getDate() + 6);

  // Thursday in current week determines ISO week-year
  const thursday = new Date(d);
  thursday.setDate(d.getDate() + (4 - dayOfWeek));
  const isoYear = thursday.getFullYear();
  const yearStart = new Date(isoYear, 0, 1);
  const diffDays = Math.round((thursday.getTime() - yearStart.getTime()) / 86400000);
  const isoWeek = Math.floor(diffDays / 7) + 1;

  const weekKey = `${isoYear}-W${String(isoWeek).padStart(2, '0')}`;
  return { weekKey, isoYear, isoWeek, weekStart, weekEnd };
}

export function formatWeekRange(
  weekStart: Date,
  weekEnd: Date,
  lang: AppLanguage
): string {
  const locale = lang === 'zh' ? 'zh-CN' : lang === 'en' ? 'en-US' : 'th-TH';
  const startStr = weekStart.toLocaleDateString(locale, {
    day: '2-digit',
    month: 'short',
  });
  const endStr = weekEnd.toLocaleDateString(locale, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  return `${startStr} – ${endStr}`;
}

export function aggregateWeeklyReports(
  reports: KaizenReport[],
  sortOrder: 'desc' | 'asc' = 'desc'
): WeeklyBucket[] {
  const map = new Map<string, WeeklyBucket>();

  for (const rep of reports) {
    const dt = parseReportDate(rep.date, rep.updatedAt);
    const info = getIsoWeekInfo(dt);

    let bucket = map.get(info.weekKey);
    if (!bucket) {
      bucket = {
        weekKey: info.weekKey,
        isoYear: info.isoYear,
        isoWeek: info.isoWeek,
        weekStart: info.weekStart,
        weekEnd: info.weekEnd,
        total: 0,
        completed: 0,
        pending: 0,
        proposal: 0,
        inProgress: 0,
        trial: 0,
        completionRate: 0,
        lines: [],
        reports: [],
      };
      map.set(info.weekKey, bucket);
    }

    bucket.total += 1;
    const status = rep.status || 'กำลังดำเนินการ (In Progress)';
    if (status === 'มาตรฐานแล้ว (Standardized)') {
      bucket.completed += 1;
    } else {
      bucket.pending += 1;
      if (status === 'แนวคิด / เสนอแนะ (Proposal)') {
        bucket.proposal += 1;
      } else if (status === 'ทดลองหน้างาน (Trial)') {
        bucket.trial += 1;
      } else {
        bucket.inProgress += 1;
      }
    }

    const lineName = (rep.line || '').trim();
    if (lineName && !bucket.lines.includes(lineName)) {
      bucket.lines.push(lineName);
    }

    bucket.reports.push(rep);
  }

  const buckets = Array.from(map.values()).map((b) => ({
    ...b,
    completionRate: b.total > 0 ? Math.round((b.completed / b.total) * 100) : 0,
    reports: [...b.reports].sort((a, bRep) => (bRep.updatedAt || 0) - (a.updatedAt || 0)),
  }));

  buckets.sort((a, b) => {
    const cmp = a.weekStart.getTime() - b.weekStart.getTime();
    return sortOrder === 'desc' ? -cmp : cmp;
  });

  return buckets;
}
