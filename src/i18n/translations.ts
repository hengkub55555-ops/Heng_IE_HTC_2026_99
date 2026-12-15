import { AppLanguage } from '../types/kaizen';

export interface Translations {
  brandLockup: string;
  brandSlideLockup: string;
  footerLeft: string;
  footerRight: string;
  nav: {
    editor: string;
    summary: string;
    weekly: string;
    showcase: string;
  };
  toolbar: {
    newReport: string;
    save: string;
    saving: string;
    savedList: string;
    showIdea: string;
    hideIdea: string;
    showKpi: string;
    hideKpi: string;
    exportPng: string;
    exportingPng: string;
    printPdf: string;
    backupJson: string;
    modeEditing: string;
    modeCreating: string;
    statusReady: string;
    statusUnsaved: string;
    statusSavedAt: string;
    statusLoaded: string;
    statusLoadedLineA: string;
    statusReadyNew: string;
    translateContentBtn: string;
    translatingContent: string;
  };
  slide: {
    titlePlaceholder: string;
    projectLabel: string;
    projectPlaceholder: string;
    lineLabel: string;
    linePlaceholder: string;
    processLabel: string;
    processPlaceholder: string;
    dateLabel: string;
    datePlaceholder: string;
    ownerLabel: string;
    ownerPlaceholder: string;
    beforeBadge: string;
    afterBadge: string;
    ideaBadge: string;
    beforePhotoPlaceholder: string;
    afterPhotoPlaceholder: string;
    ideaPhotoPlaceholder: string;
    dropOrPasteHint: string;
    fitContain: string;
    fitCover: string;
    deletePhoto: string;
    problemLabel: string;
    problemPlaceholder: string;
    countermeasureLabel: string;
    countermeasurePlaceholder: string;
    ideaPrincipleLabel: string;
    ideaPrinciplePlaceholder: string;
    ideaSpecLabel: string;
    ideaSpecPlaceholder: string;
    ideaSolutionLabel: string;
    ideaSolutionPlaceholder: string;
    kpiCtLabel: string;
    kpiCtPlaceholder: string;
    kpiMotionLabel: string;
    kpiMotionPlaceholder: string;
    kpiSpaceLabel: string;
    kpiSpacePlaceholder: string;
    kpiSafetyLabel: string;
    kpiSafetyPlaceholder: string;
    kpiSavingLabel: string;
    kpiSavingPlaceholder: string;
    resultLabel: string;
    resultPlaceholder: string;
    sixSLabel: string;
    wastesLabel: string;
    noPhotoText: string;
    translateBarLabel: string;
    revertOriginal: string;
  };
  attachments: {
    title: string;
    fileCountUnit: string;
    subtitle: string;
    attachBtn: string;
    dropTitle: string;
    dropSubtitle: string;
    addMore: string;
    openPreview: string;
    download: string;
    remove: string;
    unsupportedTitle: string;
    unsupportedDesc: string;
    downloadFileBtn: string;
  };
  drawer: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allSixS: string;
    showingCount: (shown: number, total: number) => string;
    exportJson: string;
    importJson: string;
    emptyTitle: string;
    emptySubtitle: string;
    untitledLine: string;
    processPrefix: string;
    ownerPrefix: string;
    datePrefix: string;
    attachedFiles: (n: number) => string;
    currentlyOpen: string;
    noSixS: string;
    savedAt: string;
    openEdit: string;
    duplicate: string;
    deleteBtn: string;
    deleteConfirmTitle: string;
    deleteConfirmMsg: (line: string, process: string) => string;
    cancel: string;
    confirmDelete: string;
  };
  summary: {
    kicker: string;
    title: string;
    subtitle: string;
    presentAllBtn: (count: number) => string;
    cardTotalTitle: string;
    cardTotalUnit: string;
    cardTotalSub: (lines: number) => string;
    cardStdTitle: string;
    cardStdSub: string;
    cardWasteTitle: string;
    cardWasteUnit: string;
    cardWasteTop: string;
    cardWasteNone: string;
    cardAttachTitle: string;
    cardAttachUnit: string;
    cardAttachSub: string;
    chartSixSTitle: string;
    chartWastesTitle: string;
    projectsUnit: string;
    tableTitle: string;
    tableSubtitle: string;
    searchPlaceholder: string;
    allSixS: string;
    allStatuses: string;
    emptyTitle: string;
    emptySubtitle: string;
    presentThisBtn: string;
    openEditBtn: string;
    slideCounter: (idx: number, total: number) => string;
    prevSlide: string;
    nextSlide: string;
    closePresent: string;
    zoomImage: string;
    backToSlide: string;
    reducePrefix: string;
    attachHeader: string;
    kpiMotionShort: string;
    kpiResultShort: string;
    ideaTagPrefix: string;
  };
  weekly: {
    kicker: string;
    title: string;
    subtitle: string;
    exportCsvBtn: string;
    printBtn: string;
    newCaseBtn: string;
    cardWeeksTitle: string;
    cardWeeksUnit: string;
    cardWeeksSub: (avgPerWeek: string) => string;
    cardTotalCasesTitle: string;
    cardTotalCasesUnit: string;
    cardTotalCasesSub: string;
    cardCompletedTitle: string;
    cardCompletedUnit: string;
    cardCompletedSub: (pct: number) => string;
    cardPendingTitle: string;
    cardPendingUnit: string;
    cardPendingSub: (proposal: number, inProgress: number, trial: number) => string;
    chartTitle: string;
    chartSubtitle: string;
    chartCompletedLegend: string;
    chartPendingLegend: string;
    tableTitle: string;
    tableSubtitle: string;
    searchPlaceholder: string;
    allLines: string;
    allYears: string;
    pendingOnlyLabel: string;
    sortNewest: string;
    sortOldest: string;
    colWeek: string;
    colDateRange: string;
    colTotalCases: string;
    colCompleted: string;
    colPendingTotal: string;
    colProposal: string;
    colInProgress: string;
    colTrial: string;
    colRate: string;
    colLines: string;
    colAction: string;
    expandCases: string;
    collapseCases: string;
    totalRowLabel: string;
    emptyTitle: string;
    emptySubtitle: string;
    drilldownHeader: (weekLabel: string, count: number) => string;
    colProject: string;
    colLineProcess: string;
    colOwner: string;
    colDate: string;
    colStatus: string;
    colKpi: string;
    colManage: string;
    openEditorShort: string;
    casesUnit: string;
    projectsUnit: string;
  };
  showcase: {
    kicker: string;
    heroTitle: string;
    heroSubtitle: string;
    heroCreateBtn: string;
    heroSummaryBtn: string;
    highlightCards: {
      label: string;
      value: string;
      desc: string;
    }[];
    casesHeading: string;
    casesSubheading: string;
    filterAll: string;
    useAsTemplate: string;
    exportCasePng: string;
    zoomDiagram: string;
    principleLabel: string;
    specLabel: string;
    solutionLabel: string;
    problemShort: string;
    afterShort: string;
    resultShort: string;
    sixSFrameworkTitle: string;
    sixSFrameworkSub: string;
    sixSCards: { code: string; title: string; desc: string }[];
    ecrsTitle: string;
    ecrsSub: string;
    ecrsSteps: { letter: string; title: string; desc: string }[];
  };
  toasts: {
    loadedTemplate: (name: string) => string;
    newPageOpened: string;
    savedSuccess: string;
    saveError: string;
    exportPngSuccess: string;
    exportPngError: string;
    loadedReport: (line: string) => string;
    duplicated: string;
    deleted: string;
    noBackupData: string;
    exportedJson: (count: number) => string;
    restoredJson: (count: number) => string;
    invalidJson: string;
    attachedFiles: (count: number) => string;
    skippedLargeFiles: (count: number) => string;
    removedAttachment: string;
    onlyImagesAllowed: string;
    imageUploaded: (side: string) => string;
    imageReadError: string;
    imageRemoved: string;
    translatedSuccess: (langLabel: string) => string;
    translateEmpty: string;
    translateError: (msg: string) => string;
    revertedOriginal: string;
    statusUpdated: string;
  };
}

