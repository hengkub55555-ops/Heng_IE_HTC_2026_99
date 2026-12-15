import { AppLanguage, KaizenReport } from '../types/kaizen';

export const TRANSLATABLE_REPORT_FIELDS = [
  'title',
  'projectTitle',
  'line',
  'process',
  'owner',
  'problem',
  'countermeasure',
  'ideaPrinciple',
  'ideaSpec',
  'ideaNote',
  'kpiCt',
  'kpiMotion',
  'kpiSpace',
  'kpiSafety',
  'kpiSaving',
  'result',
] as const;

export type TranslatableFieldKey = (typeof TRANSLATABLE_REPORT_FIELDS)[number];

export function extractTranslatableFields(
  report: KaizenReport
): Partial<Record<TranslatableFieldKey, string>> {
  const fields: Partial<Record<TranslatableFieldKey, string>> = {};
  for (const key of TRANSLATABLE_REPORT_FIELDS) {
    const val = report[key];
    if (typeof val === 'string' && val.trim().length > 0) {
      fields[key] = val;
    }
  }
  return fields;
}

export async function translateKaizenReportFields(
  report: KaizenReport,
  targetLang: AppLanguage
): Promise<{ report: KaizenReport; translatedCount: number }> {
  const fields = extractTranslatableFields(report);
  const keys = Object.keys(fields);
  if (keys.length === 0) {
    return { report, translatedCount: 0 };
  }

  const response = await fetch('/api/translate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      targetLang,
      fields,
    }),
  });

  const payload = (await response.json().catch(() => ({}))) as {
    translations?: Record<string, string>;
    error?: string;
  };

  if (!response.ok) {
    throw new Error(payload.error || `Translation failed (${response.status})`);
  }

  const translatedMap = payload.translations || {};
  const nextReport: KaizenReport = { ...report };
  let translatedCount = 0;

  for (const key of TRANSLATABLE_REPORT_FIELDS) {
    const translatedVal = translatedMap[key];
    if (typeof translatedVal === 'string' && translatedVal.trim().length > 0) {
      nextReport[key] = translatedVal;
      translatedCount++;
    }
  }

  return { report: nextReport, translatedCount };
}
