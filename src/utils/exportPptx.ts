import PptxGenJS from 'pptxgenjs';
import {
  ADVANTAGES,
  CANVAS_BLOCKS,
  CYL_BORDER_POINTS,
  CYL_PROVINCE_LINES,
  CYL_PROVINCE_POLYGONS,
  CYL_RELIEF_PATCHES,
  CYL_RIVER_DUERO,
  CYL_TREVINO_POINTS,
  CYL_WIND_CLUSTERS,
  DOWNTIME_COMPARISON,
  FLOW_STEPS,
  GANTT_TASKS,
  IMAGES,
  METHODOLOGIES,
  REVENUE_MIX,
  SECTOR_KPIS,
  SECTOR_NODES,
  SLIDES_META,
  SOLUTION_PILLARS,
} from '../data/slidesData';

const COLORS = {
  bg: '0B1F3A',
  bgDark: '071529',
  card: '112B4F',
  cardAlt: '153560',
  border: '21497A',
  teal: '00C2CB',
  lime: '9BE564',
  orange: 'F2A541',
  coral: 'FF6B6B',
  slate: '6A84A8',
  white: 'F4F7FB',
  muted: 'A9BCD4',
  grid: '1E3E68',
} as const;

const FONT_DISPLAY = 'Outfit';
const FONT_BODY = 'Plus Jakarta Sans';

// Closed typographic scale mirrored from CSS custom properties (1px = 0.75pt on 1280x720 -> 13.333x7.5 in)
const TYPO_PPTX = {
  hero: { fontFace: FONT_DISPLAY, fontSize: 57, bold: true },
  displayLg: { fontFace: FONT_DISPLAY, fontSize: 34.5, bold: true },
  slideTitle: { fontFace: FONT_DISPLAY, fontSize: 22.5, bold: true },
  subtitle: { fontFace: FONT_BODY, fontSize: 18, bold: false },
  metric: { fontFace: FONT_DISPLAY, fontSize: 25.5, bold: true },
  metricSm: { fontFace: FONT_DISPLAY, fontSize: 15, bold: true },
  cardTitle: { fontFace: FONT_DISPLAY, fontSize: 12.75, bold: true },
  eyebrow: { fontFace: FONT_BODY, fontSize: 9.75, bold: true },
  body: { fontFace: FONT_BODY, fontSize: 10.25, bold: false },
  bodySm: { fontFace: FONT_BODY, fontSize: 9, bold: false },
  label: { fontFace: FONT_BODY, fontSize: 8.25, bold: true },
  caption: { fontFace: FONT_BODY, fontSize: 8.25, bold: false },
  footer: { fontFace: FONT_BODY, fontSize: 9, bold: false },
} as const;

export type ImageResolver = (assetUrl: string) => Promise<string | null>;

function hexClean(hex: string): string {
  return hex.replace('#', '').toUpperCase();
}

export async function browserImageToDataUrl(assetUrl: string): Promise<string | null> {
  if (typeof fetch === 'undefined' || typeof FileReader === 'undefined') {
    return null;
  }
  try {
    const resolvedUrl =
      typeof document !== 'undefined' && document.baseURI
        ? new URL(assetUrl, document.baseURI).toString()
        : assetUrl;
    const res = await fetch(resolvedUrl);
    if (!res.ok) return null;
    const blob = await res.blob();
    return await new Promise<string | null>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        resolve(typeof reader.result === 'string' ? reader.result : null);
      };
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

async function browserCylMapToDataUrl(): Promise<string | null> {
  if (typeof document === 'undefined' || typeof Image === 'undefined' || typeof URL === 'undefined') {
    return null;
  }
  try {
    const provFills = CYL_PROVINCE_POLYGONS.map(
      (prov, idx) =>
        `<path d="${prov.d}" fill="${prov.highlight ? '#9BE564' : idx % 2 === 0 ? '#164270' : '#0E2C52'}" fill-opacity="${prov.highlight ? '0.12' : '0.42'}" />`,
    ).join('');

    const reliefPaths = CYL_RELIEF_PATCHES.map(
      (d) => `<path d="${d}" fill="#081A33" fill-opacity="0.46" />`,
    ).join('');

    const provPaths = CYL_PROVINCE_LINES.map(
      (d) =>
        `<path d="${d}" fill="none" stroke="#4E94D4" stroke-opacity="0.62" stroke-width="0.95" stroke-dasharray="2.2 2.2" stroke-linecap="round" />`,
    ).join('');

    const windSvg = CYL_WIND_CLUSTERS.map(
      (wc) =>
        `<circle cx="${wc.x}" cy="${wc.y}" r="${wc.radius}" fill="${wc.color}" fill-opacity="0.10" stroke="${wc.color}" stroke-opacity="0.30" stroke-width="0.8" stroke-dasharray="2 2" /><g transform="translate(${wc.x}, ${wc.y})" opacity="0.9"><line x1="0" y1="0" x2="0" y2="7.5" stroke="${wc.color}" stroke-width="1.2" /><line x1="0" y1="0" x2="0" y2="-5.2" stroke="#F4F7FB" stroke-width="1" /><line x1="0" y1="0" x2="4.5" y2="2.6" stroke="#F4F7FB" stroke-width="1" /><line x1="0" y1="0" x2="-4.5" y2="2.6" stroke="#F4F7FB" stroke-width="1" /></g>`,
    ).join('');

    const nodesSvg = SECTOR_NODES.map((n) => {
      const side = n.labelSide ?? 'right';
      const tx = side === 'left' ? n.x - 7.5 : side === 'right' ? n.x + 7.5 : n.x;
      const ty = side === 'top' ? n.y - 7.5 : side === 'bottom' ? n.y + (n.highlight ? 15.5 : 12) : n.y + 3;
      const anchor = side === 'left' ? 'end' : side === 'right' ? 'start' : 'middle';
      return `<circle cx="${n.x}" cy="${n.y}" r="${n.highlight ? 4.8 : 3.5}" fill="${n.color}" stroke="#F4F7FB" stroke-width="1.25" /><text x="${tx}" y="${ty}" text-anchor="${anchor}" fill="${n.highlight ? '#9BE564' : '#F4F7FB'}" stroke="#08172C" stroke-width="2.8" paint-order="stroke" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="${n.highlight ? '9.5' : '8.5'}" font-weight="${n.highlight ? '700' : '600'}">${n.name}</text>`;
    }).join('');

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="520" viewBox="0 0 320 260"><defs><linearGradient id="cylFill" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#143D66"/><stop offset="55%" stop-color="#102F54"/><stop offset="100%" stop-color="#0C2342"/></linearGradient><clipPath id="cylClip"><polygon points="${CYL_BORDER_POINTS}"/></clipPath></defs><polygon points="${CYL_BORDER_POINTS}" fill="none" stroke="#00C2CB" stroke-opacity="0.22" stroke-width="6.5" stroke-linejoin="round"/><polygon points="${CYL_BORDER_POINTS}" fill="url(#cylFill)"/><g clip-path="url(#cylClip)">${provFills}${reliefPaths}<path d="${CYL_RIVER_DUERO}" fill="none" stroke="#1D6BB0" stroke-width="3.2" stroke-opacity="0.28" stroke-linecap="round"/><path d="${CYL_RIVER_DUERO}" fill="none" stroke="#3991DB" stroke-width="1.45" stroke-opacity="0.82" stroke-linecap="round"/><text x="189" y="126.5" fill="#6CB7F0" fill-opacity="0.78" font-family="Plus Jakarta Sans, system-ui, sans-serif" font-size="5.8" font-weight="600">Río Duero</text></g>${provPaths}<polygon points="${CYL_BORDER_POINTS}" fill="none" stroke="#00C2CB" stroke-width="2.0" stroke-linejoin="round"/><polygon points="${CYL_TREVINO_POINTS}" fill="#123862" stroke="#00C2CB" stroke-width="1.35" stroke-linejoin="round"/>${windSvg}<circle cx="90" cy="141.1" r="20" fill="none" stroke="#9BE564" stroke-width="0.9" stroke-opacity="0.34" stroke-dasharray="3 3"/><circle cx="90" cy="141.1" r="10.5" fill="none" stroke="#9BE564" stroke-width="1.2" stroke-opacity="0.70"/>${nodesSvg}</svg>`;

    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    try {
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = reject;
        el.src = url;
      });
      const canvas = document.createElement('canvas');
      canvas.width = 640;
      canvas.height = 520;
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;
      ctx.drawImage(img, 0, 0, 640, 520);
      return canvas.toDataURL('image/png');
    } finally {
      URL.revokeObjectURL(url);
    }
  } catch {
    return null;
  }
}

function addCard(
  pres: PptxGenJS,
  slide: PptxGenJS.Slide,
  x: number,
  y: number,
  w: number,
  h: number,
  opts?: {
    fill?: string;
    border?: string;
    topBar?: string;
    transparency?: number;
    rectRadius?: number;
  },
): void {
  slide.addShape(pres.ShapeType.roundRect, {
    x,
    y,
    w,
    h,
    rectRadius: opts?.rectRadius ?? 0.08,
    fill: { color: opts?.fill ?? COLORS.card, transparency: opts?.transparency ?? 0 },
    line: opts?.border ? { color: opts.border, pt: 1 } : { color: opts?.fill ?? COLORS.card, pt: 0 },
  });

  if (opts?.topBar) {
    slide.addShape(pres.ShapeType.roundRect, {
      x: x + 0.14,
      y: y + 0.08,
      w: Math.max(0.2, w - 0.28),
      h: 0.045,
      rectRadius: 0.5,
      fill: { color: opts.topBar },
      line: { color: opts.topBar, pt: 0 },
    });
  }
}

function addIconBadge(
  pres: PptxGenJS,
  slide: PptxGenJS.Slide,
  x: number,
  y: number,
  size: number,
  symbol: string,
  accentHex: string,
): void {
  const accent = hexClean(accentHex);
  slide.addShape(pres.ShapeType.ellipse, {
    x,
    y,
    w: size,
    h: size,
    fill: { color: COLORS.bgDark },
    line: { color: accent, pt: 1.5 },
  });
  slide.addText(symbol, {
    x,
    y,
    w: size,
    h: size,
    fontFace: FONT_DISPLAY,
    fontSize: Math.max(8.5, Math.round(size * 22)),
    bold: true,
    color: accent,
    align: 'center',
    valign: 'middle',
    margin: 0,
  });
}

