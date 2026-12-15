import { useCallback, useEffect, useRef, useState } from 'react';
import { AttachmentPreviewModal } from './components/AttachmentPreviewModal';
import { AttachmentsPanel } from './components/AttachmentsPanel';
import { DeleteConfirmModal } from './components/DeleteConfirmModal';
import { ExecutiveSummaryView } from './components/ExecutiveSummaryView';
import { FactoryShowcaseView } from './components/FactoryShowcaseView';
import { KaizenSlideCanvas } from './components/KaizenSlideCanvas';
import { SavedReportsDrawer } from './components/SavedReportsDrawer';
import { ToastContainer } from './components/ToastContainer';
import { Toolbar } from './components/Toolbar';
import { WeeklySummaryView } from './components/WeeklySummaryView';
import { TRANSLATIONS } from './i18n/translations';
import {
  AppLanguage,
  AppViewMode,
  AttachmentCategory,
  createEmptyReport,
  DEFAULT_SLIDE_TITLE,
  detectAttachmentCategory,
  ImageSide,
  KaizenAttachment,
  KaizenReport,
  KaizenStatus,
  SaveStatusTone,
  ToastItem,
  ToastType,
} from './types/kaizen';
import { exportSlideToPng } from './utils/exportPng';
import {
  compressImageDataUrl,
  getLineAPuFoamReport,
  getSeedSampleReports,
  LINE_A_PU_FOAM_REPORT_ID,
  readFileAsDataUrl,
} from './utils/imageUtils';
import {
  dbDelete,
  dbGetAll,
  dbPut,
  loadWorkingDraft,
  saveWorkingDraft,
} from './utils/storage';
import {
  extractTranslatableFields,
  translateKaizenReportFields,
} from './utils/translateReport';

const SEED_V2_KEY = 'ie_6s_kaizen_seeded_line_a_pu_foam_v1';
const LANG_STORAGE_KEY = 'ie_6s_kaizen_lang_v1';
const MAX_ATTACHMENT_BYTES = 15 * 1024 * 1024; // 15 MB per file

