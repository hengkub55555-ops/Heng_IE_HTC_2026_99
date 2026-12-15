import { AppLanguage, KaizenReport } from '../types/kaizen';

type VectorVariant =
  | 'before-1'
  | 'after-1'
  | 'idea-1'
  | 'before-2'
  | 'after-2'
  | 'idea-2'
  | 'before-3'
  | 'after-3'
  | 'idea-3';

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
  if (variant === 'idea-1') {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="560" viewBox="0 0 900 560">
      <rect width="900" height="560" fill="#ffffff"/>
      <rect x="20" y="20" width="860" height="520" fill="none" stroke="#003b73" stroke-width="3"/>
      <text x="450" y="60" font-family="sans-serif" font-size="20" font-weight="bold" fill="#003b73" text-anchor="middle">ENGINEERING SCHEMATIC: MOTION ECONOMY &amp; OVERHEAD RAIL</text>
      <line x1="90" y1="120" x2="810" y2="120" stroke="#005aaa" stroke-width="8"/>
      <rect x="350" y="120" width="200" height="24" fill="#00a0e9" rx="4"/>
      <text x="450" y="102" font-family="sans-serif" font-size="14" font-weight="bold" fill="#005aaa" text-anchor="middle">C-Rail 1800 mm (Height 2100 mm)</text>
      <line x1="450" y1="144" x2="450" y2="255" stroke="#0284c7" stroke-width="5" stroke-dasharray="8,5"/>
      <rect x="415" y="255" width="70" height="55" rx="8" fill="#6d28d9"/>
      <text x="450" y="288" font-family="sans-serif" font-size="14" font-weight="bold" fill="#ffffff" text-anchor="middle">1.5-3kg</text>
      <rect x="110" y="185" width="240" height="260" fill="#f8fafc" stroke="#6d28d9" stroke-width="2.5" rx="6"/>
      <text x="230" y="218" font-family="sans-serif" font-size="15" font-weight="bold" fill="#5b21b6" text-anchor="middle">Golden Zone (30-45 cm)</text>
      <rect x="145" y="245" width="170" height="170" fill="#ede9fe" stroke="#6d28d9" stroke-dasharray="6,4" rx="6"/>
      <text x="230" y="335" font-family="sans-serif" font-size="15" font-weight="bold" fill="#4c1d95" text-anchor="middle">Shadow Board 30° Tilt</text>
      <rect x="550" y="340" width="240" height="120" fill="#eff6ff" stroke="#005aaa" stroke-width="2" rx="6"/>
      <text x="670" y="378" font-family="sans-serif" font-size="15" font-weight="bold" fill="#003b73" text-anchor="middle">IE Target Spec</text>
      <text x="670" y="405" font-family="sans-serif" font-size="14" fill="#1e293b" text-anchor="middle">• Reach ≤ 45 cm</text>
      <text x="670" y="428" font-family="sans-serif" font-size="14" fill="#1e293b" text-anchor="middle">• Search Time = 0 sec</text>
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
  if (variant === 'idea-2') {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="560" viewBox="0 0 900 560">
      <rect width="900" height="560" fill="#ffffff"/>
      <rect x="20" y="20" width="860" height="520" fill="none" stroke="#003b73" stroke-width="3"/>
      <text x="450" y="60" font-family="sans-serif" font-size="20" font-weight="bold" fill="#003b73" text-anchor="middle">GRAVITY FLOW RACK DESIGN (8°-12° PLACON FIFO)</text>
      <rect x="90" y="130" width="320" height="300" fill="#f8fafc" stroke="#005aaa" stroke-width="2.5"/>
      <line x1="120" y1="185" x2="380" y2="225" stroke="#6d28d9" stroke-width="8"/>
      <line x1="120" y1="275" x2="380" y2="315" stroke="#6d28d9" stroke-width="8"/>
      <line x1="120" y1="365" x2="380" y2="405" stroke="#6d28d9" stroke-width="8"/>
      <text x="250" y="160" font-family="sans-serif" font-size="15" font-weight="bold" fill="#5b21b6" text-anchor="middle">Slope 10° (Gravity Feed →)</text>
      <rect x="460" y="130" width="350" height="300" fill="#f5f3ff" stroke="#6d28d9" stroke-width="2.5" rx="8"/>
      <text x="635" y="175" font-family="sans-serif" font-size="17" font-weight="bold" fill="#4c1d95" text-anchor="middle">Engineering Parameters</text>
      <text x="490" y="220" font-family="sans-serif" font-size="15" fill="#1e293b">1. Dimension: 140 × 65 × 150 cm</text>
      <text x="490" y="255" font-family="sans-serif" font-size="15" fill="#1e293b">2. Roller: Placon Low-Friction (10°)</text>
      <text x="490" y="290" font-family="sans-serif" font-size="15" fill="#1e293b">3. Control: Min-Max Visual Strip</text>
      <text x="490" y="325" font-family="sans-serif" font-size="15" fill="#1e293b">4. Pickup Height: 75–115 cm</text>
      <text x="490" y="360" font-family="sans-serif" font-size="15" fill="#1e293b">5. Return Empty Tray Lower Lane</text>
    </svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }
  if (variant === 'before-3') {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="560" viewBox="0 0 900 560">
      <rect width="900" height="560" fill="#fef2f2"/>
      <rect x="70" y="105" width="760" height="390" rx="14" fill="#ffffff" stroke="#fca5a5" stroke-width="3"/>
      <text x="450" y="74" font-family="sans-serif" font-size="22" font-weight="bold" fill="#b91c1c" text-anchor="middle">ขันทอร์กคอมเพรสเซอร์ด้วยมือเปล่า ไม่มี Fixture จับยึด &amp; ลืมขันบางจุด</text>
      <rect x="130" y="175" width="270" height="230" rx="10" fill="#fee2e2" stroke="#ef4444" stroke-width="3"/>
      <text x="265" y="275" font-family="sans-serif" font-size="18" font-weight="bold" fill="#991b1b" text-anchor="middle">ตัวถังสั่นคลอน</text>
      <text x="265" y="308" font-family="sans-serif" font-size="15" fill="#7f1d1d" text-anchor="middle">ต้องใช้มืออีกข้างประคอง (2-Hand Load)</text>
      <rect x="490" y="175" width="280" height="230" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="3"/>
      <text x="630" y="275" font-family="sans-serif" font-size="18" font-weight="bold" fill="#92400e" text-anchor="middle">เสี่ยงข้ามลำดับขันน็อต</text>
      <text x="630" y="308" font-family="sans-serif" font-size="15" fill="#78350f" text-anchor="middle">ปวดข้อมือ + Defect รั่วซึม 1.8%</text>
    </svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }
  if (variant === 'after-3') {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="560" viewBox="0 0 900 560">
      <rect width="900" height="560" fill="#ecfdf5"/>
      <rect x="70" y="105" width="760" height="390" rx="14" fill="#ffffff" stroke="#6ee7b7" stroke-width="3"/>
      <text x="450" y="74" font-family="sans-serif" font-size="22" font-weight="bold" fill="#047857" text-anchor="middle">ติดตั้งแขนกล Torque Arm + Poka-Yoke Sensor นับรอบขันอัตโนมัติ</text>
      <rect x="120" y="170" width="280" height="240" rx="10" fill="#d1fae5" stroke="#059669" stroke-width="3"/>
      <text x="260" y="270" font-family="sans-serif" font-size="18" font-weight="bold" fill="#065f46" text-anchor="middle">Torque Reaction Arm</text>
      <text x="260" y="305" font-family="sans-serif" font-size="15" fill="#047857" text-anchor="middle">รับแรงบิดแทนข้อมือ 100%</text>
      <rect x="490" y="170" width="290" height="240" rx="10" fill="#eff6ff" stroke="#005aaa" stroke-width="3"/>
      <text x="635" y="270" font-family="sans-serif" font-size="18" font-weight="bold" fill="#003b73" text-anchor="middle">Poka-Yoke 4-Bolt Lock</text>
      <text x="635" y="305" font-family="sans-serif" font-size="15" fill="#005aaa" text-anchor="middle">นับครบ 4 จุด OK จึงปล่อยงาน</text>
    </svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }
  if (variant === 'idea-3') {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="560" viewBox="0 0 900 560">
      <rect width="900" height="560" fill="#ffffff"/>
      <rect x="20" y="20" width="860" height="520" fill="none" stroke="#003b73" stroke-width="3"/>
      <text x="450" y="60" font-family="sans-serif" font-size="20" font-weight="bold" fill="#003b73" text-anchor="middle">POKA-YOKE FIXTURE &amp; ZERO-TORQUE ARM ARCHITECTURE</text>
      <rect x="90" y="120" width="330" height="330" fill="#f5f3ff" stroke="#6d28d9" stroke-width="2.5" rx="8"/>
      <text x="255" y="160" font-family="sans-serif" font-size="16" font-weight="bold" fill="#4c1d95" text-anchor="middle">Pneumatic Clamp + Guide Pin</text>
      <circle cx="195" cy="255" r="24" fill="#005aaa"/>
      <circle cx="315" cy="255" r="24" fill="#005aaa"/>
      <circle cx="195" cy="365" r="24" fill="#005aaa"/>
      <circle cx="315" cy="365" r="24" fill="#005aaa"/>
      <text x="255" y="315" font-family="sans-serif" font-size="14" font-weight="bold" fill="#003b73" text-anchor="middle">4-Point Sequence Check</text>
      <rect x="470" y="120" width="340" height="330" fill="#eff6ff" stroke="#005aaa" stroke-width="2.5" rx="8"/>
      <text x="640" y="165" font-family="sans-serif" font-size="17" font-weight="bold" fill="#003b73" text-anchor="middle">Engineering Parameters</text>
      <text x="495" y="215" font-family="sans-serif" font-size="15" fill="#1e293b">1. Torque Spec: 8.5 ± 0.3 N·m</text>
      <text x="495" y="255" font-family="sans-serif" font-size="15" fill="#1e293b">2. Arm Radius: 600 mm (360° Free)</text>
      <text x="495" y="295" font-family="sans-serif" font-size="15" fill="#1e293b">3. Interlock: PLC Bolt Counter = 4</text>
      <text x="495" y="335" font-family="sans-serif" font-size="15" fill="#1e293b">4. Cushioning: PU Pad Shore A70</text>
      <text x="495" y="375" font-family="sans-serif" font-size="15" fill="#047857" font-weight="bold">Target Defect Rate = 0 PPM</text>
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
    projectTitle: 'ปรับปรุงรถเข็นชั้นวางเหล็ก 2 ชั้น ระบบ FIFO พร้อมยางรองกันรอย (Line A PU Foam)',
    line: 'Line A',
    process: 'PU Foam',
    date: '2026-12-03',
    owner: 'IE , Tooling , Leader',
    status: 'มาตรฐานแล้ว (Standardized)',
    problem: 'ชั้นวางอุปกรณ์ไม่เหมาะสมกับการใช้งาน (ชำรุด) และไม่เป็นมาตรฐาน',
    countermeasure:
      'ออกแบบรถเข็นชั้นวางเหล็กติดยางรองกันรอย จำนวน 5 คัน (ใช้งานหน้างาน 2 คัน / หมุนเวียน 3 คัน)',
    ideaPrinciple: 'Gravity Flow / FIFO Automation',
    ideaSpec: '160×70×170 ซม. · ราง Placon เอียง 12° (2-Tier FIFO) · โครงเหล็กกล่อง + ยางรองกันรอย',
    ideaNote:
      'ออกแบบโครงสร้างรถเข็น 2-Tier Narrow FIFO Gravity Flow Cart พร้อมรางเอียง 12° และล้อล็อกสำหรับแผนก Tooling Support เพื่อป้อนชิ้นงานต่อเนื่องและลดระยะเอื้อมหยิบ',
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
      projectTitle: 'จัดทำ Shadow Board 30° และติดตั้งรางแขวน Tool Balancer เหนือศีรษะ (ST-04)',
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
      ideaPrinciple: 'Ergonomics & Motion Economy',
      ideaSpec: 'รางแขวน C-Rail สูง 210 ซม. · Tool Balancer 1.5–3 kg · ระยะเอื้อม ≤ 45 ซม.',
      ideaNote:
        'ประยุกต์ใช้หลัก Motion Economy จัดวางเครื่องมือใน Golden Zone เอียงทำมุม 30° และย้ายสายลมขึ้นรางแขวนเหนือศีรษะเพื่อลดการเอื้อมและกำจัด Search Time เป็น 0 วินาที',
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
      showIdeaPanel: true,
      imgBefore: generateVectorIllustration('before-1'),
      fitBefore: 'contain',
      imgAfter: generateVectorIllustration('after-1'),
      fitAfter: 'contain',
      imgIdea: generateVectorIllustration('idea-1'),
      fitIdea: 'contain',
      updatedAt: Date.now() - 60000,
    },
    {
      id: 'sample_kaizen_02',
      title: 'รายงานการปรับปรุงกิจกรรม 6ส (6S Kaizen Before & After)',
      projectTitle: 'ติดตั้ง Gravity Flow Rack 10° และป้ายสี Min-Max Kanban ข้างไลน์ (ST-01)',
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
      ideaPrinciple: 'Gravity Flow / FIFO Automation',
      ideaSpec: 'ขนาด 140×65×150 ซม. · ราง Placon เอียง 10° · สูงระดับหยิบ 75–115 ซม.',
      ideaNote:
        'ออกแบบ Gravity Flow Rack แยกช่องจ่ายด้านหน้าและช่องส่งถาดเปล่าคืนด้านล่าง พร้อมป้ายสี Min-Max Visual Control เพื่อให้เติมชิ้นส่วนจากด้านหลังโดยไม่รบกวนพนักงานประกอบ',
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
      showIdeaPanel: true,
      imgBefore: generateVectorIllustration('before-2'),
      fitBefore: 'contain',
      imgAfter: generateVectorIllustration('after-2'),
      fitAfter: 'contain',
      imgIdea: generateVectorIllustration('idea-2'),
      fitIdea: 'contain',
      updatedAt: Date.now() - 120000,
    },
  ];
}