function addSlideChrome(
  pres: PptxGenJS,
  slide: PptxGenJS.Slide,
  slideNumber: number,
  eyebrow: string,
  title: string,
  speakerNotes: string,
): void {
  slide.background = { color: COLORS.bg };
  if (speakerNotes.trim().length > 0) {
    slide.addNotes(speakerNotes);
  }

  // Subtle decorative translucent circles
  slide.addShape(pres.ShapeType.ellipse, {
    x: 11.1,
    y: -1.1,
    w: 3.3,
    h: 3.3,
    fill: { color: COLORS.teal, transparency: 93 },
    line: { color: COLORS.teal, pt: 0 },
  });
  slide.addShape(pres.ShapeType.ellipse, {
    x: -1.0,
    y: 5.5,
    w: 2.6,
    h: 2.6,
    fill: { color: COLORS.lime, transparency: 94 },
    line: { color: COLORS.lime, pt: 0 },
  });

  // Header (unified typography system across all content slides)
  slide.addText(eyebrow.toUpperCase(), {
    x: 0.55,
    y: 0.30,
    w: 11.2,
    h: 0.25,
    ...TYPO_PPTX.eyebrow,
    color: COLORS.teal,
    margin: 0,
  });

  slide.addText(title, {
    x: 0.55,
    y: 0.54,
    w: 12.1,
    h: 0.48,
    ...TYPO_PPTX.slideTitle,
    color: COLORS.white,
    margin: 0,
  });

  slide.addShape(pres.ShapeType.roundRect, {
    x: 0.55,
    y: 1.10,
    w: 1.45,
    h: 0.045,
    rectRadius: 0.5,
    fill: { color: COLORS.teal },
    line: { color: COLORS.teal, pt: 0 },
  });
  slide.addShape(pres.ShapeType.roundRect, {
    x: 2.08,
    y: 1.10,
    w: 0.45,
    h: 0.045,
    rectRadius: 0.5,
    fill: { color: COLORS.lime },
    line: { color: COLORS.lime, pt: 0 },
  });

  // Footer
  slide.addShape(pres.ShapeType.rect, {
    x: 0.55,
    y: 7.04,
    w: 12.23,
    h: 0.015,
    fill: { color: COLORS.border },
    line: { color: COLORS.border, pt: 0 },
  });
  slide.addText('Ventara', {
    x: 0.55,
    y: 7.09,
    w: 9.2,
    h: 0.26,
    ...TYPO_PPTX.footer,
    color: COLORS.muted,
    margin: 0,
  });
  slide.addText(`${String(slideNumber).padStart(2, '0')} / ${String(SLIDES_META.length).padStart(2, '0')}`, {
    x: 11.4,
    y: 7.09,
    w: 1.38,
    h: 0.26,
    ...TYPO_PPTX.footer,
    bold: true,
    color: COLORS.teal,
    align: 'right',
    margin: 0,
  });
}

function drawVectorTurbine(pres: PptxGenJS, slide: PptxGenJS.Slide, cx: number, baseY: number, height: number, color: string): void {
  const towerW = height * 0.11;
  slide.addShape(pres.ShapeType.trapezoid, {
    x: cx - towerW / 2,
    y: baseY - height,
    w: towerW,
    h: height,
    fill: { color },
    line: { color, pt: 0 },
  });
  const hubR = height * 0.11;
  const topY = baseY - height;
  const bladeH = height * 0.46;
  const bladeW = height * 0.07;

  for (const angle of [0, 120, 240]) {
    const rad = ((angle - 90) * Math.PI) / 180;
    const mx = cx + Math.cos(rad) * (bladeH * 0.5);
    const my = topY + Math.sin(rad) * (bladeH * 0.5);
    slide.addShape(pres.ShapeType.triangle, {
      x: mx - bladeW / 2,
      y: my - bladeH / 2,
      w: bladeW,
      h: bladeH,
      rotate: angle,
      fill: { color: COLORS.white },
      line: { color: COLORS.white, pt: 0 },
    });
  }

  slide.addShape(pres.ShapeType.ellipse, {
    x: cx - hubR / 2,
    y: topY - hubR / 2,
    w: hubR,
    h: hubR,
    fill: { color: COLORS.white },
    line: { color: COLORS.white, pt: 0 },
  });
}