function loadSavedLanguage(): AppLanguage {
  try {
    const raw = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (raw === 'th' || raw === 'zh' || raw === 'en') {
      return raw;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'th';
}

const SEED_PROJECT_TITLES: Record<string, string> = {
  sample_kaizen_01: 'จัดทำ Shadow Board 30° และติดตั้งรางแขวน Tool Balancer เหนือศีรษะ (ST-04)',
  sample_kaizen_02: 'ติดตั้ง Gravity Flow Rack 10° และป้ายสี Min-Max Kanban ข้างไลน์ (ST-01)',
};

function normalizeReport(r: KaizenReport): KaizenReport {
  const isLineAPuFoam = r.id === LINE_A_PU_FOAM_REPORT_ID;
  const lineADefault = isLineAPuFoam ? getLineAPuFoamReport() : null;

  return {
    ...createEmptyReport(r.date),
    ...r,
    title: r.title || DEFAULT_SLIDE_TITLE,
    projectTitle:
      r.projectTitle ??
      (lineADefault ? lineADefault.projectTitle : SEED_PROJECT_TITLES[r.id] || ''),
    status: r.status || 'มาตรฐานแล้ว (Standardized)',
    ideaPrinciple:
      r.ideaPrinciple ?? (lineADefault ? lineADefault.ideaPrinciple : ''),
    ideaSpec: r.ideaSpec ?? (lineADefault ? lineADefault.ideaSpec : ''),
    categories: Array.isArray(r.categories) ? r.categories : [],
    wastes: Array.isArray(r.wastes) ? r.wastes : [],
    attachments: Array.isArray(r.attachments) ? r.attachments : [],
    showKpiBar: typeof r.showKpiBar === 'boolean' ? r.showKpiBar : true,
    showIdeaPanel:
      typeof r.showIdeaPanel === 'boolean' ? r.showIdeaPanel : true,
    fitBefore: r.fitBefore || 'contain',
    fitAfter: r.fitAfter || 'contain',
    fitIdea: r.fitIdea || 'contain',
  };
}

export default function App() {
  const [lang, setLang] = useState<AppLanguage>(() => loadSavedLanguage());
  const t = TRANSLATIONS[lang];
  const tRef = useRef(t);
  tRef.current = t;

  const [viewMode, setViewMode] = useState<AppViewMode>('editor');
  const [reports, setReports] = useState<KaizenReport[]>([]);
  const [activeReportId, setActiveReportId] = useState<string | null>(null);
  const [formReport, setFormReport] = useState<KaizenReport>(() => createEmptyReport());

  const [saveStatusKey, setSaveStatusKey] = useState<
    'ready' | 'unsaved' | 'savedAt' | 'loaded' | 'loadedLineA' | 'readyNew'
  >('ready');
  const [savedTimeStr, setSavedTimeStr] = useState('');
  const [saveStatusTone, setSaveStatusTone] = useState<SaveStatusTone>('ready');

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [pendingDeleteTarget, setPendingDeleteTarget] = useState<KaizenReport | null>(null);
  const [previewAttachment, setPreviewAttachment] = useState<KaizenAttachment | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const [preTranslateSnapshot, setPreTranslateSnapshot] = useState<{
    report: KaizenReport;
    lang: AppLanguage;
  } | null>(null);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const hoveredSideRef = useRef<ImageSide>('before');
  const hasHydratedRef = useRef(false);
  const formReportRef = useRef(formReport);
  formReportRef.current = formReport;
  const reportsRef = useRef(reports);
  reportsRef.current = reports;
  const langRef = useRef(lang);
  langRef.current = lang;

  const handleChangeLang = useCallback((nextLang: AppLanguage) => {
    setLang(nextLang);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage error
    }
    document.documentElement.lang = nextLang;
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const saveStatusText =
    saveStatusKey === 'savedAt'
      ? `${t.toolbar.statusSavedAt} (${savedTimeStr})`
      : saveStatusKey === 'unsaved'
        ? t.toolbar.statusUnsaved
        : saveStatusKey === 'loaded'
          ? t.toolbar.statusLoaded
          : saveStatusKey === 'loadedLineA'
            ? t.toolbar.statusLoadedLineA
            : saveStatusKey === 'readyNew'
              ? t.toolbar.statusReadyNew
              : t.toolbar.statusReady;

  const showToast = useCallback((message: string, type: ToastType = 'success') => {
    const id = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3000);
  }, []);

  // Bootstrap IndexedDB + seed sample reports + auto-add Line A PU Foam record once
  useEffect(() => {
    let cancelled = false;

    async function bootstrap() {
      const existing = await dbGetAll();
      if (cancelled) return;

      let loadedReports: KaizenReport[];
      let newlyAddedLineAPuFoam = false;

      if (existing.length === 0) {
        const seeds = getSeedSampleReports().map(normalizeReport);
        for (const item of seeds) {
          await dbPut(item);
        }
        window.localStorage.setItem(SEED_V2_KEY, '1');
        loadedReports = seeds;
        newlyAddedLineAPuFoam = true;
      } else {
        const hasSeededV2 = window.localStorage.getItem(SEED_V2_KEY) === '1';
        const alreadyHasLineA = existing.some((r) => r.id === LINE_A_PU_FOAM_REPORT_ID);
        if (!hasSeededV2 && !alreadyHasLineA) {
          const newRecord = normalizeReport(getLineAPuFoamReport());
          await dbPut(newRecord);
          window.localStorage.setItem(SEED_V2_KEY, '1');
          loadedReports = [newRecord, ...existing.map(normalizeReport)].sort(
            (a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)
          );
          newlyAddedLineAPuFoam = true;
        } else {
          window.localStorage.setItem(SEED_V2_KEY, '1');
          loadedReports = existing
            .map(normalizeReport)
            .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
        }
      }

      if (cancelled) return;
      setReports(loadedReports);

      if (newlyAddedLineAPuFoam) {
        const lineAReport =
          loadedReports.find((r) => r.id === LINE_A_PU_FOAM_REPORT_ID) || loadedReports[0];
        if (lineAReport) {
          setActiveReportId(lineAReport.id);
          setFormReport(lineAReport);
          saveWorkingDraft(lineAReport, lineAReport.id);
          setSaveStatusKey('loadedLineA');
          setSaveStatusTone('saved');
          hasHydratedRef.current = true;
          return;
        }
      }

      const draft = loadWorkingDraft();
      if (draft) {
        const { activeReportId: draftActiveId, ...draftFields } = draft;
        setActiveReportId(draftActiveId || null);
        setFormReport(normalizeReport(draftFields));
      } else if (loadedReports.length > 0) {
        setActiveReportId(loadedReports[0].id);
        setFormReport(loadedReports[0]);
        setSaveStatusKey('loaded');
        setSaveStatusTone('saved');
      }

      hasHydratedRef.current = true;
    }

    void bootstrap();

    return () => {
      cancelled = true;
    };
  }, []);

  // Auto-save working draft whenever form state updates after hydration
  useEffect(() => {
    if (!hasHydratedRef.current) return;
    saveWorkingDraft(formReport, activeReportId);
  }, [formReport, activeReportId]);

  const handleFieldChange = useCallback(
    <K extends keyof KaizenReport>(field: K, value: KaizenReport[K]) => {
      setFormReport((prev) => ({ ...prev, [field]: value }));
      setSaveStatusKey('unsaved');
      setSaveStatusTone('unsaved');
    },
    []
  );

  const handleToggleCategory = useCallback((pillar: string) => {
    setFormReport((prev) => {
      const exists = prev.categories.includes(pillar);
      const nextCategories = exists
        ? prev.categories.filter((c) => c !== pillar)
        : [...prev.categories, pillar];
      return { ...prev, categories: nextCategories };
    });
    setSaveStatusKey('unsaved');
    setSaveStatusTone('unsaved');
  }, []);

  const handleToggleWaste = useCallback((waste: string) => {
    setFormReport((prev) => {
      const currentWastes = prev.wastes || [];
      const exists = currentWastes.includes(waste);
      const nextWastes = exists
        ? currentWastes.filter((w) => w !== waste)
        : [...currentWastes, waste];
      return { ...prev, wastes: nextWastes };
    });
    setSaveStatusKey('unsaved');
    setSaveStatusTone('unsaved');
  }, []);

  const handleAddAttachments = useCallback(
    async (fileList: FileList | File[]) => {
      const files = Array.from(fileList);
      if (files.length === 0) return;

      const added: KaizenAttachment[] = [];
      let skippedTooLarge = 0;

      for (const file of files) {
        if (file.size > MAX_ATTACHMENT_BYTES) {
          skippedTooLarge++;
          continue;
        }
        try {
          const dataUrl = await readFileAsDataUrl(file);
          if (!dataUrl) continue;
          added.push({
            id: `att_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
            name: file.name,
            mimeType: file.type || 'application/octet-stream',
            size: file.size,
            category: detectAttachmentCategory(file.name, file.type || ''),
            dataUrl,
            addedAt: Date.now(),
          });
        } catch {
          // Skip unreadable file
        }
      }

      if (added.length > 0) {
        setFormReport((prev) => ({
          ...prev,
          attachments: [...(prev.attachments || []), ...added],
        }));
        setSaveStatusKey('unsaved');
        setSaveStatusTone('unsaved');
        showToast(tRef.current.toasts.attachedFiles(added.length), 'success');
      }

      if (skippedTooLarge > 0) {
        showToast(tRef.current.toasts.skippedLargeFiles(skippedTooLarge), 'warning');
      }
    },
    [showToast]
  );

  const handleUpdateAttachmentCategory = useCallback(
    (attachmentId: string, category: AttachmentCategory) => {
      setFormReport((prev) => ({
        ...prev,
        attachments: (prev.attachments || []).map((att) =>
          att.id === attachmentId ? { ...att, category } : att
        ),
      }));
      setSaveStatusKey('unsaved');
      setSaveStatusTone('unsaved');
    },
    []
  );

  const handleRemoveAttachment = useCallback(
    (attachmentId: string) => {
      setFormReport((prev) => ({
        ...prev,
        attachments: (prev.attachments || []).filter((att) => att.id !== attachmentId),
      }));
      setSaveStatusKey('unsaved');
      setSaveStatusTone('unsaved');
      showToast(tRef.current.toasts.removedAttachment, 'info');
    },
    [showToast]
  );

  const ingestImageFile = useCallback(
    async (file: File, side: ImageSide) => {
      if (!file.type.startsWith('image/')) {
        showToast(tRef.current.toasts.onlyImagesAllowed, 'warning');
        return;
      }
      try {
        const rawUrl = await readFileAsDataUrl(file);
        const compressed = await compressImageDataUrl(rawUrl, 1280, 0.82);
        setFormReport((prev) => {
          if (side === 'before') return { ...prev, imgBefore: compressed };
          if (side === 'after') return { ...prev, imgAfter: compressed };
          return { ...prev, imgIdea: compressed, showIdeaPanel: true };
        });
        setSaveStatusKey('unsaved');
        setSaveStatusTone('unsaved');
        const sideLabel =
          side === 'before'
            ? tRef.current.slide.beforeBadge
            : side === 'after'
              ? tRef.current.slide.afterBadge
              : tRef.current.slide.ideaBadge;
        showToast(tRef.current.toasts.imageUploaded(sideLabel), 'success');
      } catch {
        showToast(tRef.current.toasts.imageReadError, 'warning');
      }
    },
    [showToast]
  );

  // Global Clipboard Paste (Ctrl+V) for quick screenshots
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      if (viewMode !== 'editor') return;
      const items = e.clipboardData?.items;
      if (!items) return;

      for (let i = 0; i < items.length; i++) {
        if (items[i].type.includes('image')) {
          const blob = items[i].getAsFile();
          if (!blob) continue;

          const current = formReportRef.current;
          let target: ImageSide = hoveredSideRef.current;
          if (
            hoveredSideRef.current !== 'after' &&
            hoveredSideRef.current !== 'idea' &&
            !current.imgBefore
          ) {
            target = 'before';
          } else if (
            hoveredSideRef.current !== 'before' &&
            hoveredSideRef.current !== 'idea' &&
            !current.imgAfter
          ) {
            target = 'after';
          }

          void ingestImageFile(blob, target);
          e.preventDefault();
          break;
        }
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [ingestImageFile, viewMode]);

  // Close preview modal, delete modal, or drawer on Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (previewAttachment) {
          setPreviewAttachment(null);
        } else if (pendingDeleteTarget) {
          setPendingDeleteTarget(null);
        } else if (isDrawerOpen) {
          setIsDrawerOpen(false);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isDrawerOpen, pendingDeleteTarget, previewAttachment]);

  const handleToggleFitMode = useCallback((side: ImageSide) => {
    setFormReport((prev) => {
      if (side === 'before') {
        return { ...prev, fitBefore: prev.fitBefore === 'contain' ? 'cover' : 'contain' };
      }
      if (side === 'after') {
        return { ...prev, fitAfter: prev.fitAfter === 'contain' ? 'cover' : 'contain' };
      }
      return {
        ...prev,
        fitIdea: (prev.fitIdea || 'contain') === 'contain' ? 'cover' : 'contain',
      };
    });
  }, []);

  const handleClearImage = useCallback(
    (side: ImageSide) => {
      setFormReport((prev) => {
        if (side === 'before') return { ...prev, imgBefore: '', fitBefore: 'contain' };
        if (side === 'after') return { ...prev, imgAfter: '', fitAfter: 'contain' };
        return { ...prev, imgIdea: '', fitIdea: 'contain' };
      });
      setSaveStatusKey('unsaved');
      setSaveStatusTone('unsaved');
      showToast(tRef.current.toasts.imageRemoved, 'info');
    },
    [showToast]
  );

  const handleCreateNew = useCallback(() => {
    const fresh = createEmptyReport();
    setActiveReportId(null);
    setFormReport(fresh);
    setPreTranslateSnapshot(null);
    setViewMode('editor');
    saveWorkingDraft(fresh, null);
    setSaveStatusKey('readyNew');
    setSaveStatusTone('ready');
    showToast(tRef.current.toasts.newPageOpened, 'info');
  }, [showToast]);

  const handleUseShowcaseTemplate = useCallback(
    (template: KaizenReport) => {
      const freshFromTemplate: KaizenReport = {
        ...normalizeReport(template),
        id: `kaizen_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        updatedAt: Date.now(),
      };
      setActiveReportId(null);
      setFormReport(freshFromTemplate);
      setPreTranslateSnapshot(null);
      setViewMode('editor');
      saveWorkingDraft(freshFromTemplate, null);
      setSaveStatusKey('unsaved');
      setSaveStatusTone('unsaved');
      showToast(
        tRef.current.toasts.loadedTemplate(
          template.projectTitle || template.line || template.title
        ),
        'success'
      );
    },
    [showToast]
  );

  const handleTranslateFormContent = useCallback(
    async (targetLang: AppLanguage) => {
      const current = formReportRef.current;
      const fields = extractTranslatableFields(current);
      if (Object.keys(fields).length === 0) {
        handleChangeLang(targetLang);
        showToast(TRANSLATIONS[targetLang].toasts.translateEmpty, 'info');
        return;
      }

      setIsTranslating(true);
      try {
        setPreTranslateSnapshot((prev) =>
          prev || {
            report: current,
            lang: langRef.current,
          }
        );

        const { report: translatedReport } = await translateKaizenReportFields(
          current,
          targetLang
        );

        setFormReport(translatedReport);
        handleChangeLang(targetLang);
        setSaveStatusKey('unsaved');
        setSaveStatusTone('unsaved');

        const langDisplay =
          targetLang === 'th'
            ? 'ภาษาไทย (TH)'
            : targetLang === 'zh'
              ? '中文 (ZH)'
              : 'English (EN)';
        showToast(
          TRANSLATIONS[targetLang].toasts.translatedSuccess(langDisplay),
          'success'
        );
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Unknown error';
        showToast(tRef.current.toasts.translateError(msg), 'warning');
      } finally {
        setIsTranslating(false);
      }
    },
    [handleChangeLang, showToast]
  );

  const handleRevertTranslation = useCallback(() => {
    if (!preTranslateSnapshot) return;
    setFormReport(preTranslateSnapshot.report);
    handleChangeLang(preTranslateSnapshot.lang);
    setPreTranslateSnapshot(null);
    setSaveStatusKey('unsaved');
    setSaveStatusTone('unsaved');
    showToast(
      TRANSLATIONS[preTranslateSnapshot.lang].toasts.revertedOriginal,
      'info'
    );
  }, [handleChangeLang, preTranslateSnapshot, showToast]);

  const handleSaveReport = useCallback(async () => {
    setIsSaving(true);
    try {
      const current = formReportRef.current;
      const recordId =
        activeReportId ||
        `kaizen_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;

      const [compressedBefore, compressedAfter, compressedIdea] = await Promise.all([
        current.imgBefore
          ? compressImageDataUrl(current.imgBefore, 1280, 0.82)
          : Promise.resolve(''),
        current.imgAfter
          ? compressImageDataUrl(current.imgAfter, 1280, 0.82)
          : Promise.resolve(''),
        current.imgIdea
          ? compressImageDataUrl(current.imgIdea, 1280, 0.82)
          : Promise.resolve(''),
      ]);

      const record: KaizenReport = {
        ...current,
        id: recordId,
        title: current.title.trim() || DEFAULT_SLIDE_TITLE,
        projectTitle: (current.projectTitle || '').trim(),
        line: current.line.trim(),
        process: current.process.trim(),
        date: current.date.trim(),
        owner: current.owner.trim(),
        kpiCt: current.kpiCt.trim(),
        kpiMotion: current.kpiMotion.trim(),
        kpiSpace: current.kpiSpace.trim(),
        kpiSafety: current.kpiSafety.trim(),
        kpiSaving: (current.kpiSaving || '').trim(),
        ideaPrinciple: (current.ideaPrinciple || '').trim(),
        ideaSpec: (current.ideaSpec || '').trim(),
        ideaNote: (current.ideaNote || '').trim(),
        attachments: current.attachments || [],
        wastes: current.wastes || [],
        imgBefore: compressedBefore,
        imgAfter: compressedAfter,
        imgIdea: compressedIdea,
        updatedAt: Date.now(),
      };

      await dbPut(record);
      setActiveReportId(record.id);
      setFormReport(record);
      setReports((prev) => {
        const idx = prev.findIndex((r) => r.id === record.id);
        const next =
          idx >= 0 ? prev.map((r) => (r.id === record.id ? record : r)) : [record, ...prev];
        return [...next].sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
      });

      saveWorkingDraft(record, record.id);
      const timeStr = new Date().toLocaleTimeString(
        lang === 'zh' ? 'zh-CN' : lang === 'en' ? 'en-US' : 'th-TH',
        {
          hour: '2-digit',
          minute: '2-digit',
        }
      );
      setSavedTimeStr(timeStr);
      setSaveStatusKey('savedAt');
      setSaveStatusTone('saved');
      showToast(tRef.current.toasts.savedSuccess, 'success');
    } catch {
      showToast(tRef.current.toasts.saveError, 'warning');
    } finally {
      setIsSaving(false);
    }
  }, [activeReportId, lang, showToast]);

  const handleToggleKpiBar = useCallback(() => {
    setFormReport((prev) => ({ ...prev, showKpiBar: !prev.showKpiBar }));
  }, []);

  const handleToggleIdeaPanel = useCallback(() => {
    setFormReport((prev) => ({ ...prev, showIdeaPanel: !prev.showIdeaPanel }));
  }, []);

  const handleExportPng = useCallback(
    async (reportToExport?: KaizenReport, exportLang?: AppLanguage) => {
      setIsExporting(true);
      try {
        const target = reportToExport || formReportRef.current;
        await exportSlideToPng(
          {
            ...target,
            title: target.title.trim() || DEFAULT_SLIDE_TITLE,
          },
          exportLang || lang
        );
        showToast(tRef.current.toasts.exportPngSuccess, 'success');
      } catch {
        showToast(tRef.current.toasts.exportPngError, 'warning');
      } finally {
        setIsExporting(false);
      }
    },
    [lang, showToast]
  );

  const handleLoadReport = useCallback(
    (id: string) => {
      const target = reports.find((r) => r.id === id);
      if (!target) return;
      const normalized = normalizeReport(target);
      setActiveReportId(normalized.id);
      setFormReport(normalized);
      setPreTranslateSnapshot(null);
      setViewMode('editor');
      saveWorkingDraft(normalized, normalized.id);
      setIsDrawerOpen(false);
      setSaveStatusKey('loaded');
      setSaveStatusTone('saved');
      showToast(
        tRef.current.toasts.loadedReport(
          normalized.projectTitle || normalized.line || tRef.current.drawer.untitledLine
        ),
        'success'
      );
    },
    [reports, showToast]
  );

  const handleUpdateReportStatus = useCallback(
    async (id: string, nextStatus: KaizenStatus) => {
      const target = reportsRef.current.find((r) => r.id === id);
      if (!target || target.status === nextStatus) return;

      const updated: KaizenReport = {
        ...target,
        status: nextStatus,
        updatedAt: Date.now(),
      };

      await dbPut(updated);
      setReports((prev) =>
        prev
          .map((r) => (r.id === id ? updated : r))
          .sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))
      );

      if (activeReportId === id) {
        setFormReport((prev) => {
          const nextForm = {
            ...prev,
            status: nextStatus,
            updatedAt: updated.updatedAt,
          };
          saveWorkingDraft(nextForm, id);
          return nextForm;
        });
      }

      showToast(tRef.current.toasts.statusUpdated, 'success');
    },
    [activeReportId, showToast]
  );

  const handleDuplicateReport = useCallback(
    async (id: string) => {
      const src = reports.find((r) => r.id === id);
      if (!src) return;
      const copy: KaizenReport = {
        ...src,
        categories: [...(src.categories || [])],
        wastes: [...(src.wastes || [])],
        attachments: [...(src.attachments || [])],
        id: `kaizen_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        projectTitle: src.projectTitle ? `${src.projectTitle} (Copy)` : '',
        line: src.line ? `${src.line} (Copy)` : 'Copy',
        updatedAt: Date.now(),
      };

      await dbPut(copy);
      setReports((prev) => [copy, ...prev]);
      showToast(tRef.current.toasts.duplicated, 'success');
    },
    [reports, showToast]
  );

  const handleRequestDelete = useCallback(
    (id: string) => {
      const target = reports.find((r) => r.id === id) || null;
      setPendingDeleteTarget(target);
    },
    [reports]
  );

  const handleConfirmDelete = useCallback(async () => {
    if (!pendingDeleteTarget) return;
    const id = pendingDeleteTarget.id;
    await dbDelete(id);
    setReports((prev) => prev.filter((r) => r.id !== id));
    if (activeReportId === id) {
      setActiveReportId(null);
      setSaveStatusKey('unsaved');
      setSaveStatusTone('unsaved');
    }
    setPendingDeleteTarget(null);
    showToast(tRef.current.toasts.deleted, 'info');
  }, [activeReportId, pendingDeleteTarget, showToast]);

  const handleExportBackupJson = useCallback(() => {
    if (reports.length === 0) {
      showToast(tRef.current.toasts.noBackupData, 'warning');
      return;
    }
    const blob = new Blob([JSON.stringify(reports, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `6S_Kaizen_IE_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(tRef.current.toasts.exportedJson(reports.length), 'success');
  }, [reports, showToast]);

  const handleImportBackupJson = useCallback(
    (file: File) => {
      const reader = new FileReader();
      reader.onload = async (e) => {
        try {
          const text = typeof e.target?.result === 'string' ? e.target.result : '';
          const list: unknown = JSON.parse(text);
          if (!Array.isArray(list)) {
            throw new Error('Invalid JSON');
          }

          let count = 0;
          const nextMap = new Map<string, KaizenReport>(reports.map((r) => [r.id, r]));

          for (const rawItem of list) {
            if (rawItem && typeof rawItem === 'object' && 'id' in rawItem) {
              const item = normalizeReport(rawItem as KaizenReport);
              if (typeof item.id === 'string' && item.id.length > 0) {
                await dbPut(item);
                nextMap.set(item.id, item);
                count++;
              }
            }
          }

          const merged = Array.from(nextMap.values()).sort(
            (a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)
          );
          setReports(merged);
          showToast(tRef.current.toasts.restoredJson(count), 'success');
        } catch {
          showToast(tRef.current.toasts.invalidJson, 'warning');
        }
      };
      reader.readAsText(file);
    },
    [reports, showToast]
  );

  return (
    <div className="min-h-screen flex flex-col">
      <ToastContainer toasts={toasts} />

      <Toolbar
        lang={lang}
        t={t}
        viewMode={viewMode}
        saveStatusText={saveStatusText}
        saveStatusTone={saveStatusTone}
        activeReportId={activeReportId}
        projectTitle={formReport.projectTitle || ''}
        lineName={formReport.line}
        savedCount={reports.length}
        showKpiBar={formReport.showKpiBar}
        showIdeaPanel={Boolean(formReport.showIdeaPanel)}
        isSaving={isSaving}
        isExporting={isExporting}
        isTranslating={isTranslating}
        onChangeLang={handleChangeLang}
        onTranslateContent={(targetLang) => void handleTranslateFormContent(targetLang)}
        onChangeViewMode={setViewMode}
        onCreateNew={handleCreateNew}
        onSaveReport={() => void handleSaveReport()}
        onOpenDrawer={() => setIsDrawerOpen(true)}
        onToggleKpiBar={handleToggleKpiBar}
        onToggleIdeaPanel={handleToggleIdeaPanel}
        onExportPng={() => void handleExportPng()}
        onPrint={() => window.print()}
      />

      {viewMode === 'editor' ? (
        <main className="flex-1 py-4 sm:py-6 px-3 sm:px-6">
          <KaizenSlideCanvas
            lang={lang}
            t={t}
            report={formReport}
            isTranslating={isTranslating}
            hasOriginalSnapshot={Boolean(preTranslateSnapshot)}
            onTranslateAllContent={(targetLang) =>
              void handleTranslateFormContent(targetLang)
            }
            onRevertTranslation={handleRevertTranslation}
            onFieldChange={handleFieldChange}
            onToggleCategory={handleToggleCategory}
            onToggleWaste={handleToggleWaste}
            onImageFileSelected={(file, side) => void ingestImageFile(file, side)}
            onToggleFitMode={handleToggleFitMode}
            onClearImage={handleClearImage}
            onHoverSide={(side) => {
              hoveredSideRef.current = side;
            }}
          />

          <AttachmentsPanel
            t={t}
            attachments={formReport.attachments || []}
            onAddFiles={(files) => void handleAddAttachments(files)}
            onUpdateCategory={handleUpdateAttachmentCategory}
            onRemoveAttachment={handleRemoveAttachment}
            onPreviewAttachment={setPreviewAttachment}
          />
        </main>
      ) : viewMode === 'summary' ? (
        <ExecutiveSummaryView
          lang={lang}
          t={t}
          reports={reports}
          onOpenInEditor={handleLoadReport}
          onPreviewAttachment={setPreviewAttachment}
          onExportReportPng={(rep, exportLang) => void handleExportPng(rep, exportLang)}
        />
      ) : viewMode === 'weekly' ? (
        <WeeklySummaryView
          lang={lang}
          t={t}
          reports={reports}
          onOpenInEditor={handleLoadReport}
          onUpdateReportStatus={(id, nextStatus) =>
            void handleUpdateReportStatus(id, nextStatus)
          }
          onCreateNew={handleCreateNew}
        />
      ) : (
        <FactoryShowcaseView
          lang={lang}
          t={t}
          onUseAsTemplate={handleUseShowcaseTemplate}
          onExportCasePng={(rep) => void handleExportPng(rep)}
          onGoCreateNew={handleCreateNew}
          onGoSummary={() => setViewMode('summary')}
        />
      )}

      <footer className="no-print py-4 px-4 sm:px-6 border-t border-sky-200/70 bg-white/75 backdrop-blur-xs">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-600">
          <div className="flex items-center gap-2 font-heading font-semibold text-[#003b73]">
            <span className="font-extrabold text-[#005aaa]">Haier</span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span>Haier Thailand</span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span>{t.footerLeft}</span>
          </div>
          <p className="text-slate-500">{t.footerRight}</p>
        </div>
      </footer>

      <SavedReportsDrawer
        lang={lang}
        t={t}
        isOpen={isDrawerOpen}
        reports={reports}
        activeReportId={activeReportId}
        onClose={() => setIsDrawerOpen(false)}
        onLoadReport={handleLoadReport}
        onDuplicateReport={(id) => void handleDuplicateReport(id)}
        onRequestDelete={handleRequestDelete}
        onExportBackupJson={handleExportBackupJson}
        onImportBackupJson={handleImportBackupJson}
      />

      <DeleteConfirmModal
        t={t}
        target={pendingDeleteTarget}
        onCancel={() => setPendingDeleteTarget(null)}
        onConfirm={() => void handleConfirmDelete()}
      />

      <AttachmentPreviewModal
        t={t}
        attachment={previewAttachment}
        onClose={() => setPreviewAttachment(null)}
      />
    </div>
  );
}
