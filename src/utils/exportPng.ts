import { FitMode, KaizenReport, SIX_S_PILLARS } from '../types/kaizen';

function loadHtmlImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    if (!src) {
      resolve(null);
      return;
    }
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines: number
): void {
  if (!text) return;
  const paragraphs = text.split('\n');
  let currentY = y;
  let linesDrawn = 0;

  for (const para of paragraphs) {
    if (linesDrawn >= maxLines) break;
    let line = '';
    for (let i = 0; i < para.length; i++) {
      const testLine = line + para[i];
      if (ctx.measureText(testLine).width > maxWidth && line.length > 0) {
        ctx.fillText(line, x, currentY);
        line = para[i];
        currentY += lineHeight;
        linesDrawn++;
        if (linesDrawn >= maxLines) break;
      } else {
        line = testLine;
      }
    }
    if (linesDrawn < maxLines && line.length > 0) {
      ctx.fillText(line, x, currentY);
      currentY += lineHeight;
      linesDrawn++;
    }
  }
}

function drawFittedImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement | null,
  boxX: number,
  boxY: number,
  boxW: number,
  boxH: number,
  fitMode: FitMode
): void {
  if (!img || !img.width || !img.height) return;
  ctx.save();
  drawRoundedRect(ctx, boxX, boxY, boxW, boxH, 10);
  ctx.clip();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(boxX, boxY, boxW, boxH);

  const imgRatio = img.width / img.height;
  const boxRatio = boxW / boxH;
  let drawW: number;
  let drawH: number;
  let drawX: number;
  let drawY: number;

  if (fitMode === 'cover') {
    if (imgRatio > boxRatio) {
      drawH = boxH;
      drawW = boxH * imgRatio;
      drawX = boxX - (drawW - boxW) / 2;
      drawY = boxY;
    } else {
      drawW = boxW;
      drawH = boxW / imgRatio;
      drawX = boxX;
      drawY = boxY - (drawH - boxH) / 2;
    }
  } else {
    if (imgRatio > boxRatio) {
      drawW = boxW;
      drawH = boxW / imgRatio;
      drawX = boxX;
      drawY = boxY + (boxH - drawH) / 2;
    } else {
      drawH = boxH;
      drawW = boxH * imgRatio;
      drawX = boxX + (boxW - drawW) / 2;
      drawY = boxY;
    }
  }

  ctx.drawImage(img, drawX, drawY, drawW, drawH);
  ctx.restore();
}