export const TRANSLATIONS: Record<AppLanguage, Translations> = {
  th: {
    brandLockup: 'จัดทำโดยแผนก IE Technical',
    brandSlideLockup: 'Haier Thailand · แผนก IE Technical',
    footerLeft: 'จัดทำโดยแผนก IE Technical',
    footerRight: 'ระบบบริหารจัดการผลงาน 6ส และวิศวกรรมอุตสาหการ (IE Kaizen Visual System)',
    nav: {
      editor: 'แก้ไขสไลด์ & แนบไฟล์',
      summary: 'สรุปผล & นำเสนอ IE',
      weekly: 'สรุปรายสัปดาห์ (Weekly)',
      showcase: 'ตัวอย่าง 6S & Kaizen โรงงาน',
    },
    toolbar: {
      newReport: 'สร้างใหม่',
      save: 'บันทึกลงเว็บ',
      saving: 'กำลังบันทึก...',
      savedList: 'ประวัติที่บันทึก',
      showIdea: 'แสดง Idea Improve',
      hideIdea: 'ซ่อน Idea Improve',
      showKpi: 'แสดงแถบ IE KPI',
      hideKpi: 'ซ่อนแถบ IE KPI',
      exportPng: 'ส่งออก PNG',
      exportingPng: 'กำลังสร้าง PNG...',
      printPdf: 'พิมพ์ / PDF',
      backupJson: 'สำรองข้อมูล JSON',
      modeEditing: 'กำลังแก้ไข',
      modeCreating: 'สร้างรายงานใหม่',
      statusReady: 'พร้อมใช้งาน',
      statusUnsaved: 'มีการแก้ไข (ยังไม่บันทึก)',
      statusSavedAt: 'บันทึกแล้ว',
      statusLoaded: 'โหลดข้อมูลจากระบบแล้ว',
      statusLoadedLineA: 'เพิ่มและโหลดข้อมูล Line A แล้ว',
      statusReadyNew: 'พร้อมสร้างรายการใหม่',
      translateContentBtn: 'แปลเนื้อหาทั้งหมด',
      translatingContent: 'กำลังแปลเนื้อหา...',
    },
    slide: {
      titlePlaceholder: 'รายงานการปรับปรุงกิจกรรม 6ส (6S Kaizen Before & After)',
      projectLabel: 'ชื่อหัวข้อ / โปรเจค:',
      projectPlaceholder: 'ระบุชื่อหัวข้อหรือชื่อโปรเจค Kaizen (เช่น ปรับปรุงรถเข็น FIFO Line A)...',
      lineLabel: 'ชื่อไลน์การผลิต:',
      linePlaceholder: 'ระบุชื่อไลน์ผลิต...',
      processLabel: 'กระบวนการ:',
      processPlaceholder: 'ระบุสถานี/ขั้นตอน...',
      dateLabel: 'วันที่:',
      datePlaceholder: 'วว/ดด/ปปปป',
      ownerLabel: 'ผู้ดำเนินการรับผิดชอบ:',
      ownerPlaceholder: 'ชื่อผู้รับผิดชอบ...',
      beforeBadge: 'ก่อนปรับปรุง (BEFORE)',
      afterBadge: 'หลังปรับปรุง (AFTER)',
      ideaBadge: 'IDEA IMPROVE (แนวคิดวิศวกรรม)',
      beforePhotoPlaceholder: 'คลิกเพื่อเลือกรูปภาพ (ก่อนปรับปรุง)',
      afterPhotoPlaceholder: 'คลิกเพื่อเลือกรูปภาพ (หลังปรับปรุง)',
      ideaPhotoPlaceholder: 'คลิกเพื่อเลือกรูปแบบร่าง / CAD / ผัง Idea Improve',
      dropOrPasteHint: 'หรือลากไฟล์มาวาง / กด Ctrl+V เพื่อวางภาพ',
      fitContain: 'พอดีภาพ (Contain)',
      fitCover: 'เต็มกรอบ (Cover)',
      deletePhoto: 'ลบรูป',
      problemLabel: 'ปัญหาที่พบ (Problem):',
      problemPlaceholder: 'อธิบายปัญหา ความไม่เป็นระเบียบ ความสูญเปล่า (Waste) หรือจุดเสี่ยงอันตราย...',
      countermeasureLabel: 'แนวทางแก้ไข (Countermeasure):',
      countermeasurePlaceholder: 'ระบุวิธีการปรับปรุง เช่น ทำ Shadow Board, ตีเส้นแบ่งพื้นที่, ติดป้าย Visual Control, จัดเรียง FIFO...',
      ideaPrincipleLabel: 'หลักการวิศวกรรม:',
      ideaPrinciplePlaceholder: 'เลือกหรือระบุหลักการ (เช่น ECRS / FIFO / Poka-Yoke)',
      ideaSpecLabel: 'สเปก / พารามิเตอร์:',
      ideaSpecPlaceholder: 'ขนาด วัสดุ มุมเอียง ระยะเอื้อม (เช่น 160×70 ซม. เอียง 12°)',
      ideaSolutionLabel: 'แนวทางแก้ไขเชิงวิศวกรรม (Engineering Solution):',
      ideaSolutionPlaceholder: 'ระบุกลไกการออกแบบ จุดลดความสูญเปล่า และการเพิ่มประสิทธิภาพหน้างาน...',
      kpiCtLabel: 'Cycle Time: ก่อน → หลัง',
      kpiCtPlaceholder: 'เช่น 45s → 30s (-33%)',
      kpiMotionLabel: 'ระยะทางเดิน/หยิบ (เมตร)',
      kpiMotionPlaceholder: 'เช่น 5.0m → 0.5m (-90%)',
      kpiSpaceLabel: 'พื้นที่ประหยัดได้ (ตร.ม.)',
      kpiSpacePlaceholder: 'เช่น คืนพื้นที่ 2.5 ตร.ม.',
      kpiSafetyLabel: 'Safety / Ergonomics',
      kpiSafetyPlaceholder: 'เช่น ลดจุดเสี่ยงสะดุด 100%',
      kpiSavingLabel: 'Productivity / Cost Saving',
      kpiSavingPlaceholder: 'เช่น +22% UPH / ประหยัดต้นทุน',
      resultLabel: 'ผลลัพธ์การเปลี่ยนแปลง / ตัวชี้วัด (Result / KPI Impact):',
      resultPlaceholder: 'สรุปผลลัพธ์เชิงปริมาณและคุณภาพที่เกิดขึ้นหลังการปรับปรุง...',
      sixSLabel: 'หมวดหมู่กิจกรรม 6ส (6S Pillars):',
      wastesLabel: 'ลดความสูญเปล่า 7 ประการ (7 Wastes Eliminated):',
      noPhotoText: 'ไม่มีรูปภาพ',
      translateBarLabel: 'เปลี่ยนภาษาเนื้อหารายละเอียดทั้งหมด (ให้ต่างชาติอ่านเข้าใจ):',
      revertOriginal: 'คืนค่าข้อความเดิม',
    },
    attachments: {
      title: 'เอกสารแนบวิศวกรรมประกอบรายงาน (Engineering Attachments)',
      fileCountUnit: 'ไฟล์',
      subtitle: 'แนบไฟล์ CAD/PDF แบบร่าง, Time Study (Excel/CSV), SOP/WI หรือภาพหลักฐานเพิ่มเติมเพื่อเก็บลงเว็บและนำเสนอ',
      attachBtn: 'แนบไฟล์เอกสาร',
      dropTitle: 'คลิกเพื่อเลือกไฟล์ หรือลากไฟล์มาวางที่นี่เพื่อแนบลงเว็บ',
      dropSubtitle: 'รองรับ PDF, Excel/CSV (Time Study), Word/PowerPoint, แบบร่าง CAD (DWG/DXF) และรูปภาพ (สูงสุด 15 MB/ไฟล์)',
      addMore: '+ คลิกหรือลากไฟล์มาวางเพื่อแนบเอกสารเพิ่ม',
      openPreview: 'เปิดดู',
      download: 'ดาวน์โหลด',
      remove: 'ลบไฟล์แนบ',
      unsupportedTitle: 'ไม่สามารถแสดงตัวอย่างไฟล์ประเภทนี้ในเบราว์เซอร์ได้โดยตรง',
      unsupportedDesc: 'รองรับการแสดงตัวอย่างไฟล์รูปภาพ, PDF และข้อความ/CSV — คุณสามารถกดดาวน์โหลดเพื่อเปิดใช้งานด้วยโปรแกรมเฉพาะทางได้ทันที',
      downloadFileBtn: 'ดาวน์โหลดไฟล์',
    },
    drawer: {
      title: 'ประวัติรายการที่บันทึก (Saved Reports)',
      subtitle: 'จัดเก็บข้อมูลบนเว็บ (IndexedDB) เปิดดู แก้ไข ทำสำเนา หรือสำรองข้อมูล JSON',
      searchPlaceholder: 'ค้นหาชื่อหัวข้อ/โปรเจค, ไลน์, กระบวนการ, ผู้รับผิดชอบ...',
      allSixS: 'ทุกหมวดหมู่ 6ส',
      showingCount: (s, t) => `แสดง ${s} จากทั้งหมด ${t} รายการ`,
      exportJson: 'ส่งออกสำรอง JSON',
      importJson: 'กู้คืน JSON',
      emptyTitle: 'ไม่พบรายการที่ค้นหา',
      emptySubtitle: 'ลองเปลี่ยนคำค้นหา หรือกดปุ่ม "บันทึกลงเว็บ" เพื่อเพิ่มรายการใหม่',
      untitledLine: 'ไม่ระบุชื่อไลน์การผลิต',
      processPrefix: 'กระบวนการ:',
      ownerPrefix: 'ผู้รับผิดชอบ:',
      datePrefix: 'วันที่:',
      attachedFiles: (n) => `แนบ ${n} ไฟล์`,
      currentlyOpen: 'กำลังเปิดอยู่',
      noSixS: 'ไม่ได้เลือกหมวด 6ส',
      savedAt: 'บันทึกเมื่อ:',
      openEdit: 'เปิดแก้ไข',
      duplicate: 'ทำสำเนา',
      deleteBtn: 'ลบ',
      deleteConfirmTitle: 'ยืนยันการลบรายงาน',
      deleteConfirmMsg: (line, process) =>
        `คุณต้องการลบรายงาน "${line || 'ไม่ระบุชื่อไลน์'}" (${process || 'ไม่ระบุกระบวนการ'}) ออกจากระบบใช่หรือไม่?`,
      cancel: 'ยกเลิก',
      confirmDelete: 'ลบรายการ',
    },
    summary: {
      kicker: 'IE Kaizen Executive Summary',
      title: 'สรุปผลงานการปรับปรุงกิจกรรม 6ส และวิศวกรรมอุตสาหการ (IE Summary)',
      subtitle: 'รวบรวมตัวชี้วัดเชิงปริมาณ ความสูญเปล่า 7 ประการ เอกสารวิศวกรรมแนบ และโหมดนำเสนอสไลด์แบบครบมิติ',
      presentAllBtn: (count) => `เริ่มนำเสนอเต็มจอ (${count} สไลด์)`,
      cardTotalTitle: 'โครงการ Kaizen ที่บันทึก',
      cardTotalUnit: 'รายการ',
      cardTotalSub: (lines) => `ครอบคลุม ${lines} สายการผลิต / พื้นที่งาน`,
      cardStdTitle: 'กำหนดเป็นมาตรฐานแล้ว',
      cardStdSub: 'สถานะ Standardized พร้อมขยายผลหน้างาน',
      cardWasteTitle: 'มิติการลด 7 Wastes',
      cardWasteUnit: '/ 7 ประเภท',
      cardWasteTop: 'เด่นสุด:',
      cardWasteNone: 'ยังไม่ได้ระบุ Waste',
      cardAttachTitle: 'เอกสารแนบวิศวกรรม',
      cardAttachUnit: 'ไฟล์',
      cardAttachSub: 'CAD, PDF, Time Study และ SOP ประกอบรายงาน',
      chartSixSTitle: 'สัดส่วนการปรับปรุงตามเสาหลัก 6ส (6S Pillars Coverage)',
      chartWastesTitle: 'ความสูญเปล่า 7 ประการที่ลดได้ (7 Wastes Eliminated)',
      projectsUnit: 'โครงการ',
      tableTitle: 'ตารางสรุปผลงานและเอกสารอ้างอิงทุกโครงการ',
      tableSubtitle: 'คลิก "นำเสนอสไลด์นี้" เพื่อเปิดสไลด์แบบเต็มจอ หรือเปิดดูเอกสารวิศวกรรมที่แนบไว้ได้ทันที',
      searchPlaceholder: 'ค้นหาหัวข้อ/โปรเจค, ไลน์, กระบวนการ, KPI...',
      allSixS: 'ทุกหมวดหมู่ 6ส',
      allStatuses: 'ทุกสถานะโครงการ',
      emptyTitle: 'ไม่พบรายการโครงการตามเงื่อนไขที่กรอง',
      emptySubtitle: 'ลองล้างตัวกรองหรือกลับไปสร้างและบันทึกรายงานใหม่ในโหมดแก้ไข',
      presentThisBtn: 'นำเสนอสไลด์นี้',
      openEditBtn: 'เปิดแก้ไข / แนบไฟล์',
      slideCounter: (idx, total) => `สไลด์ ${idx} / ${total}`,
      prevSlide: 'ก่อนหน้า',
      nextSlide: 'ถัดไป',
      closePresent: 'ปิดนำเสนอ',
      zoomImage: 'ขยายภาพ',
      backToSlide: 'กลับสู่สไลด์',
      reducePrefix: 'ลด',
      attachHeader: 'เอกสารแนบประกอบการนำเสนอ:',
      kpiMotionShort: 'ระยะทาง:',
      kpiResultShort: 'ผลลัพธ์หลัก:',
      ideaTagPrefix: 'แนวคิด:',
    },
    weekly: {
      kicker: 'IE Department Weekly Kaizen Progress Tracker',
      title: 'ตารางสรุปความคืบหน้าการปรับปรุงงานรายสัปดาห์ (Weekly IE Summary)',
      subtitle: 'ติดตามจำนวน Case การปรับปรุงในแต่ละสัปดาห์ แยกสถานะเสร็จสิ้น (Standardized) และโปรเจครอดำเนินการของแผนก IE',
      exportCsvBtn: 'ส่งออก CSV (Excel)',
      printBtn: 'พิมพ์รายงานรายสัปดาห์',
      newCaseBtn: 'เพิ่ม Case ใหม่',
      cardWeeksTitle: 'จำนวนสัปดาห์ที่มีการปรับปรุง',
      cardWeeksUnit: 'สัปดาห์',
      cardWeeksSub: (avg) => `เฉลี่ย ${avg} Case / สัปดาห์`,
      cardTotalCasesTitle: 'Case ปรับปรุงทั้งหมด',
      cardTotalCasesUnit: 'Case',
      cardTotalCasesSub: 'รวมทุกสายการผลิตในช่วงที่เลือก',
      cardCompletedTitle: 'ปรับปรุงเสร็จสิ้นแล้ว',
      cardCompletedUnit: 'โปรเจค',
      cardCompletedSub: (pct) => `อัตราเสร็จสิ้น ${pct}% (Standardized)`,
      cardPendingTitle: 'โปรเจครอดำเนินการ',
      cardPendingUnit: 'โปรเจค',
      cardPendingSub: (p, i, t) => `เสนอแนะ ${p} · กำลังทำ ${i} · ทดลอง ${t}`,
      chartTitle: 'แนวโน้มจำนวน Case รายสัปดาห์ (เสร็จสิ้น vs รอดำเนินการ)',
      chartSubtitle: 'เปรียบเทียบปริมาณงานปรับปรุงที่ปิดงานได้และงานที่อยู่ระหว่างดำเนินการต่อสัปดาห์',
      chartCompletedLegend: 'เสร็จสิ้น (Standardized)',
      chartPendingLegend: 'รอดำเนินการ (Pending)',
      tableTitle: 'ตารางรายงานความคืบหน้าการปรับปรุงรายสัปดาห์ (Weekly Summary Table)',
      tableSubtitle: 'คลิกที่แถวสัปดาห์เพื่อดูรายการโปรเจคทั้งหมดในสัปดาห์นั้น หรืออัปเดตสถานะความคืบหน้าได้ทันที',
      searchPlaceholder: 'ค้นหาหัวข้อ/โปรเจค, ไลน์, ผู้รับผิดชอบ...',
      allLines: 'ทุกสายการผลิต',
      allYears: 'ทุกปี',
      pendingOnlyLabel: 'เฉพาะสัปดาห์ที่มีงานค้าง',
      sortNewest: 'สัปดาห์ล่าสุดก่อน',
      sortOldest: 'สัปดาห์แรกก่อน',
      colWeek: 'สัปดาห์ (Week)',
      colDateRange: 'ช่วงวันที่ (จ.–อา.)',
      colTotalCases: 'ปรับปรุงทั้งหมด',
      colCompleted: 'เสร็จสิ้น',
      colPendingTotal: 'รอดำเนินการรวม',
      colProposal: 'เสนอแนะ',
      colInProgress: 'กำลังทำ',
      colTrial: 'ทดลอง',
      colRate: 'ความคืบหน้า (%)',
      colLines: 'ไลน์ผลิต / พื้นที่',
      colAction: 'รายละเอียด',
      expandCases: 'ดูรายการ',
      collapseCases: 'ซ่อน',
      totalRowLabel: 'รวมทั้งหมด (Total)',
      emptyTitle: 'ยังไม่มีข้อมูลรายงานตามเงื่อนไขที่เลือก',
      emptySubtitle: 'ลองล้างตัวกรอง หรือสร้างและบันทึก Case การปรับปรุงใหม่ในหน้าแก้ไข',
      drilldownHeader: (weekLabel, count) => `รายการโปรเจคประจำสัปดาห์ ${weekLabel} (${count} Case)`,
      colProject: 'หัวข้อ / โปรเจค Kaizen',
      colLineProcess: 'ไลน์ผลิต / กระบวนการ',
      colOwner: 'ผู้รับผิดชอบ',
      colDate: 'วันที่',
      colStatus: 'สถานะงาน (อัปเดตได้)',
      colKpi: 'ผลลัพธ์ / KPI หลัก',
      colManage: 'จัดการ',
      openEditorShort: 'เปิดแก้ไข',
      casesUnit: 'Case',
      projectsUnit: 'โปรเจค',
    },
    showcase: {
      kicker: 'Haier Thailand Factory Excellence · IE Technical Showcase',
      heroTitle: 'ตัวอย่างผลงานการปรับปรุง 6ส และไคเซ็นในโรงงาน (Factory 6S & Kaizen)',
      heroSubtitle:
        'ต้นแบบการออกแบบและยกระดับสายการผลิตโดยแผนก IE Technical เพื่อลดความสูญเปล่า เพิ่มประสิทธิภาพ Cycle Time ความปลอดภัย และมาตรฐานหน้างานระดับมืออาชีพ',
      heroCreateBtn: 'สร้างรายงาน Kaizen ใหม่',
      heroSummaryBtn: 'ดูสรุปผล Portfolio IE',
      highlightCards: [
        {
          label: 'ลด Cycle Time เฉลี่ย',
          value: '-24.5%',
          desc: 'ลดเวลาสูญเปล่าในการค้นหาและหยิบจับชิ้นส่วน',
        },
        {
          label: 'ลดระยะทางเดินหน้างาน',
          value: '-88.0%',
          desc: 'จัดวาง Point-of-Use และ Flow Rack ชิดไลน์ผลิต',
        },
        {
          label: 'มาตรฐานความปลอดภัย & คุณภาพ',
          value: '100% FIFO',
          desc: 'ป้องกันรอยขีดข่วน ความผิดพลาด และลดความเมื่อยล้า',
        },
        {
          label: 'แนวทางวิศวกรรมหลัก',
          value: '6S + ECRS',
          desc: 'ผสานกลไกวิศวกรรมเข้ากับมาตรฐาน Visual Control',
        },
      ],
      casesHeading: 'กรณีศึกษาการปรับปรุงจริงในโรงงาน (Factory Kaizen Case Studies)',
      casesSubheading:
        'คลิกภาพเพื่อขยายดูรายละเอียดผังวิศวกรรม หรือนำกรณีศึกษาไปใช้เป็นเทมเพลตตั้งต้นในการสร้างรายงานใหม่ได้ทันที',
      filterAll: 'ทั้งหมด',
      useAsTemplate: 'นำไปใช้เป็นเทมเพลตแก้ไข',
      exportCasePng: 'ส่งออกสไลด์ PNG',
      zoomDiagram: 'ขยายดูผังวิศวกรรม',
      principleLabel: 'หลักการวิศวกรรม:',
      specLabel: 'สเปก / พารามิเตอร์:',
      solutionLabel: 'แนวทางแก้ไขเชิงวิศวกรรม:',
      problemShort: 'สภาพเดิม / ปัญหา (Before)',
      afterShort: 'หลังปรับปรุง (After)',
      resultShort: 'ผลลัพธ์เชิงปริมาณ (Impact)',
      sixSFrameworkTitle: 'เสาหลักมาตรฐาน 6ส ในโรงงาน Haier Thailand',
      sixSFrameworkSub: 'ยกระดับพื้นที่ทำงานจากความสะอาดสู่ระบบควบคุมด้วยสายตาและความปลอดภัย',
      sixSCards: [
        { code: '1S', title: 'สะสาง (Seiri)', desc: 'แยกของจำเป็นและไม่จำเป็น กำจัดสต็อกค้างหน้าไลน์' },
        { code: '2S', title: 'สะดวก (Seiton)', desc: 'Shadow Board, ตีเส้นแบ่งโซน และ FIFO Flow Rack หยิบง่ายใน 1 วินาที' },
        { code: '3S', title: 'สะอาด (Seiso)', desc: 'จุดตรวจเช็คทำความสะอาดควบคู่บำรุงรักษาเครื่องจักรเบื้องต้น' },
        { code: '4S', title: 'สุขลักษณะ (Seiketsu)', desc: 'สร้างมาตรฐานป้ายสี Min-Max และ Visual Control ให้เป็นระบบเดียวกัน' },
        { code: '5S', title: 'สร้างนิสัย (Shitsuke)', desc: 'ตรวจประเมินรายสัปดาห์และรักษาวินัยตามมาตรฐานงาน (SOP)' },
        { code: '6S', title: 'ปลอดภัย (Safety)', desc: 'ยกสายลมเหนือศีรษะ ติดยางรองกันกระแทก และปรับระดับ Ergonomics' },
      ],
      ecrsTitle: 'กระบวนการออกแบบแนวทาง Idea Improve ด้วยหลัก ECRS',
      ecrsSub: 'กรอบคิดของวิศวกร IE ในการออกแบบอุปกรณ์และปรับปรุงสถานีงานอย่างยั่งยืน',
      ecrsSteps: [
        { letter: 'E', title: 'Eliminate (กำจัด)', desc: 'ตัดการเดินเบิกของ การค้นหาเครื่องมือ และการเคลื่อนไหวที่สูญเปล่า' },
        { letter: 'C', title: 'Combine (รวม)', desc: 'รวมจุดป้อนชิ้นส่วนและจุดส่งคืนถาดเปล่าไว้ในรถเข็นเดียวแบบ 2-Tier' },
        { letter: 'R', title: 'Rearrange (จัดใหม่)', desc: 'ย้ายอะไหล่เข้าใกล้จุดประกอบในระยะ Golden Zone (≤ 45 ซม.)' },
        { letter: 'S', title: 'Simplify (ทำให้ง่าย)', desc: 'ใช้รางเอียง Gravity 10°–12° และ Fixture Poka-Yoke ป้องกันงานเสีย' },
      ],
    },
    toasts: {
      loadedTemplate: (name) => `โหลดเทมเพลต "${name}" เข้าสู่ตัวแก้ไขเรียบร้อย`,
      newPageOpened: 'เปิดหน้ากระดาษใหม่เรียบร้อย',
      savedSuccess: 'บันทึกข้อมูลและเอกสารแนบลงเว็บสำเร็จ!',
      saveError: 'เกิดข้อผิดพลาดในการบันทึกข้อมูล',
      exportPngSuccess: 'ส่งออกไฟล์ภาพสไลด์ 6S (PNG ความคมชัดสูง) สำเร็จ!',
      exportPngError: 'เกิดข้อผิดพลาดในการสร้างไฟล์ PNG',
      loadedReport: (line) => `เปิดรายงาน "${line}" เรียบร้อย`,
      duplicated: 'ทำสำเนารายงานเรียบร้อยแล้ว',
      deleted: 'ลบรายการออกจากระบบแล้ว',
      noBackupData: 'ยังไม่มีข้อมูลสำหรับส่งออก',
      exportedJson: (count) => `ส่งออกไฟล์สำรองข้อมูล ${count} รายการเรียบร้อย`,
      restoredJson: (count) => `กู้คืนข้อมูลสำเร็จ ${count} รายการ!`,
      invalidJson: 'รูปแบบไฟล์ JSON ไม่ถูกต้อง',
      attachedFiles: (count) => `แนบไฟล์ ${count} รายการเรียบร้อย (กด "บันทึกลงเว็บ" เพื่อเก็บถาวร)`,
      skippedLargeFiles: (count) => `ข้าม ${count} ไฟล์ที่มีขนาดเกิน 15 MB`,
      removedAttachment: 'นำไฟล์แนบออกจากรายงานแล้ว',
      onlyImagesAllowed: 'กรุณาเลือกไฟล์รูปภาพเท่านั้น (JPG, PNG, WebP)',
      imageUploaded: (side) => `อัปโหลดและปรับขนาดรูป${side}เรียบร้อย`,
      imageReadError: 'ไม่สามารถอ่านไฟล์รูปภาพได้',
      imageRemoved: 'ลบรูปภาพเรียบร้อย',
      translatedSuccess: (langLabel) => `แปลรายละเอียดทั้งหมดเป็น${langLabel}เรียบร้อย`,
      translateEmpty: 'กรุณาพิมพ์รายละเอียดในฟอร์มก่อนกดแปลภาษา',
      translateError: (msg) => `ไม่สามารถแปลภาษาได้: ${msg}`,
      revertedOriginal: 'คืนค่าข้อความต้นฉบับเดิมเรียบร้อย',
      statusUpdated: 'อัปเดตสถานะความคืบหน้าโปรเจคเรียบร้อยแล้ว',
    },
  },
  zh: {
    brandLockup: 'IE Technical 工程部编制',
    brandSlideLockup: 'Haier 泰国 · IE Technical 工程部',
    footerLeft: 'IE Technical 工程部编制',
    footerRight: '6S 改善与工业工程可视化管理系统 (IE Kaizen Visual System)',
    nav: {
      editor: '编辑报告 & 附件',
      summary: 'IE 汇总 & 演示',
      weekly: 'IE 周报进度 (Weekly)',
      showcase: '工厂 6S & Kaizen 示范',
    },
    toolbar: {
      newReport: '新建报告',
      save: '保存到网页',
      saving: '正在保存...',
      savedList: '历史记录',
      showIdea: '显示 Idea Improve',
      hideIdea: '隐藏 Idea Improve',
      showKpi: '显示 IE KPI 栏',
      hideKpi: '隐藏 IE KPI 栏',
      exportPng: '导出 PNG',
      exportingPng: '生成 PNG 中...',
      printPdf: '打印 / PDF',
      backupJson: '备份 JSON',
      modeEditing: '正在编辑',
      modeCreating: '新建报告中',
      statusReady: '就绪',
      statusUnsaved: '已修改（未保存）',
      statusSavedAt: '已保存',
      statusLoaded: '已从系统加载数据',
      statusLoadedLineA: '已添加并加载 Line A 数据',
      statusReadyNew: '准备新建报告',
      translateContentBtn: '翻译填写内容',
      translatingContent: '正在翻译...',
    },
    slide: {
      titlePlaceholder: '6S 改善活动前后对比报告 (6S Kaizen Before & After)',
      projectLabel: '项目 / 改善主题:',
      projectPlaceholder: '请输入具体的改善课题或项目名称（例如：PU 发泡线 FIFO 流利车改造）...',
      lineLabel: '生产线名称:',
      linePlaceholder: '请输入生产线名称...',
      processLabel: '工序/工位:',
      processPlaceholder: '请输入工位或工序...',
      dateLabel: '日期:',
      datePlaceholder: 'YYYY-MM-DD',
      ownerLabel: '负责人:',
      ownerPlaceholder: '请输入负责人姓名...',
      beforeBadge: '改善前 (BEFORE)',
      afterBadge: '改善后 (AFTER)',
      ideaBadge: 'IDEA IMPROVE (工程改善构想)',
      beforePhotoPlaceholder: '点击选择改善前现场照片',
      afterPhotoPlaceholder: '点击选择改善后现场照片',
      ideaPhotoPlaceholder: '点击上传图纸 / CAD / Idea Improve 示意图',
      dropOrPasteHint: '或拖拽图片到此处 / 按 Ctrl+V 粘贴截图',
      fitContain: '完整适应 (Contain)',
      fitCover: '填充裁剪 (Cover)',
      deletePhoto: '删除图片',
      problemLabel: '现存问题 (Problem):',
      problemPlaceholder: '描述现场问题、杂乱现象、七大浪费 (Waste) 或安全隐患...',
      countermeasureLabel: '改善对策 (Countermeasure):',
      countermeasurePlaceholder: '填写改善措施，如制作形迹管理板、划线定位、目视化看板、先进先出(FIFO)...',
      ideaPrincipleLabel: '工程原则:',
      ideaPrinciplePlaceholder: '选择或输入工程原则（如 ECRS / FIFO / 防呆）',
      ideaSpecLabel: '工程规格/参数:',
      ideaSpecPlaceholder: '尺寸、材质、倾角、伸手距离（如 160×70cm，倾角12°）',
      ideaSolutionLabel: '工程改善方案与原理 (Engineering Solution):',
      ideaSolutionPlaceholder: '说明机械/工装设计原理、消除浪费要点及效率提升机理...',
      kpiCtLabel: '节拍 Cycle Time: 前 → 后',
      kpiCtPlaceholder: '例如 45s → 30s (-33%)',
      kpiMotionLabel: '走动/取料距离 (米)',
      kpiMotionPlaceholder: '例如 5.0m → 0.5m (-90%)',
      kpiSpaceLabel: '节约空间 (㎡)',
      kpiSpacePlaceholder: '例如 释放空间 2.5 ㎡',
      kpiSafetyLabel: '安全 / 人因工程',
      kpiSafetyPlaceholder: '例如 消除绊倒风险 100%',
      kpiSavingLabel: '效率提升 / 成本节约',
      kpiSavingPlaceholder: '例如 UPH +22% / 降本增效',
      resultLabel: '改善成效与核心指标 (Result / KPI Impact):',
      resultPlaceholder: '总结改善后的量化成果、产能提升与现场标准化成效...',
      sixSLabel: '6S 活动类别 (6S Pillars):',
      wastesLabel: '消除七大浪费 (7 Wastes Eliminated):',
      noPhotoText: '暂无图片',
      translateBarLabel: '一键切换/翻译所有输入详细内容（便于外籍人员阅读）:',
      revertOriginal: '还原原文',
    },
    attachments: {
      title: '工程附件与支撑文件 (Engineering Attachments)',
      fileCountUnit: '个文件',
      subtitle: '可附加 CAD/PDF 设计图纸、工时测算表 (Excel/CSV)、SOP/WI 作业指导书或现场证据文件并保存至网页演示',
      attachBtn: '添加附件',
      dropTitle: '点击选择文件或将文件拖拽至此处上传',
      dropSubtitle: '支持 PDF、Excel/CSV (Time Study)、Word/PPT、CAD 图纸 (DWG/DXF) 及图片（单文件最大 15 MB）',
      addMore: '+ 点击或拖拽继续添加工程附件',
      openPreview: '预览',
      download: '下载',
      remove: '移除附件',
      unsupportedTitle: '浏览器暂不支持直接在线预览此格式',
      unsupportedDesc: '支持图片、PDF 及文本/CSV 在线预览 — 您可立即下载并在专业工程软件中打开。',
      downloadFileBtn: '下载文件',
    },
    drawer: {
      title: '已保存报告记录 (Saved Reports)',
      subtitle: '本地 IndexedDB 持久化存储，支持查看、编辑、复制及 JSON 备份恢复',
      searchPlaceholder: '搜索项目主题、产线、工序、负责人...',
      allSixS: '全部 6S 类别',
      showingCount: (s, t) => `显示 ${s} / 共 ${t} 条记录`,
      exportJson: '导出 JSON 备份',
      importJson: '导入 JSON 恢复',
      emptyTitle: '未找到匹配的记录',
      emptySubtitle: '请尝试修改搜索条件，或点击“保存到网页”创建新记录',
      untitledLine: '未命名生产线',
      processPrefix: '工序:',
      ownerPrefix: '负责人:',
      datePrefix: '日期:',
      attachedFiles: (n) => `${n} 个附件`,
      currentlyOpen: '当前打开',
      noSixS: '未选择 6S 类别',
      savedAt: '保存时间:',
      openEdit: '打开编辑',
      duplicate: '复制副本',
      deleteBtn: '删除',
      deleteConfirmTitle: '确认删除报告',
      deleteConfirmMsg: (line, process) =>
        `确定要从系统中删除“${line || '未命名产线'}”（${process || '未指定工序'}）吗？`,
      cancel: '取消',
      confirmDelete: '确认删除',
    },
    summary: {
      kicker: 'IE Kaizen Executive Summary',
      title: '6S 与工业工程改善成果汇总及演示 (IE Summary)',
      subtitle: '多维度聚合量化 KPI、七大浪费消除、工程支撑附件与全屏幻灯片汇报模式',
      presentAllBtn: (count) => `全屏演示 (${count} 页)`,
      cardTotalTitle: '已记录改善项目',
      cardTotalUnit: '项',
      cardTotalSub: (lines) => `覆盖 ${lines} 条产线 / 作业区`,
      cardStdTitle: '已完成标准化',
      cardStdSub: '处于 Standardized 状态，可横向推广',
      cardWasteTitle: '七大浪费覆盖维度',
      cardWasteUnit: '/ 7 类',
      cardWasteTop: '主要消除:',
      cardWasteNone: '暂未标注浪费类别',
      cardAttachTitle: '工程技术附件',
      cardAttachUnit: '个',
      cardAttachSub: 'CAD 图纸、PDF、工时表与 SOP 文件',
      chartSixSTitle: '6S 支柱改善分布 (6S Pillars Coverage)',
      chartWastesTitle: '消除七大浪费统计 (7 Wastes Eliminated)',
      projectsUnit: '项',
      tableTitle: '全部改善项目与参考附件汇总表',
      tableSubtitle: '点击“演示此页”进入全屏汇报，或直接预览工程技术附件',
      searchPlaceholder: '搜索项目主题、产线、工序、KPI...',
      allSixS: '全部 6S 类别',
      allStatuses: '全部项目状态',
      emptyTitle: '没有符合筛选条件的改善项目',
      emptySubtitle: '请清除筛选条件或返回编辑模式创建并保存新报告',
      presentThisBtn: '演示此页',
      openEditBtn: '编辑 / 管理附件',
      slideCounter: (idx, total) => `第 ${idx} / ${total} 页`,
      prevSlide: '上一页',
      nextSlide: '下一页',
      closePresent: '退出演示',
      zoomImage: '放大查看',
      backToSlide: '返回幻灯片',
      reducePrefix: '消除',
      attachHeader: '演示支撑工程附件:',
      kpiMotionShort: '距离:',
      kpiResultShort: '核心成果:',
      ideaTagPrefix: '工程原则:',
    },
    weekly: {
      kicker: 'IE Department Weekly Kaizen Progress Tracker',
      title: 'IE 部门每周改善进度汇总表 (Weekly IE Summary)',
      subtitle: '按周统计改善案例总数、已完成（标准化）项目数与待推进（进行中）项目进度',
      exportCsvBtn: '导出 CSV (Excel)',
      printBtn: '打印周报',
      newCaseBtn: '新建改善 Case',
      cardWeeksTitle: '统计周数',
      cardWeeksUnit: '周',
      cardWeeksSub: (avg) => `平均每周 ${avg} 个 Case`,
      cardTotalCasesTitle: '累计改善 Case 总数',
      cardTotalCasesUnit: 'Case',
      cardTotalCasesSub: '覆盖筛选范围内的全部产线',
      cardCompletedTitle: '已完成项目',
      cardCompletedUnit: '项',
      cardCompletedSub: (pct) => `完成率 ${pct}% (Standardized)`,
      cardPendingTitle: '待推进 / 进行中项目',
      cardPendingUnit: '项',
      cardPendingSub: (p, i, t) => `提案 ${p} · 进行中 ${i} · 试运行 ${t}`,
      chartTitle: '每周改善案例趋势（已完成 vs 待推进）',
      chartSubtitle: '直观对比每周已闭环标准化的项目与持续跟进中的项目数量',
      chartCompletedLegend: '已完成 (Standardized)',
      chartPendingLegend: '待推进 (Pending)',
      tableTitle: 'IE 每周改善进度明细汇总表 (Weekly Summary Table)',
      tableSubtitle: '点击任意周次行可展开该周全部改善项目明细，并支持直接更新项目状态',
      searchPlaceholder: '搜索项目主题、产线、负责人...',
      allLines: '全部产线',
      allYears: '全部年份',
      pendingOnlyLabel: '仅显示有待办项目的周',
      sortNewest: '最新周次优先',
      sortOldest: '最早周次优先',
      colWeek: '周次 (Week)',
      colDateRange: '起止日期 (周一至周日)',
      colTotalCases: '改善总 Case',
      colCompleted: '已完成',
      colPendingTotal: '待推进合计',
      colProposal: '提案中',
      colInProgress: '推进中',
      colTrial: '试运行',
      colRate: '完成率 (%)',
      colLines: '涉及产线',
      colAction: '操作',
      expandCases: '查看明细',
      collapseCases: '收起',
      totalRowLabel: '总计 (Total)',
      emptyTitle: '暂无符合筛选条件的周报数据',
      emptySubtitle: '请清除筛选条件，或在编辑页面创建并保存新的改善报告',
      drilldownHeader: (weekLabel, count) => `${weekLabel} 改善项目明细（共 ${count} 个 Case）`,
      colProject: '改善项目 / 课题名称',
      colLineProcess: '产线 / 工序',
      colOwner: '负责人',
      colDate: '日期',
      colStatus: '项目状态（可直接切换）',
      colKpi: '核心成效 / KPI',
      colManage: '管理',
      openEditorShort: '打开编辑',
      casesUnit: 'Case',
      projectsUnit: '项',
    },
    showcase: {
      kicker: 'Haier Thailand Factory Excellence · IE Technical Showcase',
      heroTitle: '海尔泰国工厂 6S 与 Kaizen 精益改善标杆案例展示',
      heroSubtitle:
        '由 IE Technical 工程部主导设计的工厂现场升级示范，聚焦消除浪费、缩短作业节拍、保障人因安全与建立可视化精益标准',
      heroCreateBtn: '新建 Kaizen 报告',
      heroSummaryBtn: '查看 IE 汇总看板',
      highlightCards: [
        {
          label: '平均节拍缩减',
          value: '-24.5%',
          desc: '消除寻找工具与往返取料产生的非增值时间',
        },
        {
          label: '作业走动距离降低',
          value: '-88.0%',
          desc: '线边点对点供料与重力滑道货架布局优化',
        },
        {
          label: '质量防护与先进先出',
          value: '100% FIFO',
          desc: '防刮擦缓冲设计、防错治具与零混料流转',
        },
        {
          label: '核心 IE 工程方法',
          value: '6S + ECRS',
          desc: '工程化机构设计与现场目视化管理深度结合',
        },
      ],
      casesHeading: '工厂实战改善标杆案例 (Factory Kaizen Case Studies)',
      casesSubheading:
        '点击图片可放大检视工程图纸细节，或一键将任意标杆案例导入编辑器作为标准模板复用',
      filterAll: '全部案例',
      useAsTemplate: '作为模板载入编辑',
      exportCasePng: '导出此案例 PNG',
      zoomDiagram: '放大查看工程图',
      principleLabel: '工程原则:',
      specLabel: '规格参数:',
      solutionLabel: '工程解决方案:',
      problemShort: '改善前问题 (Before)',
      afterShort: '改善后状态 (After)',
      resultShort: '量化收益 (Impact)',
      sixSFrameworkTitle: '海尔泰国工厂 6S 精益现场标准体系',
      sixSFrameworkSub: '从清理整顿升级为标准化目视管控与全员人因安全文化',
      sixSCards: [
        { code: '1S', title: '整理 (Seiri)', desc: '区分必需与非必需品，清理产线冗余物料与积压库存' },
        { code: '2S', title: '整顿 (Seiton)', desc: '形迹管理板、区域划线定位与 FIFO 重力流利架实现1秒取用' },
        { code: '3S', title: '清扫 (Seiso)', desc: '日常清扫点检结合设备自主保全，及时消除微缺陷' },
        { code: '4S', title: '清洁 (Seiketsu)', desc: '统一 Min-Max 色彩看板与目视化标准，固化改善成果' },
        { code: '5S', title: '素养 (Shitsuke)', desc: '常态化巡检稽核与标准化作业 (SOP) 习惯养成' },
        { code: '6S', title: '安全 (Safety)', desc: '风管高空悬吊、防撞护垫防护与人因黄金操作区优化' },
      ],
      ecrsTitle: 'ECRS 工业工程 Idea Improve 设计方法论',
      ecrsSub: 'IE 工程师系统性构建高效改善方案的四步工程准则',
      ecrsSteps: [
        { letter: 'E', title: 'Eliminate (取消)', desc: '消除找料走动、低头弯腰及多余搬运等无价值动作' },
        { letter: 'C', title: 'Combine (合并)', desc: '双层工装车集成上层供料与下层空箱回流，一次完成物流循环' },
        { letter: 'R', title: 'Rearrange (重排)', desc: '按装配顺序 1-2-3 重排工具与物料，压缩伸手半径至 ≤ 45cm' },
        { letter: 'S', title: 'Simplify (简化)', desc: '采用 10°–12° 重力滑道与防呆定位治具，降低操作难度与出错率' },
      ],
    },
    toasts: {
      loadedTemplate: (name) => `已将模板“${name}”载入编辑器`,
      newPageOpened: '已新建空白报告',
      savedSuccess: '报告及工程附件已成功保存至网页！',
      saveError: '保存数据时发生错误',
      exportPngSuccess: '高清 6S 改善幻灯片 PNG 导出成功！',
      exportPngError: '生成 PNG 图片时发生错误',
      loadedReport: (line) => `已打开报告“${line}”`,
      duplicated: '已复制报告副本',
      deleted: '已从系统删除该报告',
      noBackupData: '暂无可导出的报告数据',
      exportedJson: (count) => `已导出 ${count} 条报告备份文件`,
      restoredJson: (count) => `成功恢复 ${count} 条报告数据！`,
      invalidJson: 'JSON 文件格式无效',
      attachedFiles: (count) => `已添加 ${count} 个附件（请点击“保存到网页”永久保存）`,
      skippedLargeFiles: (count) => `已跳过 ${count} 个超过 15 MB 的文件`,
      removedAttachment: '已移除该附件',
      onlyImagesAllowed: '请选择图片文件（JPG、PNG、WebP）',
      imageUploaded: (side) => `已上传并优化${side}图片`,
      imageReadError: '无法读取所选图片文件',
      imageRemoved: '已删除图片',
      translatedSuccess: (langLabel) => `已将全部填写内容翻译为${langLabel}`,
      translateEmpty: '请先在表单中填写需要翻译的内容',
      translateError: (msg) => `翻译失败: ${msg}`,
      revertedOriginal: '已还原为翻译前的原始内容',
      statusUpdated: '项目进度状态已更新',
    },
  },
  en: {
    brandLockup: 'Prepared by IE Technical Dept.',
    brandSlideLockup: 'Haier Thailand · IE Technical Dept.',
    footerLeft: 'Prepared by IE Technical Dept.',
    footerRight: '6S Kaizen & Industrial Engineering Visual Management System',
    nav: {
      editor: 'Slide Editor & Files',
      summary: 'IE Summary & Deck',
      weekly: 'Weekly Summary',
      showcase: 'Factory 6S Showcase',
    },
    toolbar: {
      newReport: 'New Sheet',
      save: 'Save to Web',
      saving: 'Saving...',
      savedList: 'Saved Reports',
      showIdea: 'Show Idea Improve',
      hideIdea: 'Hide Idea Improve',
      showKpi: 'Show IE KPI Bar',
      hideKpi: 'Hide IE KPI Bar',
      exportPng: 'Export PNG',
      exportingPng: 'Exporting PNG...',
      printPdf: 'Print / PDF',
      backupJson: 'Backup JSON',
      modeEditing: 'Editing',
      modeCreating: 'New Report Draft',
      statusReady: 'Ready',
      statusUnsaved: 'Unsaved Changes',
      statusSavedAt: 'Saved',
      statusLoaded: 'Loaded from Storage',
      statusLoadedLineA: 'Line A Record Loaded',
      statusReadyNew: 'Ready for New Report',
      translateContentBtn: 'Translate Fields',
      translatingContent: 'Translating...',
    },
    slide: {
      titlePlaceholder: '6S Kaizen Workplace Improvement Report (Before & After)',
      projectLabel: 'Topic / Project Title:',
      projectPlaceholder: 'Enter clear Kaizen topic or project title (e.g. Line A FIFO Flow Cart)...',
      lineLabel: 'Production Line:',
      linePlaceholder: 'Enter production line...',
      processLabel: 'Process / Station:',
      processPlaceholder: 'Enter station or step...',
      dateLabel: 'Date:',
      datePlaceholder: 'YYYY-MM-DD',
      ownerLabel: 'Owner / Team:',
      ownerPlaceholder: 'Responsible engineer/team...',
      beforeBadge: 'BEFORE (Problem State)',
      afterBadge: 'AFTER (Improved State)',
      ideaBadge: 'IDEA IMPROVE (Engineering Concept)',
      beforePhotoPlaceholder: 'Click to upload BEFORE photo',
      afterPhotoPlaceholder: 'Click to upload AFTER photo',
      ideaPhotoPlaceholder: 'Click to upload CAD / Sketch / Idea Improve diagram',
      dropOrPasteHint: 'Or drag & drop image / press Ctrl+V to paste',
      fitContain: 'Fit (Contain)',
      fitCover: 'Fill (Cover)',
      deletePhoto: 'Remove',
      problemLabel: 'Problem Identified:',
      problemPlaceholder: 'Describe abnormalities, 7 wastes, clutter, or ergonomic/safety hazards...',
      countermeasureLabel: 'Countermeasure Implemented:',
      countermeasurePlaceholder: 'Describe engineering actions: Shadow Board, floor marking, visual control, FIFO flow...',
      ideaPrincipleLabel: 'Engineering Principle:',
      ideaPrinciplePlaceholder: 'Select or enter principle (e.g. ECRS / FIFO / Poka-Yoke)',
      ideaSpecLabel: 'Specs / Parameters:',
      ideaSpecPlaceholder: 'Dimensions, material, slope, reach (e.g. 160×70 cm, 12° slope)',
      ideaSolutionLabel: 'Engineering Solution & Mechanism:',
      ideaSolutionPlaceholder: 'Specify mechanical design, waste elimination mechanism, and shop-floor effectiveness...',
      kpiCtLabel: 'Cycle Time: Before → After',
      kpiCtPlaceholder: 'e.g. 45s → 30s (-33%)',
      kpiMotionLabel: 'Motion / Walk Distance (m)',
      kpiMotionPlaceholder: 'e.g. 5.0m → 0.5m (-90%)',
      kpiSpaceLabel: 'Floor Space Saved (sqm)',
      kpiSpacePlaceholder: 'e.g. Reclaimed 2.5 sqm',
      kpiSafetyLabel: 'Safety / Ergonomics',
      kpiSafetyPlaceholder: 'e.g. 100% trip hazard eliminated',
      kpiSavingLabel: 'Productivity / Cost Saving',
      kpiSavingPlaceholder: 'e.g. +22% UPH / Cost reduction',
      resultLabel: 'Result & Quantitative KPI Impact:',
      resultPlaceholder: 'Summarize measurable cycle time, productivity, safety, and quality gains...',
      sixSLabel: '6S Pillars Covered:',
      wastesLabel: '7 Wastes Eliminated:',
      noPhotoText: 'No Image',
      translateBarLabel: 'Translate All Typed Content (for International Readers):',
      revertOriginal: 'Revert Original',
    },
    attachments: {
      title: 'Engineering Supporting Attachments',
      fileCountUnit: 'files',
      subtitle: 'Attach CAD/PDF drawings, Time Study sheets (Excel/CSV), SOP/WI documents, or photo evidence for presentation',
      attachBtn: 'Attach Files',
      dropTitle: 'Click to select or drag & drop engineering files here',
      dropSubtitle: 'Supports PDF, Excel/CSV (Time Study), Word/PPT, CAD (DWG/DXF), and images (up to 15 MB/file)',
      addMore: '+ Click or drag & drop to attach more files',
      openPreview: 'Preview',
      download: 'Download',
      remove: 'Remove attachment',
      unsupportedTitle: 'Direct browser preview unavailable for this file type',
      unsupportedDesc: 'Images, PDFs, and CSV/text files preview inline — download this file to open it in your engineering software.',
      downloadFileBtn: 'Download File',
    },
    drawer: {
      title: 'Saved Kaizen Reports',
      subtitle: 'Persisted in browser IndexedDB — open, edit, duplicate, or export JSON backups',
      searchPlaceholder: 'Search project title, line, process, owner...',
      allSixS: 'All 6S Pillars',
      showingCount: (s, t) => `Showing ${s} of ${t} reports`,
      exportJson: 'Export JSON Backup',
      importJson: 'Restore JSON',
      emptyTitle: 'No matching reports found',
      emptySubtitle: 'Adjust your search query or click "Save to Web" to store a new report',
      untitledLine: 'Untitled Production Line',
      processPrefix: 'Process:',
      ownerPrefix: 'Owner:',
      datePrefix: 'Date:',
      attachedFiles: (n) => `${n} files`,
      currentlyOpen: 'Currently Open',
      noSixS: 'No 6S Pillar tagged',
      savedAt: 'Saved:',
      openEdit: 'Open & Edit',
      duplicate: 'Duplicate',
      deleteBtn: 'Delete',
      deleteConfirmTitle: 'Confirm Report Deletion',
      deleteConfirmMsg: (line, process) =>
        `Delete report "${line || 'Untitled Line'}" (${process || 'Unspecified Process'}) from saved records?`,
      cancel: 'Cancel',
      confirmDelete: 'Delete Report',
    },
    summary: {
      kicker: 'IE Kaizen Executive Summary',
      title: '6S & Industrial Engineering Kaizen Portfolio Summary',
      subtitle: 'Consolidated KPI impact, 7 Wastes elimination, engineering attachments, and fullscreen slide deck presentation',
      presentAllBtn: (count) => `Start Fullscreen Deck (${count} Slides)`,
      cardTotalTitle: 'Recorded Kaizen Projects',
      cardTotalUnit: 'projects',
      cardTotalSub: (lines) => `Across ${lines} production lines / stations`,
      cardStdTitle: 'Standardized Solutions',
      cardStdSub: 'Standardized status ready for horizontal deployment',
      cardWasteTitle: '7 Wastes Coverage',
      cardWasteUnit: '/ 7 wastes',
      cardWasteTop: 'Top impact:',
      cardWasteNone: 'No waste tagged yet',
      cardAttachTitle: 'Engineering Attachments',
      cardAttachUnit: 'files',
      cardAttachSub: 'CAD drawings, PDFs, Time Study & SOP docs',
      chartSixSTitle: 'Improvement Coverage by 6S Pillars',
      chartWastesTitle: '7 Wastes Eliminated Breakdown',
      projectsUnit: 'projects',
      tableTitle: 'All Kaizen Projects & Engineering References',
      tableSubtitle: 'Click "Present Slide" for fullscreen deck mode or preview attached engineering documents directly',
      searchPlaceholder: 'Search project title, line, process, KPI...',
      allSixS: 'All 6S Pillars',
      allStatuses: 'All Project Statuses',
      emptyTitle: 'No projects match the active filters',
      emptySubtitle: 'Clear your filters or create and save a new report in the editor',
      presentThisBtn: 'Present Slide',
      openEditBtn: 'Edit / Attach Files',
      slideCounter: (idx, total) => `Slide ${idx} / ${total}`,
      prevSlide: 'Previous',
      nextSlide: 'Next',
      closePresent: 'Exit Deck',
      zoomImage: 'Expand',
      backToSlide: 'Back to Slide',
      reducePrefix: 'Reduced',
      attachHeader: 'Supporting Presentation Attachments:',
      kpiMotionShort: 'Motion:',
      kpiResultShort: 'Key Impact:',
      ideaTagPrefix: 'Idea:',
    },
    weekly: {
      kicker: 'IE Department Weekly Kaizen Progress Tracker',
      title: 'IE Weekly Kaizen Improvement Progress Summary',
      subtitle: 'Track weekly Kaizen case volume, completed (Standardized) projects, and pending work across production lines',
      exportCsvBtn: 'Export CSV (Excel)',
      printBtn: 'Print Weekly Report',
      newCaseBtn: 'New Kaizen Case',
      cardWeeksTitle: 'Active Reporting Weeks',
      cardWeeksUnit: 'weeks',
      cardWeeksSub: (avg) => `Avg. ${avg} cases / week`,
      cardTotalCasesTitle: 'Total Kaizen Cases',
      cardTotalCasesUnit: 'cases',
      cardTotalCasesSub: 'Across filtered production lines',
      cardCompletedTitle: 'Completed Projects',
      cardCompletedUnit: 'projects',
      cardCompletedSub: (pct) => `${pct}% completion rate (Standardized)`,
      cardPendingTitle: 'Pending Projects',
      cardPendingUnit: 'projects',
      cardPendingSub: (p, i, t) => `Proposal ${p} · In Progress ${i} · Trial ${t}`,
      chartTitle: 'Weekly Improvement Velocity (Completed vs Pending)',
      chartSubtitle: 'Week-over-week comparison of standardized completions and open Kaizen projects',
      chartCompletedLegend: 'Completed (Standardized)',
      chartPendingLegend: 'Pending (Open)',
      tableTitle: 'Weekly IE Improvement Summary Table',
      tableSubtitle: 'Click any week row to inspect individual projects or update project status directly',
      searchPlaceholder: 'Search project title, line, owner...',
      allLines: 'All Production Lines',
      allYears: 'All Years',
      pendingOnlyLabel: 'Only weeks with pending cases',
      sortNewest: 'Newest Week First',
      sortOldest: 'Oldest Week First',
      colWeek: 'Week',
      colDateRange: 'Date Range (Mon–Sun)',
      colTotalCases: 'Total Cases',
      colCompleted: 'Completed',
      colPendingTotal: 'Pending Total',
      colProposal: 'Proposal',
      colInProgress: 'In Progress',
      colTrial: 'Trial',
      colRate: 'Completion %',
      colLines: 'Lines Involved',
      colAction: 'Details',
      expandCases: 'View Cases',
      collapseCases: 'Hide',
      totalRowLabel: 'Total',
      emptyTitle: 'No weekly records match your active filters',
      emptySubtitle: 'Clear your filters or create and save a new Kaizen report in the editor',
      drilldownHeader: (weekLabel, count) => `Projects in ${weekLabel} (${count} cases)`,
      colProject: 'Kaizen Topic / Project Title',
      colLineProcess: 'Line / Process',
      colOwner: 'Owner',
      colDate: 'Date',
      colStatus: 'Project Status (Editable)',
      colKpi: 'Key KPI Impact',
      colManage: 'Manage',
      openEditorShort: 'Open Editor',
      casesUnit: 'cases',
      projectsUnit: 'projects',
    },
    showcase: {
      kicker: 'Haier Thailand Factory Excellence · IE Technical Showcase',
      heroTitle: 'Factory 6S & Kaizen Transformation Showcase',
      heroSubtitle:
        'Benchmark shop-floor engineering solutions designed by IE Technical Dept. to eliminate waste, cut cycle time, elevate ergonomics, and standardize visual factory operations',
      heroCreateBtn: 'Create New Kaizen Sheet',
      heroSummaryBtn: 'Open IE Summary Dashboard',
      highlightCards: [
        {
          label: 'Avg. Cycle Time Cut',
          value: '-24.5%',
          desc: 'Eliminates tool searching and non-value-added reach motion',
        },
        {
          label: 'Operator Walk Reduction',
          value: '-88.0%',
          desc: 'Point-of-use line-side supply and gravity flow rack layouts',
        },
        {
          label: 'Safety & Quality Standard',
          value: '100% FIFO',
          desc: 'Protective cushioning, Poka-Yoke fixtures & zero part mix-up',
        },
        {
          label: 'Core IE Methodology',
          value: '6S + ECRS',
          desc: 'Structured mechanical engineering paired with visual control',
        },
      ],
      casesHeading: 'Factory Kaizen Benchmark Case Studies',
      casesSubheading:
        'Click any photo or schematic to inspect engineering details, or load a case study directly into the editor as a template',
      filterAll: 'All Cases',
      useAsTemplate: 'Use as Editor Template',
      exportCasePng: 'Export Case PNG',
      zoomDiagram: 'Expand Diagram',
      principleLabel: 'Engineering Principle:',
      specLabel: 'Design Specs:',
      solutionLabel: 'Engineering Solution:',
      problemShort: 'Problem (Before)',
      afterShort: 'Result State (After)',
      resultShort: 'Measurable Impact',
      sixSFrameworkTitle: 'Haier Thailand Factory 6S Excellence Pillars',
      sixSFrameworkSub: 'Advancing shop-floor discipline from workplace organization to visual safety standards',
      sixSCards: [
        { code: '1S', title: 'Seiri (Sort)', desc: 'Separate necessary items and clear obsolete stock from line-side areas' },
        { code: '2S', title: 'Seiton (Set in Order)', desc: 'Shadow boards, floor zoning, and FIFO gravity racks for 1-second retrieval' },
        { code: '3S', title: 'Seiso (Shine)', desc: 'Daily inspection cleaning integrated with autonomous equipment checks' },
        { code: '4S', title: 'Seiketsu (Standardize)', desc: 'Uniform Min-Max color strips and visual management standards across lines' },
        { code: '5S', title: 'Shitsuke (Sustain)', desc: 'Weekly cross-audits and standardized work (SOP) adherence' },
        { code: '6S', title: 'Safety', desc: 'Overhead air hoses, anti-scratch buffers, and ergonomic working heights' },
      ],
      ecrsTitle: 'ECRS Engineering Framework for Idea Improve',
      ecrsSub: 'Four-step industrial engineering methodology for sustainable shop-floor improvements',
      ecrsSteps: [
        { letter: 'E', title: 'Eliminate', desc: 'Remove non-value-added walking, part searching, and unnecessary bending' },
        { letter: 'C', title: 'Combine', desc: 'Integrate supply lanes and empty tray return into one 2-tier flow cart' },
        { letter: 'R', title: 'Rearrange', desc: 'Sequence tools 1-2-3 inside the operator Golden Zone (≤ 45 cm reach)' },
        { letter: 'S', title: 'Simplify', desc: 'Use 10°–12° gravity rollers and Poka-Yoke fixtures to prevent defects' },
      ],
    },
    toasts: {
      loadedTemplate: (name) => `Loaded "${name}" template into editor`,
      newPageOpened: 'Opened a fresh report sheet',
      savedSuccess: 'Report & engineering attachments saved!',
      saveError: 'Error saving report data',
      exportPngSuccess: 'High-resolution 6S PNG slide exported!',
      exportPngError: 'Error generating PNG image',
      loadedReport: (line) => `Opened report "${line}"`,
      duplicated: 'Report duplicated successfully',
      deleted: 'Report deleted from storage',
      noBackupData: 'No saved reports to export yet',
      exportedJson: (count) => `Exported ${count} reports to JSON backup`,
      restoredJson: (count) => `Restored ${count} reports successfully!`,
      invalidJson: 'Invalid JSON backup format',
      attachedFiles: (count) => `Attached ${count} file(s) — click "Save to Web" to keep permanently`,
      skippedLargeFiles: (count) => `Skipped ${count} file(s) exceeding 15 MB limit`,
      removedAttachment: 'Removed attachment from report',
      onlyImagesAllowed: 'Please select image files only (JPG, PNG, WebP)',
      imageUploaded: (side) => `Uploaded & optimized ${side} image`,
      imageReadError: 'Unable to read image file',
      imageRemoved: 'Image removed',
      translatedSuccess: (langLabel) => `Translated all form details into ${langLabel}`,
      translateEmpty: 'Please enter some report details before translating',
      translateError: (msg) => `Translation error: ${msg}`,
      revertedOriginal: 'Restored original pre-translation text',
      statusUpdated: 'Project status updated',
    },
  },
};