export function getFactoryShowcaseCases(lang: AppLanguage): KaizenReport[] {
  const lineA = getLineAPuFoamReport();
  const baseSamples = getSeedSampleReports();
  const sample01 = baseSamples[1];
  const sample02 = baseSamples[2];

  if (lang === 'zh') {
    return [
      {
        ...lineA,
        title: 'PU 发泡线双层窄体 FIFO 重力流利工装车改造',
        projectTitle: 'PU 发泡线双层窄体 FIFO 重力流利工装车改造',
        line: '冰箱发泡线 Line A (PU Foam)',
        process: '工装夹具转运与线边暂存',
        owner: 'IE Technical · Tooling · 线长',
        problem: '原有工装架结构老旧损坏、缺乏防护缓冲且不符合防错与先进先出标准，导致工件划伤隐患及取放不便。',
        countermeasure: '设计并投用 5 台带防刮橡胶垫的标准化双层流利车（线边使用 2 台 / 物料周转 3 台），实现点对点 FIFO 流转。',
        ideaPrinciple: 'Gravity Flow / FIFO Automation',
        ideaSpec: '160×70×170 cm · 12° Placon 重力滑道 (双层 FIFO) · 方钢车架 + 防刮橡胶护垫',
        ideaNote: '结合 12° 倾斜 Placon 流利条与双层通道设计，前端供料、后端补料、带刹车万向轮锁定定位，彻底消除磕碰划伤。',
        kpiCt: '取放耗时 -35%',
        kpiMotion: '3.2m → 0.4m (-87%)',
        kpiSpace: '节省通道 1.5 ㎡',
        kpiSafety: '防刮橡胶垫 100% 防护',
        kpiSaving: '标准化流利车 5 台投入运行',
        result: '• 5 台双层标准流利车已稳定投入发泡线 Line A 运行（现场 2 台 + 周转 3 台），工件磕碰不良降至 0。',
      },
      {
        ...sample01,
        title: '总装主线工位 ST-04 高空悬吊平衡器与形迹管理改善',
        projectTitle: '总装主线工位 ST-04 高空悬吊平衡器与形迹管理改善',
        line: '总装主线 Assembly Line A',
        process: '结构件锁付工位 (ST-04)',
        owner: 'IE Technical 工业工程师',
        problem: '1. 风批、套筒与螺钉盒混放，每次寻取平均浪费 14 秒。\n2. 气管拖地横跨通道，存在严重绊倒与磨损安全隐患。',
        countermeasure: '1. 制作 30° 倾斜形迹管理板 (Shadow Board)，按作业顺序 1-2-3 色彩标识定位。\n2. 安装高空 C 型导轨与 Tool Balancer 平衡器，地面划设黄线与 FIFO 物料框区。',
        ideaPrinciple: 'Ergonomics & Motion Economy',
        ideaSpec: 'C 型吊轨高 210 cm · 平衡器 1.5–3 kg · 作业伸手半径 ≤ 45 cm',
        ideaNote: '运用人因黄金作业区 (Golden Zone) 原理将工具倾斜 30° 面向操作员，气管上悬消除地面干涉，寻取时间为 0 秒。',
        result: '• 单台作业节拍降低 14 秒，线体 UPH 由 75 台/时提升至 92 台/时 (+22.6%)。\n• 6S 现场稽核得分 98 分，消除绊倒隐患 100%。',
      },
      {
        ...sample02,
        title: '分装线 ST-01 线边重力流利货架与 Min-Max 看板供料',
        projectTitle: '分装线 ST-01 线边重力流利货架与 Min-Max 看板供料',
        line: '铜管分装线 Sub-Assembly Line B',
        process: '物料配料与线边补给站 (ST-01)',
        owner: 'IE Technical · 6S 改善小组',
        problem: '1. 货架距离操作位 8 米，作业员频繁往返取料产生大量搬运浪费。\n2. 缺少 Min-Max 补料警戒线，产线偶发断料停线。',
        countermeasure: '1. 设计 10° 重力流利货架贴近工位 0.5 米布置。\n2. 设置绿-黄-红 Min-Max 视觉预警条及双箱 Kanban 补料卡。',
        ideaPrinciple: 'Gravity Flow / FIFO Automation',
        ideaSpec: '140×65×150 cm · 10° Placon 滚轮滑道 · 取料高度 75–115 cm',
        ideaNote: '上层自动滑道供料、下层空箱回流，物流员从货架背面补料不干扰生产，严格实现 100% 先进先出 (FIFO)。',
        result: '• 员工每班次减少走动 1,200 米，线边缺料停线降为 0 次/周。\n• 实现 100% FIFO 管控，大幅降低线边在制品积压。',
      },
      {
        id: 'showcase_compressor_pokayoke',
        title: '压缩机锁付工位 ST-06 力矩臂与防错 (Poka-Yoke) 治具升级',
        projectTitle: '压缩机锁付工位 ST-06 力矩臂与防错 (Poka-Yoke) 治具升级',
        line: '底盘预装线 Compressor Line',
        process: '压缩机底脚螺栓锁付 (ST-06)',
        owner: 'IE Technical · 自动化与工装团队',
        problem: '徒手使用电批锁付时箱体易晃动且反作用力伤及手腕，偶发漏锁 1 颗螺栓导致试漏不良率达 1.8%。',
        countermeasure: '1. 加装 360° 零重力力矩反作用臂与气动定位夹具。\n2. 集成 PLC 螺栓计数防错传感器，锁满 4 颗合格螺栓后方可放行。',
        ideaPrinciple: 'Poka-Yoke (ป้องกันความผิดพลาด)',
        ideaSpec: '力矩 8.5±0.3 N·m · 力矩臂半径 600 mm · PLC 4 点防错互锁',
        ideaNote: '通过定位销导向与气动夹紧消除工件晃动，机械力矩臂吸收 100% 反冲扭矩，配合光电计数实现漏锁零缺陷。',
        kpiCt: '32s → 23s (-28.1%)',
        kpiMotion: '2.4m → 0.3m (-87.5%)',
        kpiSpace: '节省工位面积 1.2 ㎡',
        kpiSafety: '手腕受力负荷降低 95%',
        kpiSaving: '漏锁不良 1.8% → 0 PPM',
        result: '• 单工位节拍缩短 9 秒 (-28.1%)，漏锁质量隐患实现 0 PPM 彻底根除。\n• 显著减轻操作员手腕疲劳，达到一级人因工程标准。',
        categories: ['สะดวก (Seiton)', 'สุขลักษณะ (Seiketsu)', 'ปลอดภัย (Safety)'],
        wastes: ['Defects (ของเสีย/ชำรุด)', 'Motion (เคลื่อนไหวเกินจำเป็น)'],
        attachments: [],
        showKpiBar: true,
        showIdeaPanel: true,
        imgBefore: generateVectorIllustration('before-3'),
        fitBefore: 'contain',
        imgAfter: generateVectorIllustration('after-3'),
        fitAfter: 'contain',
        imgIdea: generateVectorIllustration('idea-3'),
        fitIdea: 'contain',
        status: 'มาตรฐานแล้ว (Standardized)',
        date: '2026-12-06',
        updatedAt: Date.now(),
      },
    ];
  }

  if (lang === 'en') {
    return [
      {
        ...lineA,
        title: 'PU Foam Line A — 2-Tier Narrow FIFO Gravity Flow Cart',
        projectTitle: 'PU Foam Line A — 2-Tier Narrow FIFO Gravity Flow Cart',
        line: 'Refrigerator PU Foam Line A',
        process: 'Tooling Cart & Line-Side Buffering',
        owner: 'IE Technical · Tooling · Line Leader',
        problem: 'Existing racks were damaged, lacked protective cushioning, and failed visual FIFO standards, causing part-handling inefficiencies.',
        countermeasure: 'Engineered 5 standardized steel flow carts with anti-scratch rubber pads (2 active line-side / 3 rotating supply).',
        ideaPrinciple: 'Gravity Flow / FIFO Automation',
        ideaSpec: '160×70×170 cm · 12° Placon Gravity Lanes (2-Tier FIFO) · Rubber Cushioning',
        ideaNote: 'Combines 12° Placon gravity lanes with lockable casters and PU scratch-protection pads for smooth Tooling Support FIFO replenishment.',
        kpiCt: 'Handling Time -35%',
        kpiMotion: '3.2m → 0.4m (-87%)',
        kpiSpace: 'Saved 1.5 sqm',
        kpiSafety: '100% Anti-Scratch Protection',
        kpiSaving: '5 Standard FIFO Carts Deployed',
        result: '• Deployed 5 standardized steel carts with anti-scratch pads on Line A PU Foam (2 active + 3 rotating) per Tooling Support layout.',
      },
      {
        ...sample01,
        title: 'Final Assembly ST-04 — Overhead Tool Balancer & 30° Shadow Board',
        projectTitle: 'Final Assembly ST-04 — Overhead Tool Balancer & 30° Shadow Board',
        line: 'Final Assembly Line A',
        process: 'Frame Screw Fastening (ST-04)',
        owner: 'IE Technical Engineer',
        problem: '1. Air screwdrivers and sockets were mixed on the bench, wasting 14 sec/unit searching.\n2. Air hoses dragged across walkways creating trip hazards.',
        countermeasure: '1. Built a sequence-coded 1-2-3 Shadow Board tilted in the Golden Zone.\n2. Installed overhead C-rail Tool Balancers and floor-taped FIFO zones.',
        ideaPrinciple: 'Ergonomics & Motion Economy',
        ideaSpec: 'C-Rail Height 210 cm · Balancer 1.5–3 kg · Reach Radius ≤ 45 cm',
        ideaNote: 'Applies Motion Economy principles inside the Golden Zone with a 30° tilted shadow board and overhead hose suspension, cutting search time to 0s.',
        result: '• Reduced cycle time by 14s/unit, lifting line output from 75 to 92 UPH (+22.6%).\n• Eliminated floor trip hazards 100% and scored 98/100 on the 6S audit.',
      },
      {
        ...sample02,
        title: 'Sub-Assembly ST-01 — 10° Point-of-Use Gravity Flow Rack & Kanban',
        projectTitle: 'Sub-Assembly ST-01 — 10° Point-of-Use Gravity Flow Rack & Kanban',
        line: 'Copper Tube Sub-Assembly Line B',
        process: 'Kitting & Material Supply (ST-01)',
        owner: 'IE Technical · 6S Kaizen Team',
        problem: '1. Supply shelf stood 8 m away, forcing frequent operator walking.\n2. No Min-Max visual trigger led to intermittent line-side stockouts.',
        countermeasure: '1. Positioned a 10° Gravity Flow Rack within 0.5 m point-of-use reach.\n2. Added Green-Yellow-Red Min-Max strips and two-bin Kanban cards.',
        ideaPrinciple: 'Gravity Flow / FIFO Automation',
        ideaSpec: '140×65×150 cm · 10° Placon Rollers · Pickup Height 75–115 cm',
        ideaNote: 'Top lanes feed parts forward while the bottom lane returns empty trays, allowing rear replenishment without interrupting assembly.',
        result: '• Cut operator walking by 1,200 m/shift and reduced line-side stockouts to 0/week.\n• Enforced 100% FIFO inventory rotation.',
      },
      {
        id: 'showcase_compressor_pokayoke',
        title: 'Compressor Mounting ST-06 — Poka-Yoke Fixture & Zero-Torque Arm',
        projectTitle: 'Compressor Mounting ST-06 — Poka-Yoke Fixture & Zero-Torque Arm',
        line: 'Chassis Pre-Assembly Line',
        process: 'Compressor Mounting & Fastening (ST-06)',
        owner: 'IE Technical · Automation & Tooling',
        problem: 'Free-hand fastening caused chassis wobble, operator wrist strain, and missed bolt sequence defects (1.8% leak rework).',
        countermeasure: '1. Mounted a 360° zero-torque reaction arm with pneumatic clamping.\n2. Integrated a PLC 4-bolt counter interlock before pallet release.',
        ideaPrinciple: 'Poka-Yoke (ป้องกันความผิดพลาด)',
        ideaSpec: '8.5±0.3 N·m · 600 mm Arm Radius · PLC 4-Bolt Counter Interlock',
        ideaNote: 'Guide pins + pneumatic clamps stabilize the compressor base while the reaction arm absorbs 100% torque kickback and PLC guarantees 4/4 bolts.',
        kpiCt: '32s → 23s (-28.1%)',
        kpiMotion: '2.4m → 0.3m (-87.5%)',
        kpiSpace: 'Saved 1.2 sqm',
        kpiSafety: '95% Wrist Strain Reduction',
        kpiSaving: 'Missed-Bolt Defects 1.8% → 0 PPM',
        result: '• Cut cycle time by 9s/unit (-28.1%) and eliminated missed-bolt defects down to 0 PPM.\n• Upgraded station to Level-1 Ergonomics compliance.',
        categories: ['สะดวก (Seiton)', 'สุขลักษณะ (Seiketsu)', 'ปลอดภัย (Safety)'],
        wastes: ['Defects (ของเสีย/ชำรุด)', 'Motion (เคลื่อนไหวเกินจำเป็น)'],
        attachments: [],
        showKpiBar: true,
        showIdeaPanel: true,
        imgBefore: generateVectorIllustration('before-3'),
        fitBefore: 'contain',
        imgAfter: generateVectorIllustration('after-3'),
        fitAfter: 'contain',
        imgIdea: generateVectorIllustration('idea-3'),
        fitIdea: 'contain',
        status: 'มาตรฐานแล้ว (Standardized)',
        date: '2026-12-06',
        updatedAt: Date.now(),
      },
    ];
  }

  // Thai default
  return [
    {
      ...lineA,
      title: 'ปรับปรุงรถเข็นชั้นวาง 2 ชั้นระบบ FIFO (Line A PU Foam)',
      projectTitle: 'ปรับปรุงรถเข็นชั้นวางเหล็ก 2 ชั้น ระบบ FIFO พร้อมยางรองกันรอย (Line A PU Foam)',
      kpiCt: 'ลดเวลาหยิบจับ -35%',
      kpiMotion: '3.2m → 0.4m (-87%)',
      kpiSpace: 'จัดระเบียบพื้นที่ 1.5 ตร.ม.',
    },
    sample01,
    sample02,
    {
      id: 'showcase_compressor_pokayoke',
      title: 'ติดตั้งแขนกล Torque Arm และชุดจับยึด Poka-Yoke (ST-06)',
      projectTitle: 'ติดตั้งแขนกล Torque Arm และชุดจับยึด Poka-Yoke (ST-06)',
      line: 'สายประกอบคอมเพรสเซอร์ (Chassis Line)',
      process: 'สถานีขันยึดฐานคอมเพรสเซอร์ (ST-06)',
      owner: 'แผนก IE Technical · ทีม Tooling & Automation',
      status: 'มาตรฐานแล้ว (Standardized)',
      date: '2026-12-06',
      problem:
        '1. การใช้ไขควงลมด้วยมือเปล่าทำให้โครงตู้สั่นคลอน เกิดแรงสะท้อนที่ข้อมือพนักงาน\n' +
        '2. มีโอกาสขันสกรูไม่ครบ 4 จุด เกิดของเสียรั่วซึมในขั้นตอนทดสอบ 1.8%',
      countermeasure:
        '1. ติดตั้งแขนกลรับแรงบิด (Torque Reaction Arm) หมุนได้ 360° พร้อมแคลมป์ลมยึดฐาน\n' +
        '2. เชื่อมต่อระบบ PLC นับจำนวนการขันครบ 4 จุด (Poka-Yoke) ก่อนปล่อยงานไปสถานีถัดไป',
      ideaPrinciple: 'Poka-Yoke (ป้องกันความผิดพลาด)',
      ideaSpec: 'แรงบิด 8.5±0.3 N·m · รัศมีแขนกล 600 มม. · PLC นับครบ 4 จุดอัตโนมัติ',
      ideaNote:
        'ใช้สลักนำศูนย์ (Guide Pin) ร่วมกับแคลมป์ลมเพื่อล็อกตำแหน่งคอมเพรสเซอร์ให้นิ่ง 100% แขนกลรับแรงบิดช่วยลดภาระข้อมือและป้องกันการลืมขันสกรูจนเป็น 0 PPM',
      kpiCt: '32s → 23s (-28.1%)',
      kpiMotion: '2.4m → 0.3m (-87.5%)',
      kpiSpace: 'คืนพื้นที่ 1.2 ตร.ม.',
      kpiSafety: 'ลดแรงกระแทกข้อมือ 95%',
      kpiSaving: 'ลดของเสียขันข้ามจุด 1.8% → 0 PPM',
      result:
        '• ลด Cycle Time ลง 9 วินาที/เครื่อง (-28.1%) และลดปัญหาการขันสกรูไม่ครบจาก 1.8% เหลือ 0 PPM\n' +
        '• ผ่านมาตรฐานการยศาสตร์ (Ergonomics) ระดับ 1 ลดอาการเมื่อยล้าสะสมของพนักงานหน้างาน',
      categories: ['สะดวก (Seiton)', 'สุขลักษณะ (Seiketsu)', 'ปลอดภัย (Safety)'],
      wastes: ['Defects (ของเสีย/ชำรุด)', 'Motion (เคลื่อนไหวเกินจำเป็น)'],
      attachments: [],
      showKpiBar: true,
      showIdeaPanel: true,
      imgBefore: generateVectorIllustration('before-3'),
      fitBefore: 'contain',
      imgAfter: generateVectorIllustration('after-3'),
      fitAfter: 'contain',
      imgIdea: generateVectorIllustration('idea-3'),
      fitIdea: 'contain',
      updatedAt: Date.now(),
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
