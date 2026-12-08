import { KaizenReport } from '../types/kaizen';

type VectorVariant = 'before-1' | 'after-1' | 'before-2' | 'after-2';

export const LINE_A_PU_FOAM_REPORT_ID = 'sample_kaizen_line_a_pu_foam';

export function generateVectorIllustration(variant: VectorVariant): string {
  if (variant === 'before-1') {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="560" viewBox="0 0 900 560">
      <rect width="900" height="560" fill="#f8fafc"/>
      <rect x="50" y="420" width="800" height="90" fill="#cbd5e1" rx="8"/>
      <rect x="80" y="275" width="260" height="145" fill="#94a3b8" rx="6"/>
      <text x="210" y="355" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1e293b" text-anchor="middle">กล่องชิ้นงานวางซ้อนปะปน</text>
      <path d="M 380 410 Q 450 240 530 395 T 690 385 T 810 300" fill="none" stroke="#ef4444" stroke-width="10" stroke-linecap="round"/>
      <path d="M 370 385 Q 490 300 590 410 T 780 390" fill="none" stroke="#f59e0b" stroke-width="7" stroke-dasharray="12,8"/>
      <rect x="520" y="385" width="90" height="26" rx="5" transform="rotate(-15 520 385)" fill="#334155"/>
      <rect x="640" y="392" width="80" height="22" rx="5" transform="rotate(14 640 392)" fill="#475569"/>
      <rect x="60" y="45" width="380" height="50" rx="25" fill="#fee2e2" stroke="#ef4444" stroke-width="2.5"/>
      <text x="250" y="77" font-family="sans-serif" font-size="19" font-weight="bold" fill="#b91c1c" text-anchor="middle">✖ เครื่องมือวางกองรวมกัน เสียเวลาค้นหา</text>
      <rect x="465" y="115" width="375" height="50" rx="25" fill="#fef3c7" stroke="#f59e0b" stroke-width="2.5"/>
      <text x="652" y="147" font-family="sans-serif" font-size="19" font-weight="bold" fill="#b45309" text-anchor="middle">⚠ สายลมลากพาดพื้น เสี่ยงสะดุดล้ม</text>
    </svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }
  if (variant === 'after-1') {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="560" viewBox="0 0 900 560">
      <rect width="900" height="560" fill="#f0fdf4"/>
      <rect x="50" y="435" width="800" height="75" fill="#e2e8f0" rx="8"/>
      <line x1="65" y1="442" x2="835" y2="442" stroke="#eab308" stroke-width="10"/>
      <rect x="75" y="95" width="340" height="300" fill="#ffffff" stroke="#0e9f6e" stroke-width="4" rx="10"/>
      <rect x="75" y="95" width="340" height="42" fill="#0e9f6e" rx="6"/>
      <text x="245" y="123" font-family="sans-serif" font-size="18" font-weight="bold" fill="#ffffff" text-anchor="middle">SHADOW BOARD (เรียงตามลำดับ 1-2-3)</text>
      <rect x="115" y="168" width="32" height="130" rx="6" fill="#0f172a"/>
      <rect x="185" y="168" width="32" height="130" rx="6" fill="#0f172a"/>
      <rect x="255" y="168" width="42" height="115" rx="6" fill="#2563eb"/>
      <rect x="330" y="168" width="42" height="115" rx="6" fill="#2563eb"/>
      <text x="245" y="355" font-family="sans-serif" font-size="16" font-weight="bold" fill="#065f46" text-anchor="middle">หยิบใช้งานได้ทันทีภายใน 1 วินาที</text>
      <line x1="480" y1="60" x2="825" y2="60" stroke="#334155" stroke-width="10" stroke-linecap="round"/>
      <line x1="620" y1="60" x2="620" y2="195" stroke="#0284c7" stroke-width="6" stroke-dasharray="8,5"/>
      <rect x="590" y="195" width="60" height="50" rx="10" fill="#0284c7"/>
      <text x="620" y="272" font-family="sans-serif" font-size="17" font-weight="bold" fill="#0369a1" text-anchor="middle">Tool Balancer แขวนสายลมเหนือศีรษะ</text>
      <rect x="480" y="305" width="345" height="115" fill="#ffffff" stroke="#10b981" stroke-width="3.5" rx="8"/>
      <rect x="502" y="328" width="140" height="70" fill="#d1fae5" rx="6"/>
      <text x="572" y="370" font-family="sans-serif" font-size="17" font-weight="bold" fill="#065f46" text-anchor="middle">Part A (FIFO)</text>
      <rect x="662" y="328" width="140" height="70" fill="#dbeafe" rx="6"/>
      <text x="732" y="370" font-family="sans-serif" font-size="17" font-weight="bold" fill="#1e40af" text-anchor="middle">Part B (FIFO)</text>
    </svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }
  if (variant === 'before-2') {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="560" viewBox="0 0 900 560">
      <rect width="900" height="560" fill="#fff7ed"/>
      <rect x="70" y="120" width="760" height="360" rx="14" fill="#ffffff" stroke="#fdba74" stroke-width="3"/>
      <rect x="110" y="180" width="220" height="240" rx="8" fill="#fed7aa"/>
      <text x="220" y="305" font-family="sans-serif" font-size="18" font-weight="bold" fill="#9a3412" text-anchor="middle">ชั้นวางอะไหล่ลึก 90 ซม.</text>
      <path d="M 370 300 L 660 300" stroke="#dc2626" stroke-width="6" stroke-dasharray="10,8"/>
      <circle cx="720" cy="300" r="45" fill="#fee2e2" stroke="#dc2626" stroke-width="3"/>
      <text x="720" y="306" font-family="sans-serif" font-size="16" font-weight="bold" fill="#b91c1c" text-anchor="middle">เดินอ้อม 8 ม.</text>
      <text x="450" y="80" font-family="sans-serif" font-size="22" font-weight="bold" fill="#c2410c" text-anchor="middle">จุดเบิกวัสดุอยู่ไกลสายการผลิต &amp; ไม่มีระบบ Min-Max</text>
    </svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="560" viewBox="0 0 900 560">
    <rect width="900" height="560" fill="#ecfdf5"/>
    <rect x="70" y="120" width="760" height="360" rx="14" fill="#ffffff" stroke="#6ee7b7" stroke-width="3"/>
    <rect x="120" y="185" width="320" height="230" rx="10" fill="#d1fae5" stroke="#059669" stroke-width="3"/>
    <text x="280" y="290" font-family="sans-serif" font-size="20" font-weight="bold" fill="#065f46" text-anchor="middle">Flow Rack ข้างไลน์ผลิต</text>
    <text x="280" y="322" font-family="sans-serif" font-size="15" font-weight="bold" fill="#047857" text-anchor="middle">ป้ายสี Min-Max + Kanban Card</text>
    <rect x="500" y="210" width="270" height="180" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="3"/>
    <text x="635" y="295" font-family="sans-serif" font-size="20" font-weight="bold" fill="#1e40af" text-anchor="middle">Point-of-Use Supply</text>
    <text x="635" y="328" font-family="sans-serif" font-size="15" font-weight="bold" fill="#1d4ed8" text-anchor="middle">เอื้อมหยิบได้ในระยะ 0.5 เมตร</text>
    <text x="450" y="80" font-family="sans-serif" font-size="22" font-weight="bold" fill="#047857" text-anchor="middle">ติดตั้งชั้นไหลอัตโนมัติ (Gravity Flow Rack) ข้างจุดประกอบ</text>
  </svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

export function getLineAPuFoamReport(): KaizenReport {
  return {
    id: LINE_A_PU_FOAM_REPORT_ID,
    title: 'New 6S Kaizen Workplace Improvement',
    line: 'Line A',
    process: 'PU Foam',
    date: '2026-12-03',
    owner: 'IE , Tooling , Leader',
    status: 'มาตรฐานแล้ว (Standardized)',
    problem: 'ชั้นวางอุปกรณ์ไม่เหมาะสมกับการใช้งาน (ชำรุด) และไม่เป็นมาตรฐาน',
    countermeasure:
      'ออกแบบรถเข็นชั้นวางเหล็กติดยางรองกันรอย จำนวน 5 คัน (ใช้งานหน้างาน 2 คัน / หมุนเวียน 3 คัน)',
    ideaNote: 'ออกแบบให้เหมาะสมกับหน้างาน เพื่อออกแบบให้แผนก Tooling Support',
    kpiCt: '',
    kpiMotion: '',
    kpiSpace: '',
    kpiSafety: 'ติดยางรองกันรอย ป้องกันชิ้นงานเสียหาย',
    kpiSaving: 'เพิ่มรถเข็นมาตรฐาน 5 คัน (หมุนเวียน 3 คัน)',
    result:
      '• ออกแบบรถเข็นชั้นวางเหล็กติดยางรองกันรอย จำนวน 5 คัน (ใช้งานหน้างาน 2 คัน / หมุนเวียน 3 คัน) เพื่อรองรับการใช้งานหน้างาน Line A (PU Foam) ตามผังอ้างอิงแผนก Tooling Support',
    categories: ['สะดวก (Seiton)'],
    wastes: [
      'Motion (เคลื่อนไหวเกินจำเป็น)',
      'Transportation (ขนย้าย)',
      'Defects (ของเสีย/ชำรุด)',
    ],
    attachments: [],
    showKpiBar: false,
    showIdeaPanel: true,
    imgBefore: '/assets/kaizen/line_a_pu_foam_before.jpg',
    fitBefore: 'contain',
    imgAfter: '/assets/kaizen/line_a_pu_foam_after.jpg',
    fitAfter: 'contain',
    imgIdea: '/assets/kaizen/line_a_pu_foam_idea.jpg',
    fitIdea: 'contain',
    updatedAt: Date.now(),
  };
}

export function getSeedSampleReports(): KaizenReport[] {
  const todayStr = new Date().toLocaleDateString('th-TH', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });

  return [
    getLineAPuFoamReport(),
    {
      id: 'sample_kaizen_01',
      title: 'รายงานการปรับปรุงกิจกรรม 6ส (6S Kaizen Before & After)',
      line: 'Assembly Line A (สายประกอบหลัก)',
      process: 'สถานีขันสกรูยึดโครง (ST-04)',
      date: todayStr,
      owner: 'นายสมชาย ใจดี (วิศวกร IE)',
      status: 'มาตรฐานแล้ว (Standardized)',
      problem:
        '1. ไขควงลม ประแจ และกล่องสกรูวางปะปนกันบนโต๊ะ ไม่มีจุดกำหนดตำแหน่งชัดเจน ทำให้พนักงานเสียเวลาค้นหาเฉลี่ย 14 วินาที/รอบ\n' +
        '2. สายลมลากพาดผ่านพื้นทางเดินด้านหลังสถานี เสี่ยงต่อการสะดุดล้ม (Motion & Waiting Waste)',
      countermeasure:
        '1. จัดทำป้ายเงาอุปกรณ์ (Shadow Board) พร้อมติดป้ายสีชี้บ่ง เรียงลำดับตามขั้นตอนการประกอบ 1-2-3\n' +
        '2. ติดตั้งรางแขวน Tool Balancer เหนือจุดปฏิบัติงาน ยกสายลมขึ้นเหนือศีรษะ และตีเส้นกำหนดพื้นที่วางชิ้นงาน FIFO',
      ideaNote: '',
      kpiCt: '48s → 34s (-29.2%)',
      kpiMotion: '6.4m → 0.8m (-87.5%)',
      kpiSpace: 'คืนพื้นที่ 1.8 ตร.ม.',
      kpiSafety: 'ลดความเสี่ยงสะดุดล้ม 100%',
      kpiSaving: 'เพิ่ม UPH +22.6% (75 → 92 ชิ้น/ชม.)',
      result:
        '• ลด Cycle Time ของสถานี ST-04 ลง 14 วินาที/เครื่อง เพิ่มกำลังการผลิต (UPH) ของไลน์ A จาก 75 เป็น 92 เครื่อง/ชม. (+22.6%)\n' +
        '• พนักงานทำงานสะดวกตามหลักการยศาสตร์ (Ergonomics) ผ่านเกณฑ์ตรวจประเมิน 6ส ระดับดีเยี่ยม (98 คะแนน)',
      categories: [
        'สะสาง (Seiri)',
        'สะดวก (Seiton)',
        'สะอาด (Seiso)',
        'สร้างนิสัย (Shitsuke)',
        'ปลอดภัย (Safety)',
      ],
      wastes: ['Motion (เคลื่อนไหวเกินจำเป็น)', 'Waiting (รอคอย)'],
      attachments: [],
      showKpiBar: true,
      showIdeaPanel: false,
      imgBefore: generateVectorIllustration('before-1'),
      fitBefore: 'contain',
      imgAfter: generateVectorIllustration('after-1'),
      fitAfter: 'contain',
      imgIdea: '',
      fitIdea: 'contain',
      updatedAt: Date.now() - 60000,
    },
    {
      id: 'sample_kaizen_02',
      title: 'รายงานการปรับปรุงกิจกรรม 6ส (6S Kaizen Before & After)',
      line: 'Sub-Assembly Line B (ชุดท่อทองแดง)',
      process: 'จุดจัดเตรียมชิ้นส่วนและเบิกวัสดุ (ST-01)',
      date: todayStr,
      owner: 'น.ส.กานดา พัฒนา (หัวหน้ากลุ่ม 6ส)',
      status: 'มาตรฐานแล้ว (Standardized)',
      problem:
        '1. ชั้นวางอะไหล่อยู่ห่างจากจุดปฏิบัติงาน 8 เมตร พนักงานต้องเดินไป-กลับเพื่อเบิกชิ้นส่วนบ่อยครั้ง (Transportation Waste)\n' +
        '2. ไม่มีป้ายบอกจุดสั่งเติม (Min-Max) ทำให้เกิดปัญหาชิ้นส่วนขาดมือระหว่างผลิต',
      countermeasure:
        '1. ออกแบบชั้นวางแบบเอียงไหลอัตโนมัติ (Gravity Flow Rack) วางชิดข้างสถานีงานในระยะเอื้อมหยิบ 0.5 เมตร\n' +
        '2. ติดป้ายแถบสีเขียว-เหลือง-แดง แสดงระดับ Min-Max พร้อมบัตร Kanban สำหรับพนักงานส่งวัสดุ',
      ideaNote: '',
      kpiCt: '36s → 28s (-22.2%)',
      kpiMotion: '8.0m → 0.5m (-93.7%)',
      kpiSpace: 'คืนพื้นที่ 2.2 ตร.ม.',
      kpiSafety: 'ลดการยกของหนักซ้ำซ้อน',
      kpiSaving: 'ลดระยะเดิน 1,200 ม./กะ',
      result:
        '• ลดระยะทางเดินของพนักงานลง 1,200 เมตร/กะ และลดเวลาสูญเปล่าจากชิ้นส่วนขาดมือเป็น 0 ครั้ง/สัปดาห์\n' +
        '• ควบคุมการเบิกจ่ายแบบ FIFO ได้ 100% ลดชิ้นส่วนค้างสต็อกหน้าไลน์',
      categories: ['สะดวก (Seiton)', 'สุขลักษณะ (Seiketsu)', 'สร้างนิสัย (Shitsuke)'],
      wastes: ['Transportation (ขนย้าย)', 'Inventory (สต็อกเกิน)', 'Waiting (รอคอย)'],
      attachments: [],
      showKpiBar: true,
      showIdeaPanel: false,
      imgBefore: generateVectorIllustration('before-2'),
      fitBefore: 'contain',
      imgAfter: generateVectorIllustration('after-2'),
      fitAfter: 'contain',
      imgIdea: '',
      fitIdea: 'contain',
      updatedAt: Date.now() - 120000,
    },
  ];
}

export function compressImageDataUrl(
  dataUrl: string,
  maxWidth = 1280,
  quality = 0.82
): Promise<string> {
  return new Promise((resolve) => {
    if (!dataUrl || dataUrl.startsWith('data:image/svg+xml') || dataUrl.startsWith('/assets/')) {
      resolve(dataUrl);
      return;
    }
    const img = new Image();
    img.onload = () => {
      let w = img.width;
      let h = img.height;
      if (w > maxWidth) {
        h = Math.round((h * maxWidth) / w);
        w = maxWidth;
      }
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(dataUrl);
        return;
      }
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '');
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}
