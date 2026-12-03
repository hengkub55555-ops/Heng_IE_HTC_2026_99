import { useCallback, useEffect, useRef, useState } from 'react';
import { DeleteConfirmModal } from './components/DeleteConfirmModal';
import { KaizenSlideCanvas } from './components/KaizenSlideCanvas';
import { SavedReportsDrawer } from './components/SavedReportsDrawer';
import { ToastContainer } from './components/ToastContainer';
import { Toolbar } from './components/Toolbar';
import {
  createEmptyReport,
  DEFAULT_SLIDE_TITLE,
  ImageSide,
  KaizenReport,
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

const SEED_V2_KEY = 'ie_6s_kaizen_seeded_line_a_pu_foam_v1';

export default function App() {
  const [reports, setReports] = useState<KaizenReport[]>([]);
  const [activeReportId, setActiveReportId] = useState<string | null>(null);
  const [formReport, setFormReport] = useState<KaizenReport>(() => createEmptyReport());

  const [saveStatusText, setSaveStatusText] = useState('พร้อมใช้งาน');
  const [saveStatusTone, setSaveStatusTone] = useState<SaveStatusTone>('ready');

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [pendingDeleteTarget, setPendingDeleteTarget] = useState<KaizenReport | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const hoveredSideRef = useRef<ImageSide>('before');
  const hasHydratedRef = useRef(false);
  const formReportRef = useRef(formReport);
  formReportRef.current = formReport;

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
        const seeds = getSeedSampleReports();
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
          const newRecord = getLineAPuFoamReport();
          await dbPut(newRecord);
          window.localStorage.setItem(SEED_V2_KEY, '1');
          loadedReports = [newRecord, ...existing].sort(
            (a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)
          );
          newlyAddedLineAPuFoam = true;
        } else {
          window.localStorage.setItem(SEED_V2_KEY, '1');
          loadedReports = [...existing].sort(
            (a, b) => (b.updatedAt || 0) - (a.updatedAt || 0)
          );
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
          setSaveStatusText('เพิ่มและโหลดข้อมูล Line A แล้ว');
          setSaveStatusTone('saved');
          hasHydratedRef.current = true;
          return;
        }
      }

      const draft = loadWorkingDraft();
      if (draft) {
        const { activeReportId: draftActiveId, ...draftFields } = draft;
        setActiveReportId(draftActiveId || null);
        setFormReport({
          ...createEmptyReport(),
          ...draftFields,
          title: draftFields.title || DEFAULT_SLIDE_TITLE,
          categories: Array.isArray(draftFields.categories) ? draftFields.categories : [],
          showKpiBar:
            typeof draftFields.showKpiBar === 'boolean' ? draftFields.showKpiBar : true,
          showIdeaPanel:
            typeof draftFields.showIdeaPanel === 'boolean'
              ? draftFields.showIdeaPanel
              : Boolean(draftFields.imgIdea || draftFields.ideaNote),
          fitBefore: draftFields.fitBefore || 'contain',
          fitAfter: draftFields.fitAfter || 'contain',
          fitIdea: draftFields.fitIdea || 'contain',
        });
      } else if (loadedReports.length > 0) {
        setActiveReportId(loadedReports[0].id);
        setFormReport(loadedReports[0]);
        setSaveStatusText('โหลดข้อมูลจากระบบแล้ว');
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
      setSaveStatusText('มีการแก้ไข (ยังไม่บันทึก)');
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
    setSaveStatusText('มีการแก้ไข (ยังไม่บันทึก)');
    setSaveStatusTone('unsaved');
  }, []);

  const ingestImageFile = useCallback(
    async (file: File, side: ImageSide) => {
      if (!file.type.startsWith('image/')) {
        showToast('กรุณาเลือกไฟล์รูปภาพเท่านั้น (JPG, PNG, WebP)', 'warning');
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
        setSaveStatusText('มีการแก้ไข (ยังไม่บันทึก)');
        setSaveStatusTone('unsaved');
        const sideLabel =
          side === 'before'
            ? 'ก่อนปรับปรุง'
            : side === 'after'
              ? 'หลังปรับปรุง'
              : 'แนวคิด / ผังอ้างอิง';
        showToast(`อัปโหลดและปรับขนาดรูป${sideLabel}เรียบร้อย`, 'success');
      } catch {
        showToast('ไม่สามารถอ่านไฟล์รูปภาพได้', 'warning');
      }
    },
    [showToast]
  );

  // Global Clipboard Paste (Ctrl+V) for quick screenshots
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;

      for (let i = 0; i < items.length; i++) {
        if (items[i].type.includes('image')) {
          const blob = items[i].getAsFile();
          if (!blob) continue;

          const current = formReportRef.current;
          let target: ImageSide = hoveredSideRef.current;
          if (hoveredSideRef.current !== 'after' && hoveredSideRef.current !== 'idea' && !current.imgBefore) {
            target = 'before';
          } else if (hoveredSideRef.current !== 'before' && hoveredSideRef.current !== 'idea' && !current.imgAfter) {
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
  }, [ingestImageFile]);

  // Close drawer or delete modal on Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (pendingDeleteTarget) {
          setPendingDeleteTarget(null);
        } else if (isDrawerOpen) {
          setIsDrawerOpen(false);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isDrawerOpen, pendingDeleteTarget]);

  const handleToggleFitMode = useCallback((side: ImageSide) => {
    setFormReport((prev) => {
      if (side === 'before') {
        return { ...prev, fitBefore: prev.fitBefore === 'contain' ? 'cover' : 'contain' };
      }
      if (side === 'after') {
        return { ...prev, fitAfter: prev.fitAfter === 'contain' ? 'cover' : 'contain' };
      }
      return { ...prev, fitIdea: (prev.fitIdea || 'contain') === 'contain' ? 'cover' : 'contain' };
    });
  }, []);

  const handleClearImage = useCallback(
    (side: ImageSide) => {
      setFormReport((prev) => {
        if (side === 'before') return { ...prev, imgBefore: '', fitBefore: 'contain' };
        if (side === 'after') return { ...prev, imgAfter: '', fitAfter: 'contain' };
        return { ...prev, imgIdea: '', fitIdea: 'contain' };
      });
      setSaveStatusText('มีการแก้ไข (ยังไม่บันทึก)');
      setSaveStatusTone('unsaved');
      showToast('ลบรูปภาพเรียบร้อย', 'info');
    },
    [showToast]
  );

  const handleCreateNew = useCallback(() => {
    const fresh = createEmptyReport();
    setActiveReportId(null);
    setFormReport(fresh);
    saveWorkingDraft(fresh, null);
    setSaveStatusText('พร้อมสร้างรายการใหม่');
    setSaveStatusTone('ready');
    showToast('เปิดหน้ากระดาษใหม่เรียบร้อย', 'info');
  }, [showToast]);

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
        line: current.line.trim(),
        process: current.process.trim(),
        date: current.date.trim(),
        owner: current.owner.trim(),
        kpiCt: current.kpiCt.trim(),
        kpiMotion: current.kpiMotion.trim(),
        kpiSpace: current.kpiSpace.trim(),
        kpiSafety: current.kpiSafety.trim(),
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
      const timeStr = new Date().toLocaleTimeString('th-TH', {
        hour: '2-digit',
        minute: '2-digit',
      });
      setSaveStatusText(`บันทึกแล้ว (${timeStr})`);
      setSaveStatusTone('saved');
      showToast('บันทึกข้อมูลรายงาน 6S ลงเว็บสำเร็จ!', 'success');
    } catch {
      showToast('เกิดข้อผิดพลาดในการบันทึกข้อมูล', 'warning');
    } finally {
      setIsSaving(false);
    }
  }, [activeReportId, showToast]);

  const handleToggleKpiBar = useCallback(() => {
    setFormReport((prev) => ({ ...prev, showKpiBar: !prev.showKpiBar }));
  }, []);

  const handleToggleIdeaPanel = useCallback(() => {
    setFormReport((prev) => ({ ...prev, showIdeaPanel: !prev.showIdeaPanel }));
  }, []);

  const handleExportPng = useCallback(async () => {
    setIsExporting(true);
    try {
      const current = formReportRef.current;
      await exportSlideToPng({
        ...current,
        title: current.title.trim() || DEFAULT_SLIDE_TITLE,
      });
      showToast('ส่งออกไฟล์ภาพสไลด์ 6S (PNG ความคมชัดสูง) สำเร็จ!', 'success');
    } catch {
      showToast('เกิดข้อผิดพลาดในการสร้างไฟล์ PNG', 'warning');
    } finally {
      setIsExporting(false);
    }
  }, [showToast]);

  const handleLoadReport = useCallback(
    (id: string) => {
      const target = reports.find((r) => r.id === id);
      if (!target) return;
      const normalized: KaizenReport = {
        ...target,
        showIdeaPanel:
          typeof target.showIdeaPanel === 'boolean'
            ? target.showIdeaPanel
            : Boolean(target.imgIdea || target.ideaNote),
        fitIdea: target.fitIdea || 'contain',
      };
      setActiveReportId(normalized.id);
      setFormReport(normalized);
      saveWorkingDraft(normalized, normalized.id);
      setIsDrawerOpen(false);
      setSaveStatusText('โหลดข้อมูลจากระบบแล้ว');
      setSaveStatusTone('saved');
      showToast(`เปิดรายงาน "${normalized.line || 'ไม่ระบุชื่อไลน์'}" เรียบร้อย`, 'success');
    },
    [reports, showToast]
  );

  const handleDuplicateReport = useCallback(
    async (id: string) => {
      const src = reports.find((r) => r.id === id);
      if (!src) return;
      const copy: KaizenReport = {
        ...src,
        categories: [...(src.categories || [])],
        id: `kaizen_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        line: src.line ? `${src.line} (สำเนา)` : 'รายการสำเนา',
        updatedAt: Date.now(),
      };

      await dbPut(copy);
      setReports((prev) => [copy, ...prev]);
      showToast('ทำสำเนารายงานเรียบร้อยแล้ว', 'success');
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
      setSaveStatusText('มีการแก้ไข (ยังไม่บันทึก)');
      setSaveStatusTone('unsaved');
    }
    setPendingDeleteTarget(null);
    showToast('ลบรายการออกจากระบบแล้ว', 'info');
  }, [activeReportId, pendingDeleteTarget, showToast]);

  const handleExportBackupJson = useCallback(() => {
    if (reports.length === 0) {
      showToast('ยังไม่มีข้อมูลสำหรับส่งออก', 'warning');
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
    showToast(`ส่งออกไฟล์สำรองข้อมูล ${reports.length} รายการเรียบร้อย`, 'success');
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
              const item = rawItem as KaizenReport;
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
          showToast(`กู้คืนข้อมูลสำเร็จ ${count} รายการ!`, 'success');
        } catch {
          showToast('รูปแบบไฟล์ JSON ไม่ถูกต้อง', 'warning');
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
        saveStatusText={saveStatusText}
        saveStatusTone={saveStatusTone}
        activeReportId={activeReportId}
        lineName={formReport.line}
        savedCount={reports.length}
        showKpiBar={formReport.showKpiBar}
        showIdeaPanel={Boolean(formReport.showIdeaPanel)}
        isSaving={isSaving}
        isExporting={isExporting}
        onCreateNew={handleCreateNew}
        onSaveReport={() => void handleSaveReport()}
        onOpenDrawer={() => setIsDrawerOpen(true)}
        onToggleKpiBar={handleToggleKpiBar}
        onToggleIdeaPanel={handleToggleIdeaPanel}
        onExportPng={() => void handleExportPng()}
        onPrint={() => window.print()}
      />

      <KaizenSlideCanvas
        report={formReport}
        onFieldChange={handleFieldChange}
        onToggleCategory={handleToggleCategory}
        onImageFileSelected={(file, side) => void ingestImageFile(file, side)}
        onToggleFitMode={handleToggleFitMode}
        onClearImage={handleClearImage}
        onHoverSide={(side) => {
          hoveredSideRef.current = side;
        }}
      />

      <SavedReportsDrawer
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
        target={pendingDeleteTarget}
        onCancel={() => setPendingDeleteTarget(null)}
        onConfirm={() => void handleConfirmDelete()}
      />
    </div>
  );
}