export async function exportSlideToPng(data: KaizenReport): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const hasIdeaPanel = Boolean(data.showIdeaPanel);

  const [imgBeforeObj, imgAfterObj, imgIdeaObj] = await Promise.all([
    loadHtmlImage(data.imgBefore),
    loadHtmlImage(data.imgAfter),
    hasIdeaPanel ? loadHtmlImage(data.imgIdea || '') : Promise.resolve(null),
  ]);

  const W = 1920;
  const H = 1080;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not initialize 2D canvas context');
  }

  // 1. Navy Slide Background
  ctx.fillStyle = '#0f294a';
  ctx.fillRect(0, 0, W, H);

  // 2. Main Title & Status Pill
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 38px "Prompt", "Sarabun", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(data.title, W / 2, 55, W - 580);

  if (data.status) {
    ctx.textAlign = 'right';
    ctx.font = 'bold 17px "Prompt", "Sarabun", sans-serif';
    ctx.fillStyle = '#bae6fd';
    ctx.fillText(data.status, W - 40, 50, 260);
  }

  // 3. Metadata Strip
  const metaY = 78;
  const metaH = 58;
  drawRoundedRect(ctx, 36, metaY, W - 72, metaH, 12);
  ctx.fillStyle = '#f1f5f9';
  ctx.fill();

  ctx.textAlign = 'left';
  const metaFields = [
    { label: 'ชื่อไลน์การผลิต:', val: data.line || '-', x: 58, maxW: 480 },
    { label: 'กระบวนการ:', val: data.process || '-', x: 630, maxW: 390 },
    { label: 'วันที่:', val: data.date || '-', x: 1120, maxW: 210 },
    { label: 'ผู้รับผิดชอบ:', val: data.owner || '-', x: 1410, maxW: 360 },
  ];

  metaFields.forEach((f) => {
    ctx.font = 'bold 20px "Prompt", "Sarabun", sans-serif';
    ctx.fillStyle = '#0f294a';
    ctx.fillText(f.label, f.x, metaY + 36);
    const lw = ctx.measureText(f.label).width;
    ctx.font = '600 20px "Sarabun", sans-serif';
    ctx.fillStyle = '#0f172a';
    ctx.fillText(f.val, f.x + lw + 10, metaY + 36, f.maxW);
  });

  // 4. Side-by-Side Comparison Cards (2 or 3 columns)
  const kpiHeight = data.showKpiBar ? 92 : 0;
  const cardTop = 152;
  const cardBottom = H - 172 - kpiHeight;
  const cardH = cardBottom - cardTop;
  const panelCount = hasIdeaPanel ? 3 : 2;
  const gap = 24;
  const cardW = (W - 72 - gap * (panelCount - 1)) / panelCount;

  const panels = [
    {
      x: 36,
      badgeText: 'ก่อนปรับปรุง (BEFORE)',
      badgeColor: '#d94e34',
      imgObj: imgBeforeObj,
      fit: data.fitBefore,
      boxTitle: 'ปัญหาที่พบ (Problem):',
      boxTitleColor: '#b91c1c',
      boxBg: '#fff1f2',
      text: data.problem || '-',
    },
    {
      x: 36 + cardW + gap,
      badgeText: 'หลังปรับปรุง (AFTER)',
      badgeColor: '#0e9f6e',
      imgObj: imgAfterObj,
      fit: data.fitAfter,
      boxTitle: 'แนวทางแก้ไข (Countermeasure):',
      boxTitleColor: '#047857',
      boxBg: '#ecfdf5',
      text: data.countermeasure || '-',
    },
  ];

  if (hasIdeaPanel) {
    panels.push({
      x: 36 + (cardW + gap) * 2,
      badgeText: 'แนวคิด / ผังอ้างอิง (IDEA)',
      badgeColor: '#6d28d9',
      imgObj: imgIdeaObj,
      fit: data.fitIdea || 'contain',
      boxTitle: 'แนวคิดการปรับปรุง / แบบร่าง:',
      boxTitleColor: '#5b21b6',
      boxBg: '#f5f3ff',
      text: data.ideaNote || '-',
    });
  }

  panels.forEach((p) => {
    drawRoundedRect(ctx, p.x, cardTop, cardW, cardH, 16);
    ctx.fillStyle = '#ffffff';
    ctx.fill();

    const badgeW = Math.min(320, cardW - 40);
    const badgeH = 44;
    drawRoundedRect(ctx, p.x + (cardW - badgeW) / 2, cardTop + 14, badgeW, badgeH, 10);
    ctx.fillStyle = p.badgeColor;
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = `bold ${hasIdeaPanel ? 20 : 22}px "Prompt", "Sarabun", sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText(p.badgeText, p.x + cardW / 2, cardTop + 44);

    const photoX = p.x + 18;
    const photoY = cardTop + 72;
    const photoW = cardW - 36;
    const photoH = cardH - 255;

    drawRoundedRect(ctx, photoX, photoY, photoW, photoH, 10);
    ctx.fillStyle = '#f8fafc';
    ctx.fill();
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 2;
    ctx.stroke();

    if (p.imgObj) {
      drawFittedImage(ctx, p.imgObj, photoX + 2, photoY + 2, photoW - 4, photoH - 4, p.fit);
    } else {
      ctx.fillStyle = '#94a3b8';
      ctx.font = '600 22px "Sarabun", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('ไม่มีรูปภาพ', photoX + photoW / 2, photoY + photoH / 2 + 8);
    }

    const descY = photoY + photoH + 16;
    const descH = cardTop + cardH - descY - 18;
    drawRoundedRect(ctx, photoX, descY, photoW, descH, 10);
    ctx.fillStyle = p.boxBg;
    ctx.fill();
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = p.boxTitleColor;
    ctx.font = `bold ${hasIdeaPanel ? 18 : 20}px "Prompt", "Sarabun", sans-serif`;
    ctx.fillText(p.boxTitle, photoX + 16, descY + 30);

    ctx.fillStyle = '#1e293b';
    ctx.font = `500 ${hasIdeaPanel ? 18 : 19}px "Sarabun", sans-serif`;
    drawWrappedText(ctx, p.text, photoX + 16, descY + 60, photoW - 32, 26, 4);
  });

  // 5. Optional IE Quantitative KPI Strip (5 columns)
  if (data.showKpiBar) {
    const kpiY = cardBottom + 14;
    drawRoundedRect(ctx, 36, kpiY, W - 72, 76, 12);
    ctx.fillStyle = '#f0f9ff';
    ctx.fill();

    const kpis = [
      { title: 'Cycle Time: ก่อน → หลัง', val: data.kpiCt || '-', color: '#047857' },
      { title: 'ระยะทางเดิน/หยิบ (เมตร)', val: data.kpiMotion || '-', color: '#1d4ed8' },
      { title: 'พื้นที่ประหยัดได้ (ตร.ม.)', val: data.kpiSpace || '-', color: '#4338ca' },
      { title: 'Safety / Ergonomics', val: data.kpiSafety || '-', color: '#b45309' },
      { title: 'Productivity / Saving', val: data.kpiSaving || '-', color: '#6d28d9' },
    ];
    const itemW = (W - 72 - 72) / 5;
    kpis.forEach((k, idx) => {
      const kx = 48 + idx * (itemW + 12);
      drawRoundedRect(ctx, kx, kpiY + 8, itemW, 60, 8);
      ctx.fillStyle = '#ffffff';
      ctx.fill();

      ctx.textAlign = 'left';
      ctx.fillStyle = '#0f294a';
      ctx.font = 'bold 15px "Prompt", "Sarabun", sans-serif';
      ctx.fillText(k.title, kx + 12, kpiY + 30, itemW - 20);

      ctx.fillStyle = k.color;
      ctx.font = 'bold 19px "Sarabun", sans-serif';
      ctx.fillText(k.val, kx + 12, kpiY + 56, itemW - 20);
    });
  }

  // 6. Bottom Summary & 6S Pillars Bar
  const footerY = H - 156;
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(0, footerY, W, 156);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#0f294a';
  ctx.font = 'bold 21px "Prompt", "Sarabun", sans-serif';
  ctx.fillText('ผลลัพธ์การเปลี่ยนแปลง / ตัวชี้วัด (Result / KPI Impact):', 40, footerY + 34);

  ctx.fillStyle = '#0f172a';
  ctx.font = '600 19px "Sarabun", sans-serif';
  drawWrappedText(ctx, data.result || '-', 545, footerY + 34, W - 590, 26, 2);

  // Divider
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(40, footerY + 96);
  ctx.lineTo(W - 40, footerY + 96);
  ctx.stroke();

  // 6S Checkboxes Render
  ctx.fillStyle = '#475569';
  ctx.font = 'bold 19px "Prompt", "Sarabun", sans-serif';
  ctx.fillText('หมวดหมู่กิจกรรม 6ส (6S Pillars):', 40, footerY + 132);

  let curX = 365;
  SIX_S_PILLARS.forEach((pName) => {
    const checked = data.categories.includes(pName);
    drawRoundedRect(ctx, curX, footerY + 114, 22, 22, 4);
    if (checked) {
      ctx.fillStyle = '#0f294a';
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(curX + 5, footerY + 125);
      ctx.lineTo(curX + 10, footerY + 130);
      ctx.lineTo(curX + 17, footerY + 119);
      ctx.stroke();
    } else {
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    ctx.fillStyle = checked ? '#0f294a' : '#475569';
    ctx.font = checked
      ? 'bold 19px "Prompt", "Sarabun", sans-serif'
      : '600 19px "Prompt", "Sarabun", sans-serif';
    ctx.fillText(pName, curX + 30, footerY + 132);
    curX += ctx.measureText(pName).width + 64;
  });

  const cleanName = (data.line || '6S_Kaizen_Report').replace(/[^a-zA-Z0-9ก-๙_-]/g, '_');
  const link = document.createElement('a');
  link.download = `6S_Before_After_${cleanName}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