const SIX_S_MAP: Record<string, Record<AppLanguage, string>> = {
  'สะสาง (Seiri)': { th: 'สะสาง (Seiri)', zh: '整理 (Seiri)', en: 'Sort (Seiri)' },
  'สะดวก (Seiton)': { th: 'สะดวก (Seiton)', zh: '整顿 (Seiton)', en: 'Set in Order (Seiton)' },
  'สะอาด (Seiso)': { th: 'สะอาด (Seiso)', zh: '清扫 (Seiso)', en: 'Shine (Seiso)' },
  'สุขลักษณะ (Seiketsu)': { th: 'สุขลักษณะ (Seiketsu)', zh: '清洁 (Seiketsu)', en: 'Standardize (Seiketsu)' },
  'สร้างนิสัย (Shitsuke)': { th: 'สร้างนิสัย (Shitsuke)', zh: '素养 (Shitsuke)', en: 'Sustain (Shitsuke)' },
  'ปลอดภัย (Safety)': { th: 'ปลอดภัย (Safety)', zh: '安全 (Safety)', en: 'Safety (6S)' },
};

const WASTES_MAP: Record<string, Record<AppLanguage, string>> = {
  'Motion (เคลื่อนไหวเกินจำเป็น)': {
    th: 'Motion (เคลื่อนไหวเกินจำเป็น)',
    zh: '动作浪费 (Motion)',
    en: 'Motion Waste',
  },
  'Waiting (รอคอย)': {
    th: 'Waiting (รอคอย)',
    zh: '等待浪费 (Waiting)',
    en: 'Waiting Waste',
  },
  'Transportation (ขนย้าย)': {
    th: 'Transportation (ขนย้าย)',
    zh: '搬运浪费 (Transport)',
    en: 'Transportation Waste',
  },
  'Inventory (สต็อกเกิน)': {
    th: 'Inventory (สต็อกเกิน)',
    zh: '库存浪费 (Inventory)',
    en: 'Inventory Waste',
  },
  'Overproduction (ผลิตเกิน)': {
    th: 'Overproduction (ผลิตเกิน)',
    zh: '过量生产 (Overproduction)',
    en: 'Overproduction Waste',
  },
  'Over-processing (ขั้นตอนซ้ำซ้อน)': {
    th: 'Over-processing (ขั้นตอนซ้ำซ้อน)',
    zh: '过度加工 (Over-processing)',
    en: 'Over-processing Waste',
  },
  'Defects (ของเสีย/ชำรุด)': {
    th: 'Defects (ของเสีย/ชำรุด)',
    zh: '不良品浪费 (Defects)',
    en: 'Defects / Rework',
  },
};

const STATUS_MAP: Record<string, Record<AppLanguage, string>> = {
  'แนวคิด / เสนอแนะ (Proposal)': {
    th: 'แนวคิด / เสนอแนะ (Proposal)',
    zh: '提案构想 (Proposal)',
    en: 'Proposal',
  },
  'กำลังดำเนินการ (In Progress)': {
    th: 'กำลังดำเนินการ (In Progress)',
    zh: '推进实施中 (In Progress)',
    en: 'In Progress',
  },
  'ทดลองหน้างาน (Trial)': {
    th: 'ทดลองหน้างาน (Trial)',
    zh: '现场试运行 (Trial)',
    en: 'Line Trial',
  },
  'มาตรฐานแล้ว (Standardized)': {
    th: 'มาตรฐานแล้ว (Standardized)',
    zh: '已标准化 (Standardized)',
    en: 'Standardized',
  },
};

export function localizeSixS(val: string, lang: AppLanguage): string {
  return SIX_S_MAP[val]?.[lang] || val;
}

export function localizeWaste(val: string, lang: AppLanguage): string {
  return WASTES_MAP[val]?.[lang] || val;
}

export function localizeStatus(val: string, lang: AppLanguage): string {
  return STATUS_MAP[val]?.[lang] || val;
}