export async function buildPresentationPptx(
  imageResolver: ImageResolver = browserImageToDataUrl,
): Promise<PptxGenJS> {
  const pres = new PptxGenJS();
  pres.layout = 'LAYOUT_WIDE';
  pres.theme = { headFontFace: FONT_DISPLAY, bodyFontFace: FONT_BODY };
  pres.author = 'Ventara · FP Zamora';
  pres.company = 'Ventara';
  pres.subject = 'Business Model Canvas aplicado al Sector Energético en Castilla y León';
  pres.title = 'Ventara — Mantenimiento Predictivo Eólico';

  const [
    imgPortada,
    imgTecnico,
    imgDron,
    imgSupervisionPoster,
    imgPortalEolico,
    imgFlotaOperaciones,
    imgMitigacionPoster,
    imgEquipo,
    imgCierre,
    imgEmblema,
    imgLogotipo,
    imgCylMap,
  ] = await Promise.all([
    imageResolver(IMAGES.portada),
    imageResolver(IMAGES.tecnico),
    imageResolver(IMAGES.dron),
    imageResolver(IMAGES.supervisionPoster),
    imageResolver(IMAGES.portalEolico),
    imageResolver(IMAGES.flotaOperaciones),
    imageResolver(IMAGES.mitigacionPoster),
    imageResolver(IMAGES.equipo),
    imageResolver(IMAGES.cierre),
    imageResolver(IMAGES.emblema),
    imageResolver(IMAGES.logotipo),
    browserCylMapToDataUrl(),
  ]);

  // ---------------------------------------------------------------------------
  // SLIDE 1: PORTADA
  // ---------------------------------------------------------------------------
  const s1 = pres.addSlide();
  s1.background = { color: COLORS.bgDark };
  s1.addNotes(SLIDES_META[0].speakerNotes);
  if (imgPortada) {
    s1.addImage({ data: imgPortada, x: 0, y: 0, w: 13.333, h: 7.5 });
  }
  s1.addShape(pres.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 7.8,
    h: 7.5,
    fill: { color: COLORS.bgDark, transparency: 14 },
    line: { color: COLORS.bgDark, pt: 0 },
  });
  s1.addShape(pres.ShapeType.rect, {
    x: 7.8,
    y: 0,
    w: 5.533,
    h: 7.5,
    fill: { color: COLORS.bgDark, transparency: 42 },
    line: { color: COLORS.bgDark, pt: 0 },
  });

  // Left Editorial Column
  s1.addShape(pres.ShapeType.rect, {
    x: 0.72,
    y: 1.02,
    w: 0.45,
    h: 0.03,
    fill: { color: COLORS.teal },
    line: { color: COLORS.teal, pt: 0 },
  });
  s1.addText('SECTOR ENERGÉTICO', {
    x: 1.30,
    y: 0.88,
    w: 6.2,
    h: 0.30,
    ...TYPO_PPTX.eyebrow,
    color: COLORS.teal,
    valign: 'middle',
    margin: 0,
  });

  s1.addText('Ventara', {
    x: 0.70,
    y: 1.44,
    w: 7.4,
    h: 1.15,
    ...TYPO_PPTX.hero,
    color: COLORS.white,
    margin: 0,
  });

  s1.addText('Mantenimiento predictivo para parques eólicos en Castilla y León', {
    x: 0.72,
    y: 2.68,
    w: 6.8,
    h: 0.85,
    ...TYPO_PPTX.subtitle,
    color: COLORS.white,
    margin: 0,
  });

  s1.addShape(pres.ShapeType.roundRect, {
    x: 0.74,
    y: 3.74,
    w: 2.1,
    h: 0.045,
    rectRadius: 0.5,
    fill: { color: COLORS.lime },
    line: { color: COLORS.lime, pt: 0 },
  });

  const pillarsCover = [
    { title: 'Drones RGB', sub: 'Inspección óptica de alta resolución', x: 0.74, color: COLORS.teal },
    { title: 'Termografía IR', sub: 'Detección interna sin contacto', x: 2.94, color: COLORS.orange },
    { title: 'Visión Artificial', sub: 'Diagnóstico georreferenciado', x: 5.14, color: COLORS.lime },
  ];
  for (const p of pillarsCover) {
    s1.addShape(pres.ShapeType.rect, {
      x: p.x,
      y: 4.24,
      w: 1.98,
      h: 0.035,
      fill: { color: p.color },
      line: { color: p.color, pt: 0 },
    });
    s1.addText(p.title, {
      x: p.x,
      y: 4.38,
      w: 1.98,
      h: 0.30,
      ...TYPO_PPTX.body,
      bold: true,
      color: COLORS.white,
      margin: 0,
    });
    s1.addText(p.sub, {
      x: p.x,
      y: 4.68,
      w: 1.98,
      h: 0.48,
      ...TYPO_PPTX.bodySm,
      color: COLORS.muted,
      margin: 0,
    });
  }

  // Right Brand Focal Showcase
  addCard(pres, s1, 8.38, 0.76, 4.28, 6.08, {
    fill: COLORS.bgDark,
    border: COLORS.border,
    transparency: 16,
    rectRadius: 0.16,
  });
  s1.addText('INSPECCIÓN INTELIGENTE', {
    x: 8.70,
    y: 1.04,
    w: 2.2,
    h: 0.24,
    ...TYPO_PPTX.label,
    color: COLORS.muted,
    margin: 0,
  });
  s1.addText('CYL · 9 PROVINCIAS', {
    x: 10.72,
    y: 1.04,
    w: 1.62,
    h: 0.24,
    ...TYPO_PPTX.label,
    color: COLORS.teal,
    align: 'right',
    margin: 0,
  });

  s1.addShape(pres.ShapeType.ellipse, {
    x: 9.14,
    y: 1.72,
    w: 2.76,
    h: 2.76,
    fill: { color: COLORS.white, transparency: 5 },
    line: { color: COLORS.teal, pt: 1.5 },
  });
  if (imgEmblema) {
    s1.addImage({ data: imgEmblema, x: 9.55, y: 2.29, w: 1.94, h: 1.676 });
  }

  s1.addShape(pres.ShapeType.rect, {
    x: 8.72,
    y: 5.50,
    w: 3.60,
    h: 0.015,
    fill: { color: COLORS.border },
    line: { color: COLORS.border, pt: 0 },
  });
  const coverMetrics = [
    { val: '< 45 min', lbl: 'Parada / unidad', x: 8.70, color: COLORS.teal },
    { val: '0', lbl: 'Trabajo en altura', x: 9.92, color: COLORS.lime },
    { val: '< 48 h', lbl: 'Cobertura CyL', x: 11.14, color: COLORS.orange },
  ];
  for (const m of coverMetrics) {
    s1.addText(m.val, {
      x: m.x,
      y: 5.72,
      w: 1.18,
      h: 0.34,
      ...TYPO_PPTX.metricSm,
      color: m.color,
      align: 'center',
      margin: 0,
    });
    s1.addText(m.lbl, {
      x: m.x,
      y: 6.08,
      w: 1.18,
      h: 0.28,
      ...TYPO_PPTX.caption,
      color: COLORS.muted,
      align: 'center',
      margin: 0,
    });
  }

  // ---------------------------------------------------------------------------
  // SLIDE 2: CONTEXTO DEL SECTOR
  // ---------------------------------------------------------------------------
  const s2 = pres.addSlide();
  addSlideChrome(pres, s2, 2, SLIDES_META[1].eyebrow, SLIDES_META[1].title, SLIDES_META[1].speakerNotes);

  SECTOR_KPIS.forEach((kpi, i) => {
    const kx = 0.55 + i * 2.78;
    const colHex = hexClean(kpi.color);
    addCard(pres, s2, kx, 1.42, 2.58, 3.45, { border: COLORS.border, topBar: colHex });
    s2.addShape(pres.ShapeType.donut, {
      x: kx + 0.44,
      y: 1.66,
      w: 1.70,
      h: 1.70,
      fill: { color: colHex },
      line: { color: COLORS.bgDark, pt: 1.5 },
    });
    s2.addText(kpi.value, {
      x: kx + 0.14,
      y: 2.15,
      w: 2.30,
      h: 0.70,
      ...(kpi.value.length > 6 ? TYPO_PPTX.metricSm : TYPO_PPTX.metric),
      color: COLORS.white,
      align: 'center',
      valign: 'middle',
      margin: 0,
    });
    s2.addText(kpi.label, {
      x: kx + 0.14,
      y: 3.55,
      w: 2.30,
      h: 0.34,
      ...TYPO_PPTX.cardTitle,
      color: colHex,
      align: 'center',
      margin: 0,
    });
    s2.addText(kpi.detail, {
      x: kx + 0.14,
      y: 3.92,
      w: 2.30,
      h: 0.70,
      ...TYPO_PPTX.bodySm,
      color: COLORS.muted,
      align: 'center',
      margin: 0,
    });
  });

  addCard(pres, s2, 0.55, 5.08, 8.14, 1.72, { fill: COLORS.cardAlt, border: COLORS.teal });
  addIconBadge(pres, s2, 0.78, 5.50, 0.82, '⚡', COLORS.teal);
  s2.addText('Desafío operativo: fatiga estructural acumulada', {
    x: 1.82,
    y: 5.28,
    w: 6.55,
    h: 0.38,
    ...TYPO_PPTX.cardTitle,
    color: COLORS.white,
    margin: 0,
  });
  s2.addText(
    'La antigüedad eleva microgrietas, erosión en el borde de ataque y delaminaciones; exige inspecciones más precisas o planificar repotenciación.',
    {
      x: 1.82,
      y: 5.72,
      w: 6.55,
      h: 0.88,
      ...TYPO_PPTX.body,
      color: COLORS.muted,
      margin: 0,
    },
  );

  addCard(pres, s2, 8.92, 1.42, 3.86, 5.38, { border: COLORS.border, topBar: COLORS.lime });
  s2.addText('MAPA EÓLICO · CASTILLA Y LEÓN', {
    x: 9.15,
    y: 1.62,
    w: 3.40,
    h: 0.30,
    ...TYPO_PPTX.label,
    color: COLORS.lime,
    margin: 0,
  });

  addCard(pres, s2, 9.14, 1.98, 3.42, 3.22, { fill: '08172C', border: COLORS.teal, rectRadius: 0.14 });
  if (imgCylMap) {
    s2.addImage({ data: imgCylMap, x: 9.18, y: 2.02, w: 3.34, h: 2.78 });
    s2.addText('● Base Zamora     ● Nodos CyL     ● Polos eólicos', {
      x: 9.20,
      y: 4.86,
      w: 3.30,
      h: 0.24,
      ...TYPO_PPTX.caption,
      color: COLORS.muted,
      align: 'center',
      margin: 0,
    });
  } else {
    for (const node of SECTOR_NODES) {
      const nx = 9.14 + (node.x / 320) * 3.42;
      const ny = 1.98 + (node.y / 260) * 3.12;
      const colHex = hexClean(node.color);
      s2.addShape(pres.ShapeType.ellipse, {
        x: nx - 0.07,
        y: ny - 0.07,
        w: 0.14,
        h: 0.14,
        fill: { color: colHex },
        line: { color: COLORS.white, pt: 1 },
      });
      const labelOffset = node.labelSide === 'left' ? -0.58 : 0.10;
      s2.addText(node.name, {
        x: nx + labelOffset,
        y: ny - 0.12,
        w: 0.88,
        h: 0.22,
        ...TYPO_PPTX.caption,
        bold: Boolean('highlight' in node && node.highlight),
        color: COLORS.white,
        margin: 0,
      });
    }
  }
  drawVectorTurbine(pres, s2, 9.75, 6.56, 1.00, COLORS.teal);
  drawVectorTurbine(pres, s2, 10.62, 6.58, 0.78, COLORS.lime);
  s2.addText('Cobertura ágil (< 48 h) en las 9 provincias y corredores eólicos.', {
    x: 11.12,
    y: 5.52,
    w: 1.52,
    h: 1.15,
    ...TYPO_PPTX.caption,
    color: COLORS.muted,
    margin: 0,
  });

  // ---------------------------------------------------------------------------
  // SLIDE 3: EL PROBLEMA
  // ---------------------------------------------------------------------------
  const s3 = pres.addSlide();
  addSlideChrome(pres, s3, 3, SLIDES_META[2].eyebrow, SLIDES_META[2].title, SLIDES_META[2].speakerNotes);

  const slide3Issues = [
    {
      label: 'PRODUCCIÓN',
      icon: '⏱',
      color: COLORS.teal,
      title: 'Parada prolongada',
      text: 'El aerogenerador deja de producir electricidad durante horas o incluso días.',
    },
    {
      label: 'SEGURIDAD',
      icon: '▲',
      color: COLORS.orange,
      title: 'Riesgo de caída',
      text: 'Los técnicos se descuelgan con cuerdas para revisar la superficie de las palas.',
    },
    {
      label: 'LOGÍSTICA',
      icon: '€',
      color: COLORS.lime,
      title: 'Coste operativo',
      text: 'Cada visita requiere personal especializado, transporte y equipos de acceso vertical.',
    },
  ];

  slide3Issues.forEach((issue, idx) => {
    const px = 0.55 + idx * (2.58 + 0.18);
    addCard(pres, s3, px, 1.42, 2.58, 3.74, {
      border: COLORS.border,
      topBar: issue.color,
      rectRadius: 0.12,
    });
    addIconBadge(pres, s3, px + 0.16, 1.62, 0.38, issue.icon, issue.color);
    s3.addText(issue.label, {
      x: px + 0.62,
      y: 1.66,
      w: 1.24,
      h: 0.22,
      ...TYPO_PPTX.label,
      color: COLORS.muted,
      margin: 0,
    });
    s3.addText(`0${idx + 1}`, {
      x: px + 1.92,
      y: 1.66,
      w: 0.48,
      h: 0.22,
      ...TYPO_PPTX.label,
      color: issue.color,
      align: 'right',
      margin: 0,
    });
    s3.addText(issue.title, {
      x: px + 0.18,
      y: 2.38,
      w: 2.22,
      h: 0.38,
      ...TYPO_PPTX.cardTitle,
      color: issue.color,
      margin: 0,
    });
    s3.addText(issue.text, {
      x: px + 0.18,
      y: 2.86,
      w: 2.22,
      h: 1.40,
      ...TYPO_PPTX.body,
      color: COLORS.white,
      valign: 'top',
      margin: 0,
    });
  });

  addCard(pres, s3, 0.55, 5.34, 8.10, 1.46, {
    fill: COLORS.cardAlt,
    border: COLORS.teal,
    rectRadius: 0.12,
  });
  addIconBadge(pres, s3, 0.78, 5.76, 0.62, '◈', COLORS.teal);
  s3.addText('Daños que pasan inadvertidos', {
    x: 1.56,
    y: 5.56,
    w: 6.86,
    h: 0.32,
    ...TYPO_PPTX.cardTitle,
    color: COLORS.white,
    margin: 0,
  });
  s3.addText(
    'Una grieta sin detectar puede crecer y acabar en una avería que encarezca la reparación y alargue la parada.',
    {
      x: 1.56,
      y: 5.94,
      w: 6.86,
      h: 0.66,
      ...TYPO_PPTX.bodySm,
      color: COLORS.white,
      margin: 0,
    },
  );

  // Right Portrait Showcase
  addCard(pres, s3, 8.88, 1.42, 3.90, 5.38, {
    border: COLORS.border,
    topBar: COLORS.orange,
    rectRadius: 0.12,
  });
  s3.addText('INSPECCIÓN CON CUERDAS', {
    x: 9.10,
    y: 1.62,
    w: 3.46,
    h: 0.24,
    ...TYPO_PPTX.label,
    color: COLORS.orange,
    margin: 0,
  });
  if (imgTecnico) {
    s3.addImage({
      data: imgTecnico,
      x: 9.10,
      y: 1.94,
      w: 3.46,
      h: 4.02,
      sizing: { type: 'cover', w: 3.46, h: 4.02 },
      rounding: true,
    });
  } else {
    addCard(pres, s3, 9.10, 1.94, 3.46, 4.02, { fill: COLORS.bgDark, border: COLORS.border, rectRadius: 0.08 });
  }
  s3.addText('80–100', {
    x: 9.10,
    y: 6.10,
    w: 1.56,
    h: 0.48,
    ...TYPO_PPTX.metric,
    color: COLORS.white,
    margin: 0,
  });
  s3.addText('M DE ALTURA', {
    x: 10.68,
    y: 6.24,
    w: 1.88,
    h: 0.26,
    ...TYPO_PPTX.label,
    color: COLORS.orange,
    margin: 0,
  });

  // ---------------------------------------------------------------------------
  // SLIDE 4: LA SOLUCIÓN
  // ---------------------------------------------------------------------------
  const s4 = pres.addSlide();
  addSlideChrome(pres, s4, 4, SLIDES_META[3].eyebrow, SLIDES_META[3].title, SLIDES_META[3].speakerNotes);

  addCard(pres, s4, 0.55, 1.42, 6.02, 3.40, { border: COLORS.teal, topBar: COLORS.teal });
  s4.addText('Inspección multimodal sin contacto', {
    x: 0.78,
    y: 1.62,
    w: 4.30,
    h: 0.34,
    ...TYPO_PPTX.cardTitle,
    color: COLORS.white,
    margin: 0,
  });
  s4.addText('RGB + IR + IA', {
    x: 5.10,
    y: 1.66,
    w: 1.26,
    h: 0.24,
    ...TYPO_PPTX.label,
    color: COLORS.teal,
    align: 'right',
    margin: 0,
  });

  const solIcons = ['✦', '◉', '◈'];
  const sensorChannels = [
    {
      kicker: 'ÓPTICO · RGB ULTRA HD',
      title: 'Óptica RGB',
      desc: 'Las imágenes de alta resolución revelan grietas, erosión e impactos de rayo.',
    },
    {
      kicker: 'TÉRMICO · TERMOGRAFÍA IR',
      title: 'Termografía infrarroja',
      desc: 'Los contrastes de temperatura señalan posibles separaciones entre capas de la pala.',
    },
    {
      kicker: 'ANALÍTICA · VISIÓN IA',
      title: 'Visión artificial',
      desc: 'La IA localiza los daños en la pala y los clasifica según su gravedad.',
    },
  ];
  SOLUTION_PILLARS.forEach((pil, i) => {
    const ry = 2.10 + i * 0.86;
    const acc = hexClean(pil.accent);
    const ch = sensorChannels[i];
    addCard(pres, s4, 0.76, ry, 5.60, 0.76, { fill: '08172C', border: COLORS.border, rectRadius: 0.08 });
    addIconBadge(pres, s4, 0.90, ry + 0.14, 0.48, solIcons[i], acc);
    s4.addText(ch.kicker, {
      x: 1.50,
      y: ry + 0.06,
      w: 4.70,
      h: 0.18,
      ...TYPO_PPTX.label,
      color: acc,
      margin: 0,
    });
    s4.addText(ch.title, {
      x: 1.50,
      y: ry + 0.24,
      w: 4.70,
      h: 0.24,
      ...TYPO_PPTX.body,
      bold: true,
      color: COLORS.white,
      margin: 0,
    });
    s4.addText(ch.desc, {
      x: 1.50,
      y: ry + 0.48,
      w: 4.70,
      h: 0.22,
      ...TYPO_PPTX.bodySm,
      color: COLORS.muted,
      margin: 0,
    });
  });

  addCard(pres, s4, 6.78, 1.42, 6.00, 3.40, { fill: '08172C', border: COLORS.border });
  s4.addText('CAPTACIÓN AÉREA EN TIEMPO REAL', {
    x: 6.98,
    y: 1.54,
    w: 3.50,
    h: 0.22,
    ...TYPO_PPTX.label,
    color: COLORS.teal,
    margin: 0,
  });
  s4.addText('LIDAR · DUAL RGB/IR', {
    x: 10.50,
    y: 1.54,
    w: 2.08,
    h: 0.22,
    ...TYPO_PPTX.label,
    color: COLORS.muted,
    align: 'right',
    margin: 0,
  });
  if (imgDron) {
    s4.addImage({ data: imgDron, x: 7.46, y: 1.82, w: 4.64, h: 2.61, rounding: true });
  }
  s4.addText('Dron industrial con carga dual RGB + sensor térmico IR', {
    x: 6.98,
    y: 4.50,
    w: 3.90,
    h: 0.24,
    ...TYPO_PPTX.bodySm,
    bold: true,
    color: COLORS.white,
    margin: 0,
  });
  s4.addText('DIAGNÓSTICO < 45 MIN', {
    x: 10.90,
    y: 4.50,
    w: 1.68,
    h: 0.24,
    ...TYPO_PPTX.label,
    color: COLORS.lime,
    align: 'right',
    margin: 0,
  });

  addCard(pres, s4, 0.55, 5.00, 12.23, 1.82, { fill: COLORS.cardAlt, border: COLORS.border });
  s4.addText('FLUJO OPERATIVO COMPLETO', {
    x: 0.78,
    y: 5.12,
    w: 4.00,
    h: 0.24,
    ...TYPO_PPTX.label,
    color: COLORS.lime,
    margin: 0,
  });
  s4.addText('Del vuelo en parque al informe técnico georreferenciado', {
    x: 5.00,
    y: 5.12,
    w: 7.54,
    h: 0.24,
    ...TYPO_PPTX.bodySm,
    color: COLORS.muted,
    align: 'right',
    margin: 0,
  });

  FLOW_STEPS.forEach((step, idx) => {
    const bx = 0.76 + idx * (1.72 + 0.29);
    const colHex = hexClean(step.color);
    addCard(pres, s4, bx, 5.44, 1.72, 1.24, { fill: COLORS.bgDark, border: colHex, rectRadius: 0.1 });
    addIconBadge(pres, s4, bx + 0.63, 5.54, 0.46, `0${step.step}`, colHex);
    s4.addText(step.label, {
      x: bx + 0.08,
      y: 6.08,
      w: 1.56,
      h: 0.50,
      ...TYPO_PPTX.bodySm,
      bold: true,
      color: COLORS.white,
      align: 'center',
      valign: 'middle',
      margin: 0,
    });
    if (idx < FLOW_STEPS.length - 1) {
      s4.addShape(pres.ShapeType.rightArrow, {
        x: bx + 1.76,
        y: 5.94,
        w: 0.21,
        h: 0.22,
        fill: { color: COLORS.teal },
        line: { color: COLORS.teal, pt: 0 },
      });
    }
  });

  // ---------------------------------------------------------------------------
  // SLIDE 5: VENTAJAS CLAVE + GRÁFICO DE BARRAS NATIVO + SUPERVISIÓN REMOTA 16:9
  // ---------------------------------------------------------------------------
  const s5 = pres.addSlide();
  addSlideChrome(pres, s5, 5, SLIDES_META[4].eyebrow, SLIDES_META[4].title, SLIDES_META[4].speakerNotes);

  const advIcons = ['⏱', '⚡', '✓', '◈'];
  ADVANTAGES.forEach((adv, i) => {
    const vx = 0.55 + i * 3.105;
    const acc = hexClean(adv.color);
    addCard(pres, s5, vx, 1.42, 2.91, 1.88, { border: COLORS.border, topBar: acc, rectRadius: 0.12 });
    addIconBadge(pres, s5, vx + 2.24, 1.60, 0.44, advIcons[i], acc);
    s5.addText(adv.metric, {
      x: vx + 0.22,
      y: 2.02,
      w: 2.46,
      h: 0.56,
      ...TYPO_PPTX.metric,
      color: acc,
      margin: 0,
    });
    s5.addText(adv.label, {
      x: vx + 0.22,
      y: 2.64,
      w: 2.46,
      h: 0.52,
      ...TYPO_PPTX.bodySm,
      color: COLORS.white,
      margin: 0,
    });
  });

  // Bottom Left: Horizontal Native Bar Chart (sized so right video card keeps clean 16:9)
  addCard(pres, s5, 0.55, 3.50, 6.42, 3.28, { border: COLORS.teal, topBar: COLORS.teal, rectRadius: 0.12 });
  s5.addText('Tiempo de parada por aerogenerador (horas)', {
    x: 0.78,
    y: 3.68,
    w: 5.96,
    h: 0.34,
    ...TYPO_PPTX.cardTitle,
    color: COLORS.white,
    margin: 0,
  });

  s5.addChart(
    pres.ChartType.bar,
    [
      {
        name: 'Horas de parada',
        labels: DOWNTIME_COMPARISON.map((d) => d.label),
        values: DOWNTIME_COMPARISON.map((d) => d.hours),
      },
    ],
    {
      x: 0.76,
      y: 4.06,
      w: 5.98,
      h: 2.26,
      barDir: 'bar',
      barGrouping: 'clustered',
      barGapWidthPct: 80,
      chartColors: [COLORS.coral, COLORS.teal],
      showLegend: false,
      showTitle: false,
      showValue: true,
      dataLabelPosition: 'outEnd',
      dataLabelColor: COLORS.white,
      dataLabelFontFace: FONT_BODY,
      dataLabelFontSize: 10.25,
      dataLabelFontBold: true,
      catAxisLabelColor: COLORS.white,
      catAxisLabelFontFace: FONT_BODY,
      catAxisLabelFontSize: 10.25,
      catAxisLineColor: COLORS.border,
      valAxisMinVal: 0,
      valAxisMaxVal: 45,
      valAxisMajorUnit: 15,
      valAxisLabelColor: COLORS.muted,
      valAxisLabelFontFace: FONT_BODY,
      valAxisLabelFontSize: 9,
      valGridLine: { color: COLORS.grid, size: 0.75, style: 'solid' },
      catGridLine: { style: 'none' },
      plotArea: { fill: { color: COLORS.card } },
      chartArea: { fill: { color: COLORS.card } },
    },
  );

  s5.addText('* Valores ilustrativos (24–48 h tradicional vs < 45 min con dron + IA).', {
    x: 0.78,
    y: 6.40,
    w: 5.96,
    h: 0.26,
    ...TYPO_PPTX.caption,
    color: COLORS.muted,
    margin: 0,
  });

  // Bottom Right: Supervision Remota 16:9 Showcase (matching Slide 05 web video panel)
  addCard(pres, s5, 7.18, 3.50, 5.60, 3.28, { fill: '08172C', border: COLORS.teal, topBar: COLORS.teal, rectRadius: 0.12 });
  s5.addText('SUPERVISIÓN REMOTA', {
    x: 7.42,
    y: 3.68,
    w: 3.10,
    h: 0.22,
    ...TYPO_PPTX.label,
    color: COLORS.teal,
    margin: 0,
  });
  s5.addText('TIEMPO REAL · 16:9', {
    x: 10.52,
    y: 3.68,
    w: 2.02,
    h: 0.22,
    ...TYPO_PPTX.label,
    color: COLORS.lime,
    align: 'right',
    margin: 0,
  });

  // Exact 16:9 poster frame: 4.40 x 2.475 in
  if (imgSupervisionPoster) {
    s5.addImage({ data: imgSupervisionPoster, x: 7.78, y: 3.94, w: 4.40, h: 2.475, rounding: true });
  } else {
    addCard(pres, s5, 7.78, 3.94, 4.40, 2.475, { fill: COLORS.bgDark, border: COLORS.border, rectRadius: 0.08 });
    s5.addText('Supervisión remota Ventara (16:9)', {
      x: 7.78,
      y: 4.95,
      w: 4.40,
      h: 0.40,
      ...TYPO_PPTX.bodySm,
      color: COLORS.muted,
      align: 'center',
      valign: 'middle',
      margin: 0,
    });
  }

  s5.addText('Supervisión remota y telemetría aérea en tiempo real.', {
    x: 7.42,
    y: 6.46,
    w: 4.10,
    h: 0.24,
    ...TYPO_PPTX.caption,
    color: COLORS.muted,
    margin: 0,
  });
  s5.addText('RGB + IR', {
    x: 11.54,
    y: 6.46,
    w: 1.00,
    h: 0.24,
    ...TYPO_PPTX.label,
    color: COLORS.teal,
    align: 'right',
    margin: 0,
  });

  // ---------------------------------------------------------------------------
  // SLIDE 6: BUSINESS MODEL CANVAS (PARTE 1 — 9 BLOQUES COMPLETOS)
  // ---------------------------------------------------------------------------
  const s6 = pres.addSlide();
  addSlideChrome(pres, s6, 6, SLIDES_META[5].eyebrow, SLIDES_META[5].title, SLIDES_META[5].speakerNotes);

  const drawCanvasCard = (
    x: number,
    y: number,
    w: number,
    h: number,
    blockKey: keyof typeof CANVAS_BLOCKS,
    highlighted = false,
    twoCols = false,
  ) => {
    const blk = CANVAS_BLOCKS[blockKey];
    const colHex = hexClean(blk.color);
    addCard(pres, s6, x, y, w, h, {
      fill: highlighted ? COLORS.cardAlt : COLORS.card,
      border: highlighted ? colHex : COLORS.border,
      topBar: colHex,
      rectRadius: 0.05,
    });
    addIconBadge(pres, s6, x + 0.12, y + 0.15, 0.30, String(blk.number), colHex);
    s6.addText(blk.title, {
      x: x + 0.48,
      y: y + 0.14,
      w: w - 0.56,
      h: 0.32,
      fontFace: FONT_DISPLAY,
      fontSize: TYPO_PPTX.bodySm.fontSize,
      bold: true,
      color: colHex,
      valign: 'middle',
      margin: 0,
    });
    if (twoCols) {
      const colW = (w - 0.36) / 2;
      const leftItems = blk.items.filter((_, idx) => idx % 2 === 0);
      const rightItems = blk.items.filter((_, idx) => idx % 2 === 1);
      [leftItems, rightItems].forEach((colItems, colIdx) => {
        const textRuns = colItems.map((item) => ({
          text: `▸ ${item}`,
          options: {
            breakLine: true,
            ...TYPO_PPTX.caption,
            color: COLORS.white,
            paraSpaceAfter: 3,
          },
        }));
        s6.addText(textRuns, {
          x: x + 0.12 + colIdx * (colW + 0.12),
          y: y + 0.50,
          w: colW,
          h: h - 0.56,
          valign: 'top',
          margin: 0,
        });
      });
      return;
    }
    const textRuns = blk.items.map((item) => ({
      text: `▸ ${item}`,
      options: {
        breakLine: true,
        ...TYPO_PPTX.caption,
        color: COLORS.white,
        paraSpaceAfter: 2,
      },
    }));
    s6.addText(textRuns, {
      x: x + 0.12,
      y: y + 0.50,
      w: w - 0.24,
      h: h - 0.56,
      valign: 'top',
      margin: 0,
    });
  };

  const cw = 2.35;
  const cg = 0.12;
  const yTop = 1.38;
  const hFull = 4.02;
  const hHalf = 1.95;

  drawCanvasCard(0.55, yTop, cw, hFull, 'partners');
  drawCanvasCard(0.55 + (cw + cg), yTop, cw, hHalf, 'activities');
  drawCanvasCard(0.55 + (cw + cg), yTop + hHalf + cg, cw, hHalf, 'resources');
  drawCanvasCard(0.55 + 2 * (cw + cg), yTop, cw, hFull, 'value', true);
  drawCanvasCard(0.55 + 3 * (cw + cg), yTop, cw, hHalf, 'relationships');
  drawCanvasCard(0.55 + 3 * (cw + cg), yTop + hHalf + cg, cw, hHalf, 'channels');
  drawCanvasCard(0.55 + 4 * (cw + cg), yTop, cw, hFull, 'segments');

  const yBot = yTop + hFull + cg;
  const hw = 6.055;
  drawCanvasCard(0.55, yBot, hw, 1.38, 'costs', false, true);
  drawCanvasCard(0.55 + hw + cg, yBot, hw, 1.38, 'revenue', false, true);

  // ---------------------------------------------------------------------------
  // SLIDE 7: CANVAS PARTE 2 (MERCADO + PROPUESTA DE VALOR + INGRESOS NATIVO)
  // ---------------------------------------------------------------------------
  const s7 = pres.addSlide();
  addSlideChrome(pres, s7, 7, SLIDES_META[6].eyebrow, SLIDES_META[6].title, SLIDES_META[6].speakerNotes);

  const marketBlocksExport = [
    { blk: CANVAS_BLOCKS.segments, accent: COLORS.teal, icon: '◈' },
    { blk: CANVAS_BLOCKS.channels, accent: COLORS.orange, icon: '▲' },
    { blk: CANVAS_BLOCKS.relationships, accent: COLORS.lime, icon: '✦' },
  ];

  marketBlocksExport.forEach(({ blk, accent, icon }, idx) => {
    const bx = 0.55 + idx * (2.38 + 0.19);
    addCard(pres, s7, bx, 1.42, 2.38, 3.88, { border: COLORS.border, topBar: accent, rectRadius: 0.12 });
    addIconBadge(pres, s7, bx + 0.16, 1.62, 0.38, icon, accent);
    s7.addText('MERCADO', {
      x: bx + 0.62,
      y: 1.66,
      w: 1.06,
      h: 0.22,
      ...TYPO_PPTX.label,
      color: COLORS.muted,
      margin: 0,
    });
    s7.addText(`0${blk.number}`, {
      x: bx + 1.72,
      y: 1.66,
      w: 0.48,
      h: 0.22,
      ...TYPO_PPTX.label,
      color: accent,
      align: 'right',
      margin: 0,
    });
    s7.addText(blk.title, {
      x: bx + 0.16,
      y: 2.16,
      w: 2.06,
      h: 0.36,
      ...TYPO_PPTX.cardTitle,
      color: accent,
      margin: 0,
    });
    s7.addText(
      blk.items.map((item) => ({
        text: `• ${item}`,
        options: { breakLine: true, ...TYPO_PPTX.bodySm, color: COLORS.white, paraSpaceAfter: 6 },
      })),
      { x: bx + 0.16, y: 2.62, w: 2.06, h: 2.52, valign: 'top', margin: 0 },
    );
  });

  // Left Bottom: Value Proposition Strip (Block 02)
  addCard(pres, s7, 0.55, 5.46, 7.52, 1.36, { border: COLORS.teal, rectRadius: 0.12 });
  s7.addText('02 · PROPUESTA DE VALOR', {
    x: 0.78,
    y: 5.62,
    w: 4.10,
    h: 0.22,
    ...TYPO_PPTX.label,
    color: COLORS.teal,
    margin: 0,
  });
  s7.addText(
    'Detección precoz de grietas y delaminaciones. El cliente recibe un informe con la ubicación y gravedad de cada daño.',
    {
      x: 0.78,
      y: 5.88,
      w: 4.10,
      h: 0.78,
      ...TYPO_PPTX.bodySm,
      color: COLORS.white,
      valign: 'top',
      margin: 0,
    },
  );
  s7.addShape(pres.ShapeType.rect, {
    x: 5.02,
    y: 5.66,
    w: 0.015,
    h: 0.96,
    fill: { color: COLORS.border },
    line: { color: COLORS.border, pt: 0 },
  });
  s7.addText('< 45 min', {
    x: 5.14,
    y: 5.68,
    w: 1.38,
    h: 0.44,
    ...TYPO_PPTX.metricSm,
    color: COLORS.teal,
    margin: 0,
  });
  s7.addText('Parada por turbina', {
    x: 5.14,
    y: 6.18,
    w: 1.38,
    h: 0.32,
    ...TYPO_PPTX.caption,
    color: COLORS.muted,
    margin: 0,
  });
  s7.addShape(pres.ShapeType.rect, {
    x: 6.60,
    y: 5.66,
    w: 0.015,
    h: 0.96,
    fill: { color: COLORS.border },
    line: { color: COLORS.border, pt: 0 },
  });
  s7.addText('< 48 h', {
    x: 6.72,
    y: 5.68,
    w: 1.24,
    h: 0.44,
    ...TYPO_PPTX.metricSm,
    color: COLORS.lime,
    margin: 0,
  });
  s7.addText('Respuesta en CyL', {
    x: 6.72,
    y: 6.18,
    w: 1.24,
    h: 0.32,
    ...TYPO_PPTX.caption,
    color: COLORS.muted,
    margin: 0,
  });

  // Right Top: Field Portal Photo
  addCard(pres, s7, 8.28, 1.42, 4.50, 1.90, { fill: '08172C', border: COLORS.teal, rectRadius: 0.12 });
  if (imgPortalEolico) {
    s7.addImage({
      data: imgPortalEolico,
      x: 8.30,
      y: 1.44,
      w: 4.46,
      h: 1.86,
      sizing: { type: 'cover', w: 4.46, h: 1.86 },
      rounding: true,
    });
  }
  s7.addShape(pres.ShapeType.rect, {
    x: 8.30,
    y: 2.74,
    w: 4.46,
    h: 0.56,
    fill: { color: COLORS.bgDark, transparency: 14 },
    line: { color: COLORS.bgDark, pt: 0 },
  });
  s7.addText('PORTAL DE CLIENTES EN CAMPO', {
    x: 8.48,
    y: 2.90,
    w: 3.10,
    h: 0.24,
    ...TYPO_PPTX.label,
    color: COLORS.white,
    margin: 0,
  });
  s7.addText('CyL · < 48 h', {
    x: 11.56,
    y: 2.90,
    w: 1.04,
    h: 0.24,
    ...TYPO_PPTX.caption,
    bold: true,
    color: COLORS.lime,
    align: 'right',
    margin: 0,
  });

  // Right Bottom: Revenue Engine (Block 05 + Native Doughnut Chart -> chart2.xml)
  const revBlkExport = CANVAS_BLOCKS.revenue;
  addCard(pres, s7, 8.28, 3.48, 4.50, 3.34, {
    fill: COLORS.card,
    border: COLORS.teal,
    rectRadius: 0.12,
  });
  addIconBadge(pres, s7, 8.48, 3.64, 0.36, '€', COLORS.lime);
  s7.addText(revBlkExport.title, {
    x: 8.92,
    y: 3.66,
    w: 2.50,
    h: 0.32,
    ...TYPO_PPTX.cardTitle,
    color: COLORS.white,
    margin: 0,
  });
  s7.addText('BLOQUE 05', {
    x: 11.46,
    y: 3.70,
    w: 1.12,
    h: 0.24,
    ...TYPO_PPTX.label,
    color: COLORS.teal,
    align: 'right',
    margin: 0,
  });

  s7.addChart(
    pres.ChartType.doughnut,
    [
      {
        name: 'Distribución de ingresos',
        labels: REVENUE_MIX.map((r) => r.label),
        values: REVENUE_MIX.map((r) => r.pct),
      },
    ],
    {
      x: 8.42,
      y: 4.04,
      w: 4.22,
      h: 2.66,
      holeSize: 56,
      chartColors: REVENUE_MIX.map((r) => hexClean(r.color)),
      showLegend: true,
      legendPos: 'r',
      legendColor: COLORS.white,
      legendFontFace: FONT_BODY,
      legendFontSize: 8.5,
      showPercent: true,
      showValue: false,
      dataLabelColor: COLORS.white,
      dataLabelFontFace: FONT_DISPLAY,
      dataLabelFontSize: 9,
      dataLabelFontBold: true,
      plotArea: { fill: { color: COLORS.card } },
      chartArea: { fill: { color: COLORS.card } },
    },
  );

  // ---------------------------------------------------------------------------
  // SLIDE 8: CANVAS PARTE 3 (OPERACIONES + SOCIOS + CAPEX/OPEX COSTES)
  // ---------------------------------------------------------------------------
  const s8 = pres.addSlide();
  addSlideChrome(pres, s8, 8, SLIDES_META[7].eyebrow, SLIDES_META[7].title, SLIDES_META[7].speakerNotes);

  const opsBlocksExport = [
    { blk: CANVAS_BLOCKS.resources, accent: COLORS.teal, icon: '◈' },
    { blk: CANVAS_BLOCKS.activities, accent: COLORS.orange, icon: '⚙' },
    { blk: CANVAS_BLOCKS.partners, accent: COLORS.lime, icon: '✦' },
  ];

  opsBlocksExport.forEach(({ blk, accent, icon }, idx) => {
    const bx = 0.55 + idx * (2.38 + 0.19);
    addCard(pres, s8, bx, 1.42, 2.38, 3.88, { border: COLORS.border, topBar: accent, rectRadius: 0.12 });
    addIconBadge(pres, s8, bx + 0.16, 1.62, 0.38, icon, accent);
    s8.addText('OPERACIONES', {
      x: bx + 0.62,
      y: 1.66,
      w: 1.06,
      h: 0.22,
      ...TYPO_PPTX.label,
      color: COLORS.muted,
      margin: 0,
    });
    s8.addText(`0${blk.number}`, {
      x: bx + 1.72,
      y: 1.66,
      w: 0.48,
      h: 0.22,
      ...TYPO_PPTX.label,
      color: accent,
      align: 'right',
      margin: 0,
    });
    s8.addText(blk.title, {
      x: bx + 0.16,
      y: 2.16,
      w: 2.06,
      h: 0.36,
      ...TYPO_PPTX.cardTitle,
      color: accent,
      margin: 0,
    });
    s8.addText(
      blk.items.map((item) => ({
        text: `• ${item}`,
        options: { breakLine: true, ...TYPO_PPTX.bodySm, color: COLORS.white, paraSpaceAfter: 5 },
      })),
      { x: bx + 0.16, y: 2.60, w: 2.06, h: 2.58, valign: 'top', margin: 0 },
    );
  });

  // Left Bottom: Value Proposition Strip (Block 02)
  addCard(pres, s8, 0.55, 5.46, 7.52, 1.36, { border: COLORS.teal, rectRadius: 0.12 });
  s8.addText('02 · PROPUESTA DE VALOR', {
    x: 0.78,
    y: 5.62,
    w: 4.10,
    h: 0.22,
    ...TYPO_PPTX.label,
    color: COLORS.teal,
    margin: 0,
  });
  s8.addText(
    'El dron inspecciona las palas sin trabajos en altura. Un técnico valida cada daño antes de emitir el informe.',
    {
      x: 0.78,
      y: 5.88,
      w: 4.10,
      h: 0.78,
      ...TYPO_PPTX.bodySm,
      color: COLORS.white,
      valign: 'top',
      margin: 0,
    },
  );
  s8.addShape(pres.ShapeType.rect, {
    x: 5.02,
    y: 5.66,
    w: 0.015,
    h: 0.96,
    fill: { color: COLORS.border },
    line: { color: COLORS.border, pt: 0 },
  });
  s8.addText('< 45 min', {
    x: 5.14,
    y: 5.68,
    w: 1.38,
    h: 0.44,
    ...TYPO_PPTX.metricSm,
    color: COLORS.teal,
    margin: 0,
  });
  s8.addText('Parada por turbina', {
    x: 5.14,
    y: 6.18,
    w: 1.38,
    h: 0.32,
    ...TYPO_PPTX.caption,
    color: COLORS.muted,
    margin: 0,
  });
  s8.addShape(pres.ShapeType.rect, {
    x: 6.60,
    y: 5.66,
    w: 0.015,
    h: 0.96,
    fill: { color: COLORS.border },
    line: { color: COLORS.border, pt: 0 },
  });
  s8.addText('< 48 h', {
    x: 6.72,
    y: 5.68,
    w: 1.24,
    h: 0.44,
    ...TYPO_PPTX.metricSm,
    color: COLORS.lime,
    margin: 0,
  });
  s8.addText('Respuesta en CyL', {
    x: 6.72,
    y: 6.18,
    w: 1.24,
    h: 0.32,
    ...TYPO_PPTX.caption,
    color: COLORS.muted,
    margin: 0,
  });

  // Right Top: Fleet Mobile Base Photo
  addCard(pres, s8, 8.28, 1.42, 4.50, 1.90, { fill: '08172C', border: COLORS.lime, rectRadius: 0.12 });
  if (imgFlotaOperaciones) {
    s8.addImage({
      data: imgFlotaOperaciones,
      x: 8.30,
      y: 1.44,
      w: 4.46,
      h: 1.86,
      sizing: { type: 'cover', w: 4.46, h: 1.86 },
      rounding: true,
    });
  }
  s8.addShape(pres.ShapeType.rect, {
    x: 8.30,
    y: 2.74,
    w: 4.46,
    h: 0.56,
    fill: { color: COLORS.bgDark, transparency: 14 },
    line: { color: COLORS.bgDark, pt: 0 },
  });
  s8.addText('BASE MÓVIL DE INSPECCIÓN', {
    x: 8.48,
    y: 2.90,
    w: 3.10,
    h: 0.24,
    ...TYPO_PPTX.label,
    color: COLORS.white,
    margin: 0,
  });
  s8.addText('RGB + IR', {
    x: 11.56,
    y: 2.90,
    w: 1.04,
    h: 0.24,
    ...TYPO_PPTX.caption,
    bold: true,
    color: COLORS.lime,
    align: 'right',
    margin: 0,
  });

  // Right Bottom: Cost Structure (Block 09)
  const costsBlk = CANVAS_BLOCKS.costs;
  addCard(pres, s8, 8.28, 3.48, 4.50, 3.34, {
    fill: COLORS.card,
    border: COLORS.coral,
    rectRadius: 0.12,
  });
  addIconBadge(pres, s8, 8.48, 3.64, 0.36, '€', COLORS.orange);
  s8.addText(costsBlk.title, {
    x: 8.92,
    y: 3.66,
    w: 2.50,
    h: 0.32,
    ...TYPO_PPTX.cardTitle,
    color: COLORS.white,
    margin: 0,
  });
  s8.addText('BLOQUE 09', {
    x: 11.46,
    y: 3.70,
    w: 1.12,
    h: 0.24,
    ...TYPO_PPTX.label,
    color: COLORS.teal,
    align: 'right',
    margin: 0,
  });

  // CAPEX sub-box
  addCard(pres, s8, 8.48, 4.10, 4.10, 0.42, { fill: '08172C', border: COLORS.grid, rectRadius: 0.06 });
  s8.addText('CAPEX · FLOTA', {
    x: 8.62,
    y: 4.18,
    w: 1.34,
    h: 0.24,
    ...TYPO_PPTX.label,
    color: COLORS.orange,
    margin: 0,
  });
  s8.addText('Drones RGB y sensores térmicos IR', {
    x: 10.02,
    y: 4.18,
    w: 2.42,
    h: 0.24,
    ...TYPO_PPTX.caption,
    color: COLORS.white,
    align: 'right',
    margin: 0,
  });

  // OPEX Header + Segmented Bar
  s8.addText('OPEX · PESO OPERATIVO', {
    x: 8.48,
    y: 4.62,
    w: 2.80,
    h: 0.20,
    ...TYPO_PPTX.label,
    color: COLORS.muted,
    margin: 0,
  });
  s8.addText('100 %', {
    x: 11.40,
    y: 4.62,
    w: 1.18,
    h: 0.20,
    ...TYPO_PPTX.label,
    color: COLORS.white,
    align: 'right',
    margin: 0,
  });

  const opexPalette = [COLORS.teal, COLORS.lime, COLORS.orange, COLORS.muted];
  const opexRows = [
    { pct: 35, label: costsBlk.items[2] },
    { pct: 26, label: costsBlk.items[1] },
    { pct: 21, label: 'Seguro RC aeronáutica y registro en AESA' },
    { pct: 18, label: costsBlk.items[4] },
  ];

  let segX = 8.48;
  const totalBarW = 4.10;
  const segGap = 0.04;
  const usableBarW = totalBarW - segGap * (opexRows.length - 1);
  opexRows.forEach((op, idx) => {
    const segW = usableBarW * (op.pct / 100);
    s8.addShape(pres.ShapeType.roundRect, {
      x: segX,
      y: 4.88,
      w: segW,
      h: 0.10,
      rectRadius: 0.5,
      fill: { color: opexPalette[idx] },
      line: { color: opexPalette[idx], pt: 0 },
    });
    segX += segW + segGap;
  });

  opexRows.forEach((op, idx) => {
    const oy = 5.10 + idx * 0.41;
    s8.addText(`${op.pct} %`, {
      x: 8.48,
      y: oy,
      w: 0.56,
      h: 0.30,
      ...TYPO_PPTX.bodySm,
      bold: true,
      color: opexPalette[idx],
      align: 'right',
      valign: 'middle',
      margin: 0,
    });
    s8.addText(op.label, {
      x: 9.14,
      y: oy,
      w: 3.44,
      h: 0.30,
      ...TYPO_PPTX.bodySm,
      color: COLORS.white,
      valign: 'middle',
      margin: 0,
    });
    if (idx < opexRows.length - 1) {
      s8.addShape(pres.ShapeType.rect, {
        x: 8.48,
        y: oy + 0.35,
        w: 4.10,
        h: 0.01,
        fill: { color: COLORS.grid },
        line: { color: COLORS.grid, pt: 0 },
      });
    }
  });

  // ---------------------------------------------------------------------------
  // SLIDE 9: METODOLOGÍAS APLICADAS
  // ---------------------------------------------------------------------------
  const s9 = pres.addSlide();
  addSlideChrome(pres, s9, 9, SLIDES_META[8].eyebrow, SLIDES_META[8].title, SLIDES_META[8].speakerNotes);

  const metIcons = ['✦', '◈', '▲', '⚡', '◉'];
  METHODOLOGIES.slice(0, 3).forEach((m, i) => {
    const mx = 0.55 + i * 4.16;
    const acc = hexClean(m.color);
    addCard(pres, s9, mx, 1.42, 3.91, 2.54, { border: COLORS.border, topBar: acc });
    addIconBadge(pres, s9, mx + 0.22, 1.66, 0.60, metIcons[i], acc);
    s9.addText(m.name, {
      x: mx + 0.94,
      y: 1.70,
      w: 2.75,
      h: 0.46,
      ...TYPO_PPTX.cardTitle,
      color: acc,
      valign: 'middle',
      margin: 0,
    });
    s9.addText(m.desc, {
      x: mx + 0.22,
      y: 2.42,
      w: 3.47,
      h: 1.38,
      ...TYPO_PPTX.body,
      color: COLORS.white,
      margin: 0,
    });
  });

  METHODOLOGIES.slice(3).forEach((m, i) => {
    const mx = 0.55 + i * 6.24;
    const acc = hexClean(m.color);
    addCard(pres, s9, mx, 4.16, 5.99, 2.08, { border: COLORS.border, topBar: acc });
    addIconBadge(pres, s9, mx + 0.24, 4.44, 0.66, metIcons[3 + i], acc);
    s9.addText(m.name, {
      x: mx + 1.04,
      y: 4.44,
      w: 4.65,
      h: 0.42,
      ...TYPO_PPTX.cardTitle,
      color: acc,
      margin: 0,
    });
    s9.addText(m.desc, {
      x: mx + 1.04,
      y: 4.92,
      w: 4.65,
      h: 1.12,
      ...TYPO_PPTX.body,
      color: COLORS.white,
      margin: 0,
    });
  });

  addCard(pres, s9, 0.55, 6.40, 12.23, 0.48, { fill: COLORS.cardAlt, border: COLORS.border, rectRadius: 0.25 });
  s9.addText(
    'Herramientas digitales del equipo:   Canvanizer (Canvas)   ·   Trello (Kanban)   ·   Mermaid (Gantt)   ·   Canva (Diseño)',
    {
      x: 0.78,
      y: 6.42,
      w: 11.75,
      h: 0.44,
      ...TYPO_PPTX.bodySm,
      bold: true,
      color: COLORS.teal,
      align: 'center',
      valign: 'middle',
      margin: 0,
    },
  );

  // ---------------------------------------------------------------------------
  // SLIDE 10: DIAGRAMA DE GANTT NATIVO (11 ENE – 30 ABR · 16 SEMANAS)
  // ---------------------------------------------------------------------------
  const s10 = pres.addSlide();
  addSlideChrome(pres, s10, 10, SLIDES_META[9].eyebrow, SLIDES_META[9].title, SLIDES_META[9].speakerNotes);

  addCard(pres, s10, 0.55, 1.40, 12.23, 4.92, { border: COLORS.border, topBar: COLORS.teal });

  const reversedGantt = [...GANTT_TASKS].reverse();
  const labelsGantt = reversedGantt.map((t) => t.name);
  const startOffset = reversedGantt.map((t) => t.startDay);
  const durIdeaCierre = reversedGantt.map((t) =>
    t.group === 'Idea' || t.group === 'Cierre' ? t.endDay - t.startDay : 0,
  );
  const durPlanVal = reversedGantt.map((t) =>
    t.group === 'Planificación' || t.group === 'Validación' ? t.endDay - t.startDay : 0,
  );
  const durDev = reversedGantt.map((t) =>
    t.group === 'Desarrollo' ? t.endDay - t.startDay : 0,
  );

  s10.addChart(
    pres.ChartType.bar,
    [
      { name: 'Inicio', labels: labelsGantt, values: startOffset },
      { name: 'Idea y cierre', labels: labelsGantt, values: durIdeaCierre },
      { name: 'Planificación y validación', labels: labelsGantt, values: durPlanVal },
      { name: 'Desarrollo Scrum', labels: labelsGantt, values: durDev },
    ],
    {
      x: 0.75,
      y: 1.54,
      w: 11.83,
      h: 4.66,
      barDir: 'bar',
      barGrouping: 'stacked',
      barGapWidthPct: 48,
      chartColors: [COLORS.card, COLORS.orange, COLORS.lime, COLORS.teal],
      showLegend: false,
      showTitle: false,
      showValue: false,
      catAxisLabelColor: COLORS.white,
      catAxisLabelFontFace: FONT_BODY,
      catAxisLabelFontSize: 9.5,
      catAxisLineColor: COLORS.border,
      valAxisMinVal: 0,
      valAxisMaxVal: 109,
      valAxisMajorUnit: 7,
      valAxisLabelColor: COLORS.muted,
      valAxisLabelFontFace: FONT_BODY,
      valAxisLabelFontSize: 8.5,
      valGridLine: { color: COLORS.grid, size: 0.75, style: 'solid' },
      catGridLine: { style: 'none' },
      plotArea: { fill: { color: COLORS.card } },
      chartArea: { fill: { color: COLORS.card } },
    },
  );

  addCard(pres, s10, 0.55, 6.44, 12.23, 0.44, { fill: COLORS.cardAlt, border: COLORS.border, rectRadius: 0.25 });
  s10.addText(
    '11/01 – 30/04 (16 semanas)   ·   Naranja: idea y cierre   ·   Turquesa: Desarrollo Scrum   ·   Verde: planificación y validación',
    {
      x: 0.78,
      y: 6.46,
      w: 11.75,
      h: 0.40,
      ...TYPO_PPTX.bodySm,
      bold: true,
      color: COLORS.muted,
      align: 'center',
      valign: 'middle',
      margin: 0,
    },
  );

  // ---------------------------------------------------------------------------
  // SLIDE 11: RIESGOS Y MITIGACIÓN (4 FILAS HORIZONTALES + CONTROL 9:16)
  // ---------------------------------------------------------------------------
  const s11 = pres.addSlide();
  addSlideChrome(pres, s11, 11, SLIDES_META[10].eyebrow, SLIDES_META[10].title, SLIDES_META[10].speakerNotes);

  s11.addText('RIESGO', {
    x: 0.75,
    y: 1.40,
    w: 3.60,
    h: 0.26,
    ...TYPO_PPTX.label,
    color: COLORS.teal,
    margin: 0,
  });
  s11.addText('CÓMO ACTUAMOS', {
    x: 4.86,
    y: 1.40,
    w: 4.40,
    h: 0.26,
    ...TYPO_PPTX.label,
    color: COLORS.lime,
    margin: 0,
  });

  const controlsExport = [
    {
      title: 'Permisos de vuelo',
      risk: 'Una restricción aérea puede retrasar la inspección.',
      action: 'Revisamos la zona y tramitamos los permisos antes de fijar la fecha.',
    },
    {
      title: 'Falsos positivos',
      risk: 'La IA puede confundir una sombra con una grieta.',
      action: 'Un técnico contrasta las imágenes y valida cada hallazgo del informe.',
    },
    {
      title: 'Mal tiempo',
      risk: 'El viento, la lluvia o la niebla pueden impedir el vuelo.',
      action: 'Reservamos fechas alternativas y revisamos la previsión antes de salir.',
    },
    {
      title: 'Competencia',
      risk: 'Los fabricantes ofrecen su propio diagnóstico.',
      action: 'Inspeccionamos turbinas de distintas marcas con un mismo criterio.',
    },
  ];

  controlsExport.forEach((ctrl, idx) => {
    const ry = 1.74 + idx * 1.26;
    addCard(pres, s11, 0.55, ry, 8.85, 1.14, {
      fill: COLORS.card,
      border: COLORS.border,
      rectRadius: 0.12,
    });
    s11.addText(ctrl.title, {
      x: 0.78,
      y: ry + 0.16,
      w: 3.60,
      h: 0.28,
      ...TYPO_PPTX.cardTitle,
      color: COLORS.white,
      margin: 0,
    });
    s11.addText(ctrl.risk, {
      x: 0.78,
      y: ry + 0.48,
      w: 3.60,
      h: 0.52,
      ...TYPO_PPTX.bodySm,
      color: COLORS.white,
      valign: 'top',
      margin: 0,
    });
    s11.addText('→', {
      x: 4.42,
      y: ry + 0.34,
      w: 0.36,
      h: 0.44,
      ...TYPO_PPTX.cardTitle,
      color: COLORS.lime,
      align: 'center',
      valign: 'middle',
      margin: 0,
    });
    s11.addText(ctrl.action, {
      x: 4.86,
      y: ry + 0.20,
      w: 4.34,
      h: 0.76,
      ...TYPO_PPTX.body,
      bold: true,
      color: COLORS.white,
      valign: 'middle',
      margin: 0,
    });
  });

  // Right Panel: Exact 9:16 Operational Control & Risk Mitigation Video Card
  addCard(pres, s11, 9.68, 1.42, 3.10, 5.28, { fill: '08172C', border: COLORS.teal, topBar: COLORS.teal, rectRadius: 0.12 });
  s11.addText('CONTROL OPERATIVO', {
    x: 9.88,
    y: 1.58,
    w: 1.72,
    h: 0.22,
    ...TYPO_PPTX.label,
    color: COLORS.teal,
    margin: 0,
  });
  s11.addText('4 EJES · 9:16', {
    x: 11.58,
    y: 1.58,
    w: 1.00,
    h: 0.22,
    ...TYPO_PPTX.label,
    color: COLORS.lime,
    align: 'right',
    margin: 0,
  });

  // Exact 9:16 vertical poster frame: 2.52 x 4.48 in
  if (imgMitigacionPoster) {
    s11.addImage({ data: imgMitigacionPoster, x: 9.97, y: 1.88, w: 2.52, h: 4.48, rounding: true });
  } else {
    addCard(pres, s11, 9.97, 1.88, 2.52, 4.48, { fill: COLORS.bgDark, border: COLORS.border, rectRadius: 0.08 });
    s11.addText('Control operativo Ventara (9:16)', {
      x: 10.05,
      y: 3.92,
      w: 2.36,
      h: 0.40,
      ...TYPO_PPTX.bodySm,
      color: COLORS.muted,
      align: 'center',
      valign: 'middle',
      margin: 0,
    });
  }

  s11.addText('4/4 barreras · IA + técnico', {
    x: 9.88,
    y: 6.42,
    w: 1.88,
    h: 0.22,
    ...TYPO_PPTX.caption,
    color: COLORS.muted,
    margin: 0,
  });
  s11.addText('< 48 h CyL', {
    x: 11.76,
    y: 6.42,
    w: 0.82,
    h: 0.22,
    ...TYPO_PPTX.caption,
    bold: true,
    color: COLORS.teal,
    align: 'right',
    margin: 0,
  });

  // ---------------------------------------------------------------------------
  // SLIDE 12: EL EQUIPO DE VENTARA
  // ---------------------------------------------------------------------------
  const s12 = pres.addSlide();
  if (imgPortada) {
    s12.addImage({ data: imgPortada, x: 0, y: 0, w: 13.333, h: 7.5 });
    s12.addShape(pres.ShapeType.rect, {
      x: 0,
      y: 0,
      w: 13.333,
      h: 7.5,
      fill: { color: COLORS.bgDark, transparency: 44 },
      line: { color: COLORS.bgDark, pt: 0 },
    });
  }
  addSlideChrome(pres, s12, 12, SLIDES_META[11].eyebrow, SLIDES_META[11].title, SLIDES_META[11].speakerNotes);

  // Centered Uncropped 16:9 Team Showcase + Operational Proof Strip
  const s12X = 2.59;
  addCard(pres, s12, s12X, 1.34, 8.15, 4.74, {
    fill: '08172C',
    border: COLORS.teal,
    rectRadius: 0.12,
  });
  s12.addText('DESPLIEGUE INTEGRAL EN PARQUE', {
    x: s12X + 0.17,
    y: 1.41,
    w: 7.50,
    h: 0.20,
    ...TYPO_PPTX.label,
    color: COLORS.teal,
    margin: 0,
  });

  if (imgEquipo) {
    s12.addImage({
      data: imgEquipo,
      x: s12X + 0.15,
      y: 1.62,
      w: 7.85,
      h: 4.415,
      sizing: { type: 'contain', w: 7.85, h: 4.415 },
      rounding: true,
    });
  } else {
    addCard(pres, s12, s12X + 0.15, 1.62, 7.85, 4.415, {
      fill: COLORS.bgDark,
      border: COLORS.border,
      rectRadius: 0.08,
    });
    s12.addText('Equipo Ventara · Operaciones y tecnología en parque eólico', {
      x: s12X + 0.45,
      y: 3.55,
      w: 7.25,
      h: 0.5,
      ...TYPO_PPTX.body,
      color: COLORS.muted,
      align: 'center',
      valign: 'middle',
      margin: 0,
    });
  }

  addCard(pres, s12, s12X, 6.18, 8.15, 0.72, {
    fill: COLORS.card,
    border: COLORS.border,
    rectRadius: 0.12,
  });
  s12.addText('EQUIPO EN CAMPO', {
    x: s12X + 0.21,
    y: 6.26,
    w: 3.10,
    h: 0.20,
    ...TYPO_PPTX.label,
    color: COLORS.teal,
    margin: 0,
  });
  s12.addText('Del aerogenerador a la sala de control', {
    x: s12X + 0.21,
    y: 6.48,
    w: 7.40,
    h: 0.30,
    ...TYPO_PPTX.bodySm,
    bold: true,
    color: COLORS.white,
    margin: 0,
  });

  // ---------------------------------------------------------------------------
  // SLIDE 13: CIERRE CENTRADO
  // ---------------------------------------------------------------------------
  const s13 = pres.addSlide();
  s13.background = { color: COLORS.bgDark };
  if (SLIDES_META[12].speakerNotes.trim().length > 0) {
    s13.addNotes(SLIDES_META[12].speakerNotes);
  }
  if (imgCierre) {
    s13.addImage({ data: imgCierre, x: 0, y: 0, w: 13.333, h: 7.5 });
  }
  s13.addShape(pres.ShapeType.rect, {
    x: 0,
    y: 0,
    w: 13.333,
    h: 7.5,
    fill: { color: COLORS.bgDark, transparency: 48 },
    line: { color: COLORS.bgDark, pt: 0 },
  });

  const s13X = 3.0665;
  const s13W = 7.20;
  addCard(pres, s13, s13X, 0.90, s13W, 5.70, {
    fill: COLORS.bgDark,
    border: COLORS.teal,
    transparency: 14,
    rectRadius: 0.24,
  });
  s13.addText('VENTARA · CYL', {
    x: s13X + 0.40,
    y: 1.16,
    w: s13W - 0.80,
    h: 0.22,
    ...TYPO_PPTX.label,
    color: COLORS.teal,
    align: 'center',
    margin: 0,
  });

  s13.addShape(pres.ShapeType.roundRect, {
    x: s13X + 1.15,
    y: 1.66,
    w: 4.90,
    h: 1.66,
    rectRadius: 0.22,
    fill: { color: COLORS.white },
    line: { color: COLORS.teal, pt: 1.2 },
  });
  if (imgLogotipo) {
    s13.addImage({
      data: imgLogotipo,
      x: s13X + 1.50,
      y: 1.79,
      w: 4.20,
      h: 1.40,
      sizing: { type: 'contain', w: 4.20, h: 1.40 },
    });
  } else {
    s13.addText('VENTARA', {
      x: s13X + 1.50,
      y: 2.05,
      w: 4.20,
      h: 0.88,
      ...TYPO_PPTX.displayLg,
      color: COLORS.bgDark,
      align: 'center',
      valign: 'middle',
      margin: 0,
    });
  }

  s13.addText('¡Gracias!', {
    x: s13X + 0.40,
    y: 3.54,
    w: s13W - 0.80,
    h: 0.68,
    ...TYPO_PPTX.displayLg,
    color: COLORS.white,
    align: 'center',
    margin: 0,
  });
  s13.addShape(pres.ShapeType.roundRect, {
    x: s13X + (s13W - 1.90) / 2,
    y: 4.34,
    w: 1.90,
    h: 0.04,
    rectRadius: 0.5,
    fill: { color: COLORS.lime },
    line: { color: COLORS.lime, pt: 0 },
  });
  s13.addText('Mantenimiento predictivo eólico · Castilla y León', {
    x: s13X + 0.40,
    y: 4.56,
    w: s13W - 0.80,
    h: 0.34,
    ...TYPO_PPTX.body,
    bold: true,
    color: COLORS.white,
    align: 'center',
    margin: 0,
  });

  s13.addShape(pres.ShapeType.rect, {
    x: s13X + 0.46,
    y: 5.26,
    w: s13W - 0.92,
    h: 0.015,
    fill: { color: COLORS.border },
    line: { color: COLORS.border, pt: 0 },
  });
  const closingMetrics = [
    { val: '< 45 min', lbl: 'Parada por unidad', offset: 0.55, color: COLORS.teal },
    { val: '0', lbl: 'Trabajo en altura', offset: 2.75, color: COLORS.lime },
    { val: '9', lbl: 'Provincias de CyL', offset: 4.95, color: COLORS.orange },
  ];
  for (const cm of closingMetrics) {
    const cx = s13X + cm.offset;
    s13.addText(cm.val, {
      x: cx,
      y: 5.48,
      w: 1.70,
      h: 0.34,
      ...TYPO_PPTX.metricSm,
      color: cm.color,
      align: 'center',
      margin: 0,
    });
    s13.addText(cm.lbl, {
      x: cx,
      y: 5.86,
      w: 1.70,
      h: 0.28,
      ...TYPO_PPTX.caption,
      color: COLORS.muted,
      align: 'center',
      margin: 0,
    });
  }

  return pres;
}

export async function downloadPresentationPptx(): Promise<void> {
  const pres = await buildPresentationPptx(browserImageToDataUrl);
  await pres.writeFile({ fileName: 'Ventara_Presentacion.pptx' });
}
